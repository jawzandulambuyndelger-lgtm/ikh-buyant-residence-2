const { test, before, after } = require("node:test");
const assert = require("node:assert/strict");
const { randomBytes, randomUUID, scryptSync } = require("node:crypto");
const { spawn } = require("node:child_process");
const { mkdir, mkdtemp, readFile, rm, writeFile } = require("node:fs/promises");
const os = require("node:os");
const path = require("node:path");
const { chromium } = require("playwright");

const port = Number(process.env.ADMIN_TEST_PORT || 3101);
const origin = `http://localhost:${port}`;
const username = `test-admin-${randomBytes(4).toString("hex")}`;
const password = randomBytes(24).toString("hex");
const salt = randomBytes(16).toString("hex");
const passwordHash = `scrypt$${salt}$${scryptSync(password, salt, 64).toString("hex")}`;
let temporary, server, log = "", ipCounter = 1;

const fixture = { name: "Тусгаарласан шалгалт", phone: "99112233", apartmentType: "type-a", message: "Туршилтын тусдаа хадгалалт" };

async function start(extra = {}) {
  log = "";
  server = spawn(process.execPath, [require.resolve("next/dist/bin/next"), "start", "--port", String(port)], {
    cwd: process.cwd(), windowsHide: true,
    env: { ...process.env, __NEXT_PROCESSED_ENV: "true", NODE_ENV: "production", NEXT_DIST_DIR: ".next-verify", ADMIN_USERNAME: username,
      ADMIN_PASSWORD: "", ADMIN_PASSWORD_HASH: passwordHash, INQUIRY_DATA_DIR: path.join(temporary, "private"),
      APP_ORIGIN: origin, TRUST_PROXY: "true", VERCEL: "", NETLIFY: "", AWS_LAMBDA_FUNCTION_NAME: "", ...extra },
    stdio: ["ignore", "pipe", "pipe"],
  });
  server.stdout.on("data", (value) => { log += value; });
  server.stderr.on("data", (value) => { log += value; });
  const deadline = Date.now() + 45_000;
  while (Date.now() < deadline) {
    if (server.exitCode !== null) throw new Error(`Test server exited. ${log}`);
    try { if ((await fetch(`${origin}/admin/login`)).ok) return; } catch { /* Wait for the isolated server. */ }
    await new Promise((resolve) => setTimeout(resolve, 200));
  }
  throw new Error(`Test server did not start. ${log}`);
}

async function stop() {
  if (!server || server.exitCode !== null) return;
  await new Promise((resolve) => { server.once("exit", resolve); server.kill(); });
}

