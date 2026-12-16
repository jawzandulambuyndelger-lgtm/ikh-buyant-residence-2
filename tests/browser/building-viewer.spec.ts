import { test, expect, type Page } from "@playwright/test";
import { PNG } from "pngjs";

async function openViewer(page: Page) {
  await page.goto("/#project-360");
  const viewer = page.locator("[data-viewer-state]");
  await viewer.scrollIntoViewIfNeeded();
  await page.getByRole("button", { name: "3D ОРЧИНД НЭВТРЭХ" }).click();
  await expect(viewer).toHaveAttribute("data-viewer-state", "ready", { timeout: 45_000 });
  await expect(viewer.locator("canvas")).toBeVisible();
  return viewer;
}

async function fingerprint(page: Page) {
  return PNG.sync.read(await page.locator("[data-viewer-state] canvas").screenshot());
}

function viewDifference(a: PNG, b: PNG) {
  if (a.width !== b.width || a.height !== b.height) return 1;
  let different = 0;
  for (let i = 0; i < a.data.length; i += 4) {
    const difference = Math.abs(a.data[i] - b.data[i]) + Math.abs(a.data[i + 1] - b.data[i + 1]) + Math.abs(a.data[i + 2] - b.data[i + 2]);
    if (difference > 30) different++;
  }
  return different / (a.width * a.height);
}

async function settledFingerprint(page: Page) {
  let previous: PNG | undefined, current: PNG | undefined;
  await expect.poll(async () => {
    current = await fingerprint(page);
    // Damped motion and GPU antialiasing can change a few pixels between frames.
    const settled = previous ? viewDifference(current, previous) < 0.001 : false;
    previous = current;
    return settled;
  }, { timeout: 15_000 }).toBe(true);
  return current!;
}

test("loads on demand and renders different views through presets, drag, zoom and keyboard", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/#project-360");
  await expect(page.locator("[data-viewer-state]")).toHaveAttribute("data-viewer-state", "poster");
  expect(await page.locator("canvas").count()).toBe(0);
  const viewer = await openViewer(page);
  const overview = await settledFingerprint(page);
  await page.getByRole("button", { name: "Ард", exact: true }).click();
  await expect.poll(async () => viewDifference(await fingerprint(page), overview)).toBeGreaterThan(0.005);
  await expect(page.getByRole("button", { name: "Ард", exact: true })).toHaveAttribute("aria-pressed", "true");
  for (const name of ["Зүүн", "Баруун", "Урд"]) {
    const before = await settledFingerprint(page);
    await page.getByRole("button", { name, exact: true }).click();
    await expect.poll(async () => viewDifference(await fingerprint(page), before)).toBeGreaterThan(0.005);
  }
  const beforeZoom = await settledFingerprint(page);
  await page.getByRole("button", { name: "Томруулах", exact: true }).click();
  await expect.poll(async () => viewDifference(await fingerprint(page), beforeZoom)).toBeGreaterThan(0.005);
  const canvas = viewer.locator("canvas");
  const beforeDrag = await settledFingerprint(page);
  const box = (await canvas.boundingBox())!;
  expect(await page.evaluate(({ x, y }) => document.elementFromPoint(x, y)?.tagName, { x: box.x + box.width * 0.4, y: box.y + box.height * 0.5 })).toBe("CANVAS");
  await page.mouse.move(box.x + box.width * 0.4, box.y + box.height * 0.5);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width * 0.7, box.y + box.height * 0.6, { steps: 12 });
  await page.mouse.up();
  await expect.poll(async () => viewDifference(await fingerprint(page), beforeDrag)).toBeGreaterThan(0.005);
  const beforeWheel = await settledFingerprint(page);
  await page.mouse.wheel(0, -180);
  await expect.poll(async () => viewDifference(await fingerprint(page), beforeWheel)).toBeGreaterThan(0.005);
  await page.getByRole("button", { name: "Анхны өнцөг", exact: true }).click();
  await expect.poll(async () => viewDifference(await fingerprint(page), overview)).toBeLessThan(0.003);
  await viewer.focus();
  await page.keyboard.press("ArrowLeft");
  await expect.poll(async () => viewDifference(await fingerprint(page), overview)).toBeGreaterThan(0.005);
  await page.keyboard.press("0");
  await expect.poll(async () => viewDifference(await fingerprint(page), overview)).toBeLessThan(0.003);
  await page.getByRole("button", { name: "Автомат эргэлт", exact: true }).click();
  await expect(page.getByRole("button", { name: "Автомат эргэлт", exact: true })).toHaveAttribute("aria-pressed", "true");
  await page.evaluate(() => new Promise<void>((resolve) => {
    let frames = 0;
    const advance = () => { if (++frames >= 30) resolve(); else requestAnimationFrame(advance); };
    requestAnimationFrame(advance);
  }));
  await page.getByRole("button", { name: "Автомат эргэлт", exact: true }).click();
  await expect.poll(async () => viewDifference(await fingerprint(page), overview)).toBeGreaterThan(0.005);
  await page.getByRole("button", { name: "Анхны өнцөг", exact: true }).click();
  await viewer.screenshot({ path: "test-results/viewer-desktop.png" });
  expect(errors).toEqual([]);
});

