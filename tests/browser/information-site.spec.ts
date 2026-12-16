import { test, expect } from "@playwright/test";
import { APARTMENTS, PROJECT_IMAGES } from "../../src/data/project";

const publicRoutes = [
  "/", "/about", "/apartments", "/facilities", "/construction", "/location", "/contact",
  ...APARTMENTS.map(apartment => `/apartments/${apartment.id}`),
];
const conversionCopy = /захиал|үнийн санал|үнэ тооцоол|урьдчилгаа|төлбөрийн хүсэлт|inquir|request a quote|payment|reservations? open|book now|admin/i;
const contactDestinations = [
  "tel:72886000",
  "https://www.facebook.com/IKHBUYANTRESIDENCE2.business.page/",
  "https://www.facebook.com/ikhbuyantresidence2/",
];

for (const language of ["mn", "en"] as const) {
  test(`all public pages preserve information without conversion controls (${language})`, async ({ page, request }) => {
    const runtimeErrors: string[] = [];
    page.on("pageerror", error => runtimeErrors.push(error.message));
    await page.addInitScript(lang => localStorage.setItem("ibr2_language", lang), language);
    const destinations = new Set<string>();
    for (const route of publicRoutes) {
      const response = await page.goto(route, { waitUntil: "domcontentloaded" });
      expect(response?.status(), route).toBe(200);
      await expect(page.locator("html")).toHaveAttribute("lang", language);
      await expect(page.locator("main h1")).toBeVisible();
      await expect(page.locator("form, input, textarea")).toHaveCount(0);
      expect(await page.locator("body").innerText(), route).not.toMatch(conversionCopy);
      const links = await page.locator("a").evaluateAll(elements => elements.map(el => el.getAttribute("href")!));
      for (const href of links) {
        expect(href, `${route}: ${href}`).not.toMatch(/admin|\/api\/|\?type=|quote|pricing|calculator/i);
        if (href.startsWith("/") && !href.startsWith("//")) destinations.add(href.split("#")[0]);
      }
      const apartment = APARTMENTS.find(item => route === `/apartments/${item.id}`);
      if (apartment) {
        await expect(page.locator("main h1")).toContainText(`${apartment.area.toFixed(2)} м²`);
        await expect(page.locator(`main img[src*="${encodeURIComponent(apartment.floorPlanImage)}"]`).first()).toBeVisible();
      }
      if (route === "/about") await expect(page.locator("main img")).not.toHaveCount(0);
      if (route === "/construction") await expect(page.locator("main h3").filter({ hasText: /^(БЛОК|BLOCK) \d$/ })).toHaveCount(7);
      if (route === "/location") await expect(page.locator("main iframe")).toHaveCount(1);
      if (route === "/") {
        await expect(page.locator("[data-viewer-state]")).toHaveCount(1);
        for (const href of ["/apartments", "/construction", "/location"]) {
          expect(await page.locator(`main a[href="${href}"]`).count()).toBeGreaterThan(0);
        }
      }
      for (const group of await page.locator("[data-contact-links]").all()) {
        expect(await group.locator("a").evaluateAll(elements => elements.map(el => el.getAttribute("href")))).toEqual(contactDestinations);
        for (const link of await group.locator('a[href^="https://"]').all()) {
          await expect(link).toHaveAttribute("target", "_blank");
          await expect(link).toHaveAttribute("rel", "noopener noreferrer");
        }
      }
      if (route === "/contact") await expect(page.locator("main a")).toHaveCount(3);
    }
    for (const href of destinations) expect((await request.get(href)).status(), href).toBe(200);
    expect(runtimeErrors).toEqual([]);
  });
}

test("all original project images and apartment plans remain available", async ({ request }) => {
  for (const image of Object.values(PROJECT_IMAGES)) {
    const response = await request.get(image);
    expect(response.status(), image).toBe(200);
    expect(response.headers()["content-type"]).toMatch(/^image\//);
  }
});

test("removed admin and inquiry endpoints return 404", async ({ request }) => {
  for (const path of ["/admin", "/admin/login", "/admin/inquiries", "/api/admin/login", "/api/admin/logout", "/api/admin/inquiries", "/api/admin/inquiries/removed", "/api/inquiries"]) {
    expect((await request.get(path, { maxRedirects: 0 })).status(), path).toBe(404);
    expect((await request.post(path, { data: {}, maxRedirects: 0 })).status(), path).toBe(404);
  }
});

test("visible language controls persist selection and mobile navigation works", async ({ page }) => {
  for (const width of [320, 390, 768, 1280, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/contact");
    await page.getByRole("button", { name: "English", exact: true }).click();
    await expect(page.locator("main h1")).toHaveText("CONTACT US");
    await page.reload();
    await expect(page.getByRole("button", { name: "English", exact: true })).toHaveAttribute("aria-pressed", "true");
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    const brandBox = (await page.locator('header a[href="/"]').first().boundingBox())!;
    const languageBox = (await page.getByRole("group", { name: "Language", exact: true }).boundingBox())!;
    expect(brandBox.x + brandBox.width).toBeLessThanOrEqual(languageBox.x);
    await page.getByRole("button", { name: "Монгол", exact: true }).click();
    await expect(page.locator("main h1")).toHaveText("ХОЛБОО БАРИХ");
    if (width < 1280) {
      await page.getByRole("button", { name: "Open menu", exact: true }).click();
      await page.locator('header nav a[href="/apartments"]').filter({ visible: true }).click();
      await expect(page).toHaveURL(/\/apartments$/);
      await expect(page.getByRole("button", { name: "Open menu", exact: true })).toHaveAttribute("aria-expanded", "false");
    }
  }
});

test("floor plan filters, zoom, reset and fullscreen remain available", async ({ page }) => {
  await page.goto("/apartments");
  await expect(page.locator("main article")).toHaveCount(7);
  await page.getByRole("button", { name: "2 өрөө", exact: true }).click();
  await expect(page.locator("main article")).toHaveCount(APARTMENTS.filter(item => item.rooms === 2).length);
  await page.goto("/apartments/type-a");
  await page.getByRole("button", { name: "Томруулах", exact: true }).click();
  await expect(page.locator("main")).toContainText("125%");
  await page.getByRole("button", { name: "Анхны хэмжээ", exact: true }).click();
  await expect(page.locator("main")).toContainText("100%");
  await page.getByRole("button", { name: "Бүтэн дэлгэцээр үзэх", exact: true }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
});