function address() { return `192.0.2.${ipCounter++}`; }
async function request(url, { method = "GET", body, cookie, ip = address(), headers = {} } = {}) {
  return fetch(`${origin}${url}`, { method, redirect: "manual",
    headers: { Origin: origin, "X-Forwarded-For": ip, ...(body !== undefined ? { "Content-Type": "application/json" } : {}), ...(cookie ? { Cookie: cookie } : {}), ...headers },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
}
async function login() {
  const response = await request("/api/admin/login", { method: "POST", body: { username, password } });
  assert.equal(response.status, 200, await response.clone().text());
  return response.headers.get("set-cookie").split(";")[0];
}
async function submit(body = fixture, headers = {}) {
  const response = await request("/api/inquiries", { method: "POST", body, headers });
  assert.equal(response.status, 201, await response.clone().text());
  return response.json();
}
async function remove(id, cookie) {
  assert.equal((await request(`/api/admin/inquiries/${id}`, { method: "DELETE", cookie })).status, 200);
}

before(async () => {
  await readFile(path.join(process.cwd(), ".next-verify", "BUILD_ID"));
  temporary = await mkdtemp(path.join(os.tmpdir(), "ibr-admin-tests-"));
  await mkdir("test-results", { recursive: true });
  await start();
});

after(async () => {
  await stop();
  if (temporary) {
    const resolved = path.resolve(temporary);
    const expectedParent = path.resolve(os.tmpdir());
    if (path.dirname(resolved) !== expectedParent || !path.basename(resolved).startsWith("ibr-admin-tests-")) throw new Error("Unexpected test cleanup directory");
    await rm(resolved, { recursive: true, force: true });
  }
});

test("admin pages and every customer-data endpoint reject unauthenticated access", async () => {
  for (const page of ["/admin", "/admin/inquiries"]) {
    const response = await request(page);
    assert.equal(response.status, 307);
    assert.equal(response.headers.get("location"), "/admin/login");
  }
  for (const method of ["GET", "PATCH", "DELETE"]) {
    const response = await request("/api/admin/inquiries/not-a-record", { method, body: method === "PATCH" ? { status: "completed" } : undefined });
    assert.equal(response.status, 401);
    assert.match(response.headers.get("cache-control"), /no-store/);
  }
  assert.equal((await request("/api/admin/inquiries")).status, 401);
  assert.equal((await request("/api/admin/logout", { method: "POST" })).status, 401);
  assert.equal((await request("/api/inquiries")).status, 405);
});

test("login uses a secure session, rejects wrong credentials and blocks cross-origin mutations", async () => {
  assert.equal((await request("/api/admin/login", { method: "POST", body: { username, password: "invalid" } })).status, 401);
  const response = await request("/api/admin/login", { method: "POST", body: { username, password } });
  assert.equal(response.status, 200);
  const setCookie = response.headers.get("set-cookie");
  for (const flag of [/__Host-ibr_admin=/, /HttpOnly/i, /Secure/i, /SameSite=strict/i, /Path=\//]) assert.match(setCookie, flag);
  const cookie = setCookie.split(";")[0];
  const listing = await request("/api/admin/inquiries", { cookie });
  assert.equal(listing.status, 200);
  assert.equal((await listing.json()).stats.total, 0);
  assert.equal((await request("/api/admin/logout", { method: "POST", cookie, headers: { Origin: "https://unrelated.invalid" } })).status, 403);
  assert.equal((await request("/api/admin/logout", { method: "POST", cookie })).status, 200);
  assert.equal((await request("/api/admin/inquiries", { cookie })).status, 401);
  const state = JSON.parse(await readFile(path.join(temporary, "private", "store.json"), "utf8"));
  assert.ok(!JSON.stringify(state).includes(password));
  assert.ok(!JSON.stringify(state).includes(cookie.split("=")[1]));
});

test("inquiries are validated, saved with canonical apartment information and survive server restart", async () => {
  const receipt = await submit({ ...fixture, apartmentArea: 1, rooms: 99, status: "completed", submittedAt: "2000-01-01" });
  assert.deepEqual(Object.keys(receipt).sort(), ["id", "saved"]);
  assert.equal(receipt.saved, true);
  const cookie = await login();
  const before = await (await request(`/api/admin/inquiries/${receipt.id}`, { cookie })).json();
  assert.equal(before.inquiry.apartmentType, "A");
  assert.equal(before.inquiry.apartmentArea, 76.73);
  assert.equal(before.inquiry.rooms, 3);
  assert.equal(before.inquiry.status, "new");
  assert.ok(Date.now() - Date.parse(before.inquiry.createdAt) < 60_000);
  await stop(); await start();
  const after = await request(`/api/admin/inquiries/${receipt.id}`, { cookie });
  assert.equal(after.status, 200);
  assert.deepEqual((await after.json()).inquiry, before.inquiry);
  await remove(receipt.id, cookie);
});

test("search, filters, status changes, details and deletion operate on saved records", async () => {
  const first = await submit({ ...fixture, name: "Хайлт Нэг", apartmentType: "G" });
  const second = await submit({ ...fixture, name: "Хайлт Хоёр", phone: "99887766", apartmentType: "B" });
  const cookie = await login();
  let list = await (await request("/api/admin/inquiries?q=99887766&apartment=B", { cookie })).json();
  assert.equal(list.total, 1);
  assert.equal(list.inquiries[0].id, second.id);
  assert.equal(list.stats.total, 2);
  const protectedPatch = { method: "PATCH", cookie, body: { status: "contacted" } };
  assert.equal((await request(`/api/admin/inquiries/${first.id}`, { ...protectedPatch, headers: { Origin: "https://unrelated.invalid" } })).status, 403);
  for (const status of ["contacted", "completed", "cancelled", "new"]) {
    const update = await request(`/api/admin/inquiries/${first.id}`, { method: "PATCH", cookie, body: { status } });
    assert.equal(update.status, 200);
    assert.equal((await update.json()).inquiry.status, status);
    list = await (await request(`/api/admin/inquiries?status=${status}&apartment=G`, { cookie })).json();
    assert.equal(list.total, 1);
  }
  assert.equal((await request(`/api/admin/inquiries/${first.id}`, { method: "PATCH", cookie, body: { status: "invalid" } })).status, 400);
  await remove(first.id, cookie); await remove(second.id, cookie);
  assert.equal((await request(`/api/admin/inquiries/${first.id}`, { cookie })).status, 404);
});

test("validation rejects malformed submissions and retries do not duplicate saved inquiries", async () => {
  for (const body of [{ ...fixture, name: "" }, { ...fixture, phone: "invalid" }, { ...fixture, apartmentType: "Z" }, { ...fixture, message: "a".repeat(2001) }]) {
    assert.equal((await request("/api/inquiries", { method: "POST", body })).status, 400);
  }
  assert.equal((await request("/api/inquiries", { method: "POST", body: { ...fixture, message: "a".repeat(9000) } })).status, 413);
  assert.equal((await request("/api/inquiries", { method: "POST", body: fixture, headers: { Origin: "https://unrelated.invalid" } })).status, 403);
  const headers = { "Idempotency-Key": randomUUID() };
  const first = await submit(fixture, headers), retry = await submit(fixture, headers);
  assert.equal(first.id, retry.id);
  assert.equal((await request("/api/inquiries", { method: "POST", body: { ...fixture, name: "Changed" }, headers })).status, 409);
  const cookie = await login();
  assert.equal((await (await request("/api/admin/inquiries", { cookie })).json()).total, 1);
  await remove(first.id, cookie);
});

test("parallel writes keep every record and rate limits persist across a restart", async () => {
  const results = await Promise.all(Array.from({ length: 6 }, (_, index) => submit({ ...fixture, name: `Зэрэгцээ ${index}` })));
  const cookie = await login();
  assert.equal((await (await request("/api/admin/inquiries", { cookie })).json()).total, 6);
  for (const result of results) await remove(result.id, cookie);
  const ip = address();
  for (let i = 0; i < 8; i++) assert.equal((await request("/api/admin/login", { method: "POST", ip, body: { username, password: "wrong" } })).status, 401);
  await stop(); await start();
  const blocked = await request("/api/admin/login", { method: "POST", ip, body: { username, password } });
  assert.equal(blocked.status, 429);
  assert.ok(Number(blocked.headers.get("retry-after")) > 0);
  const submissionIp = address();
  for (let i = 0; i < 5; i++) assert.equal((await request("/api/inquiries", { method: "POST", ip: submissionIp, body: { ...fixture, phone: "bad" } })).status, 400);
  assert.equal((await request("/api/inquiries", { method: "POST", ip: submissionIp, body: fixture })).status, 429);
});

test("serverless deployments refuse ephemeral JSON storage and never report saved success", async () => {
  await stop(); await start({ VERCEL: "1" });
  const response = await request("/api/inquiries", { method: "POST", body: fixture });
  assert.equal(response.status, 503);
  assert.equal((await response.json()).saved, undefined);
  await stop(); await start();
});

test("corrupt storage is preserved and produces an error instead of false submission success", async () => {
  const filename = path.join(temporary, "private", "store.json");
  const original = await readFile(filename, "utf8");
  try {
    await writeFile(filename, '{"version":1,"inquiries":[{"id":"broken"}],"sessions":[],"rateLimits":{},"submissions":{}}');
    const response = await request("/api/inquiries", { method: "POST", body: fixture });
    assert.equal(response.status, 503);
    assert.equal((await response.json()).saved, undefined);
    assert.match(await readFile(filename, "utf8"), /broken/);
  } finally { await writeFile(filename, original); }
});

test("the public form and responsive admin UI complete a real inquiry lifecycle", { timeout: 120_000 }, async () => {
  const browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE, args: ["--enable-webgl", "--enable-unsafe-swiftshader", "--use-angle=swiftshader"] });
  try {
    const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1, reducedMotion: "reduce", extraHTTPHeaders: { "X-Forwarded-For": address() } });
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", (error) => errors.push(`${page.url()} ${error.message}`));
    page.on("response", (response) => {
      if (response.url().endsWith("/api/admin/logout") && response.status() !== 200) console.log(`Logout returned HTTP ${response.status()}`);
    });
    await page.goto(`${origin}/admin/login`);
    await page.screenshot({ path: "test-results/admin-login.png", fullPage: true });
    await page.locator("#admin-username").fill(username);
    await page.locator("#admin-password").fill(password);
    const [loginResponse] = await Promise.all([
      page.waitForResponse((response) => response.url().endsWith("/api/admin/login")),
      page.getByRole("button", { name: "Нэвтрэх", exact: true }).click(),
    ]);
    assert.equal(loginResponse.status(), 200);
    await page.waitForURL(`${origin}/admin`, { waitUntil: "domcontentloaded" });
    await page.screenshot({ path: "test-results/admin-empty.png", fullPage: true });
    assert.equal(await page.locator("header").count(), 1);
    await page.goto(`${origin}/contact?type=type-c`);
    await page.locator("#inquiry-name").fill("Маягтын шалгалт");
    await page.locator("#inquiry-phone").fill("99119922");
    assert.equal(await page.locator("#inquiry-apartment").inputValue(), "type-c");
    await page.locator("#inquiry-message").fill("Дэлгэрэнгүй мэдээлэл хүсэж байна.");
    await page.getByRole("button", { name: "ЗАХИАЛГА ИЛГЭЭХ", exact: true }).click();
    await page.getByText("Хүсэлт амжилттай илгээгдлээ", { exact: false }).waitFor();
    await page.goto(`${origin}/admin/inquiries`);
    await page.getByRole("button", { name: "Маягтын шалгалт хүсэлтийг харах" }).click();
    const dialog = page.getByRole("dialog");
    await dialog.getByText("Дэлгэрэнгүй мэдээлэл хүсэж байна.", { exact: true }).waitFor();
    await page.locator("#edit-inquiry-status").selectOption("contacted");
    await page.getByRole("button", { name: "Төлөв хадгалах", exact: true }).click();
    await page.getByText("Хүсэлтийн төлөв шинэчлэгдлээ.", { exact: true }).waitFor();
    await page.getByRole("button", { name: "Цонх хаах" }).click();
    await page.locator("#filter-status").selectOption("contacted");
    await page.locator("tbody tr [data-status='contacted']").waitFor({ state: "visible" });
    await page.screenshot({ path: "test-results/admin-inquiries.png", fullPage: true });
    await page.setViewportSize({ width: 390, height: 844 });
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await page.screenshot({ path: "test-results/admin-mobile.png", fullPage: true });
    await page.getByRole("button", { name: "Админ цэс нээх" }).click();
    await page.getByRole("link", { name: "Хяналтын самбар", exact: true }).waitFor({ state: "visible" });
    await page.keyboard.press("Escape");
    await page.getByRole("button", { name: "Маягтын шалгалт хүсэлтийг устгах" }).click();
    await page.getByRole("button", { name: "Болих", exact: true }).click();
    await page.getByRole("button", { name: "Маягтын шалгалт хүсэлтийг устгах" }).click();
    await page.getByRole("button", { name: "Устгахыг батлах", exact: true }).click();
    await page.getByText("Хүсэлтийг устгалаа.", { exact: true }).waitFor();
    await page.getByRole("button", { name: "Админ цэс нээх" }).click();
    await page.getByRole("button", { name: "Системээс гарах", exact: true }).click();
    await page.waitForURL(`${origin}/admin/login`, { waitUntil: "domcontentloaded" });
    const unauthorized = await page.request.get(`${origin}/api/admin/inquiries`);
    assert.equal(unauthorized.status(), 401);
    await page.goto(`${origin}/#project-360`);
    await page.getByRole("button", { name: "3D ОРЧИНД НЭВТРЭХ" }).click();
    await page.waitForFunction(() => document.querySelector("[data-viewer-state]")?.getAttribute("data-viewer-state") === "ready", null, { timeout: 45_000 });
    assert.deepEqual(errors, []);
    await context.close();
  } finally { await browser.close(); }
});