test("native fullscreen and English labels remain available", async ({ page }) => {
  const viewer = await openViewer(page);
  await page.getByRole("button", { name: "Бүтэн дэлгэц", exact: true }).click();
  await expect(viewer).toHaveAttribute("aria-modal", "true");
  expect(await page.evaluate(() => document.fullscreenElement?.hasAttribute("data-viewer-state"))).toBe(true);
  await page.getByRole("button", { name: "Дэлгэц багасгах", exact: true }).click();
  await expect(viewer).not.toHaveAttribute("aria-modal", "true");
  await page.evaluate(() => localStorage.setItem("ibr2_language", "en"));
  await page.reload();
  await expect(page.getByRole("heading", { name: "EXPLORE THE PROJECT IN 360°" })).toBeVisible();
  await page.getByRole("button", { name: "ENTER THE 3D EXPERIENCE" }).click();
  await expect(viewer).toHaveAttribute("data-viewer-state", "ready", { timeout: 30_000 });
  await expect(page.getByRole("button", { name: "Reset view", exact: true })).toBeEnabled();
});

test.describe("mobile touch", () => {
  test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  test("one-finger orbit and two-finger pinch change the rendered view", async ({ page, context }) => {
    const viewer = await openViewer(page);
    const canvas = viewer.locator("canvas");
    const baseline = await settledFingerprint(page);
    const box = (await canvas.boundingBox())!;
    const session = await context.newCDPSession(page);
    const x = box.x + box.width / 2, y = box.y + box.height / 2;
    await session.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: x - 40, y, id: 1 }] });
    for (let i = 1; i <= 8; i++) await session.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: x - 40 + i * 12, y: y + i * 3, id: 1 }] });
    await session.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
    await expect.poll(async () => viewDifference(await fingerprint(page), baseline)).toBeGreaterThan(0.005);
    const beforePinch = await settledFingerprint(page);
    await session.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: x - 30, y, id: 1 }, { x: x + 30, y, id: 2 }] });
    for (let i = 1; i <= 6; i++) await session.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: x - 30 - i * 7, y, id: 1 }, { x: x + 30 + i * 7, y, id: 2 }] });
    await session.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
    await expect.poll(async () => viewDifference(await fingerprint(page), beforePinch)).toBeGreaterThan(0.005);
    await page.getByRole("button", { name: "Анхны өнцөг", exact: true }).click();
    await viewer.screenshot({ path: "test-results/viewer-touch.png" });
    await session.detach();
  });
});

test("fullscreen overlay supports Escape, focus restoration, and a narrow viewport", async ({ page }) => {
  const viewer = await openViewer(page);
  // Exercise the overlay used by browsers without native fullscreen support.
  await page.evaluate(() => { Element.prototype.requestFullscreen = () => Promise.reject(new Error("Fullscreen unavailable")); });
  const expand = page.getByRole("button", { name: "Бүтэн дэлгэц", exact: true });
  await expand.click();
  await expect(viewer).toHaveAttribute("aria-modal", "true");
  await expect.poll(() => viewer.evaluate((el) => el.getBoundingClientRect().height)).toBe(1000);
  await page.keyboard.press("Escape");
  await expect(viewer).not.toHaveAttribute("aria-modal", "true");
  await expect(expand).toBeFocused();
  await page.setViewportSize({ width: 390, height: 844 });
  await viewer.scrollIntoViewIfNeeded();
  await expect(page.locator("body")).toHaveJSProperty("scrollWidth", 390);
  const box = (await viewer.boundingBox())!;
  expect(box.width).toBeLessThanOrEqual(390);
  for (const name of ["Томруулах", "Багасгах", "Анхны өнцөг", "Бүтэн дэлгэц"]) {
    await expect(page.getByRole("button", { name, exact: true })).toBeVisible();
  }
  await viewer.screenshot({ path: "test-results/viewer-mobile.png" });
});

test("a lost WebGL context displays the architectural image and retry action", async ({ page }) => {
  const viewer = await openViewer(page);
  await viewer.locator("canvas").evaluate((canvas: HTMLCanvasElement) => {
    const gl = canvas.getContext("webgl2");
    if (!gl) throw new Error("WebGL2 was not created");
    gl.getExtension("WEBGL_lose_context")!.loseContext();
  });
  await expect(viewer).toHaveAttribute("data-viewer-state", "fallback");
  await expect(viewer.locator("img")).toBeVisible();
  await expect(page.getByRole("button", { name: "Дахин оролдох" })).toBeVisible();
  await page.getByRole("button", { name: "Дахин оролдох" }).click();
  await expect(viewer).toHaveAttribute("data-viewer-state", "ready", { timeout: 30_000 });
});

test("a browser without WebGL retains an image fallback", async ({ page }) => {
  await page.addInitScript(() => {
    const getContext = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, type: string, ...args: unknown[]) {
      if (type === "webgl2" || type === "webgl" || type === "experimental-webgl") return null;
      return Reflect.apply(getContext, this, [type, ...args]);
    } as typeof getContext;
  });
  await page.goto("/#project-360");
  await page.getByRole("button", { name: "3D ОРЧИНД НЭВТРЭХ" }).click();
  await expect(page.locator("[data-viewer-state]")).toHaveAttribute("data-viewer-state", "fallback", { timeout: 30_000 });
  await expect(page.locator("[data-viewer-state] img")).toBeVisible();
});
