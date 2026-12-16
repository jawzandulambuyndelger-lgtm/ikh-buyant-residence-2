import { expect, test } from "@playwright/test";

for (const width of [1440, 390]) {
  test(`admin login styles load at ${width}px after public navigation`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const route of ["/admin/login", "/", "/admin/login"]) {
      await page.goto(route);
      const styles = await page.locator("link[rel=stylesheet]").evaluateAll((links) => links.map((link) => (link as HTMLLinkElement).href).filter((url) => new URL(url).origin === location.origin));
      for (const stylesheet of styles) expect((await page.request.get(stylesheet)).status(), stylesheet).toBe(200);
      if (route !== "/admin/login") continue;
      const root = page.locator("main");
      await expect(root).toHaveCSS("display", "grid");
      await expect(root).toHaveCSS("background-color", "rgb(8, 20, 47)");
      const columns = await root.evaluate((element) => getComputedStyle(element).gridTemplateColumns.split(" ").length);
      expect(columns).toBe(width >= 901 ? 2 : 1);
      await expect(page.locator("#admin-username")).toHaveCSS("border-top-width", "1px");
      await expect(page.locator("#admin-password")).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    }
  });
}
