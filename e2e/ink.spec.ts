import { expect, test, type Page } from "@playwright/test";

let errors: string[];
test.beforeEach(({ page }) => {
  errors = [];
  page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
  page.on("pageerror", (e) => errors.push(String(e)));
});
test.afterEach(() => expect(errors).toEqual([]));

const jump = (page: Page, y: number) => page.evaluate((top) => scrollTo({ top, behavior: "instant" }), y);
const ready = (page: Page) => page.waitForFunction(() => window.__ink?.pieces.length);
const introDone = (page: Page) => page.waitForFunction(() => window.__ink?.introDone, null, { timeout: 20_000 });

for (const [name, width, height] of [["desktop", 1440, 900], ["tablet", 1024, 768], ["phone", 390, 844]] as const) {
  test.describe(name, () => {
    test.use({ viewport: { width, height }, hasTouch: name === "phone", isMobile: name === "phone" });
    test("scrolls, writes everything and rewinds", async ({ page }) => {
      await page.goto("/"); await ready(page);
      await jump(page, 5); await page.waitForTimeout(500);
      const max = await page.evaluate(() => window.__ink!.maxScroll);
      for (let y = 0; y < max + 299; y += 300) {
        await jump(page, Math.min(Math.max(y, 5), max)); await page.waitForTimeout(420);
        const at = await page.evaluate(() => (window.__ink!.pos.y - scrollY) / innerHeight);
        expect(at, `pen height at scroll ${y}`).toBeGreaterThan(0.295); expect(at, `pen height at scroll ${y}`).toBeLessThan(0.855);
      }
      await expect.poll(() => page.evaluate(() => window.__ink!.pieces.every((o) => o.p === 1))).toBe(true);
      await expect(page.locator(".card.on")).toHaveCount(10);
      await expect(page.locator(".job.on")).toHaveCount(5);
      await expect(page.locator(".seal.on")).toHaveCount(1);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      await jump(page, 0);
      await expect.poll(() => page.evaluate(() => window.__ink!.pieces.every((o) => o.p === 0))).toBe(true);
      await expect(page.locator("section .ch.on, .card.on, .seal.on")).toHaveCount(0);
    });
  });
}

test("the nib stays on the ink through the intro", async ({ page }) => {
  await page.goto("/"); await ready(page);
  const gaps = await page.evaluate(() => new Promise<number[]>((done) => {
    const out: number[] = [];
    (function look() {
      const k = window.__ink!;
      if (k.introDone) return done(out);
      if (k.target.lift === 0) out.push(Math.hypot(k.pos.x - k.target.q.x, k.pos.y - k.target.q.y));
      requestAnimationFrame(look);
    })();
  }));
  expect(gaps.length).toBeGreaterThan(50);
  expect(Math.max(...gaps)).toBeLessThan(1);
});

test("doodles, dips and keeps old ink", async ({ page }) => {
  await page.goto("/"); await introDone(page); await page.waitForTimeout(1200);
  await page.mouse.move(150, 200); await page.mouse.down();
  for (let i = 0; i < 40; i++) await page.mouse.move(150 + i * 3, 200 + Math.sin(i / 4) * 50);
  await page.mouse.up();
  expect(await page.evaluate(() => window.__ink!.doodles)).toBe(1);
  await expect(page.locator("#clear")).toBeVisible();

  await jump(page, 150); await page.waitForTimeout(700);
  await page.locator("#bottle").focus(); await page.keyboard.press("Enter");
  await page.waitForFunction(() => window.__ink!.dipping); await page.waitForFunction(() => !window.__ink!.dipping);
  expect(await page.evaluate(() => [window.__ink!.ink, localStorage.getItem("ink")])).toEqual(["#2343c4", "1"]);
  await jump(page, 1300); await page.waitForTimeout(1200);
  const inks = await page.evaluate(() => window.__ink!.pieces.filter((o) => o.p > 0).map((o) => window.__ink!.colors[o.id]));
  expect(inks[0]).toBe("#1b2560"); expect(inks.at(-1)).toBe("#2343c4");
  expect(await page.evaluate(() => window.__ink!.wordInk)).toBe("#1b2560");

  await page.setViewportSize({ width: 1100, height: 800 }); await page.waitForTimeout(700);
  expect(await page.evaluate(() => {
    const c = document.querySelector<HTMLCanvasElement>("#doodle")!;
    return c.getContext("2d")!.getImageData(0, 0, c.width, c.height).data.some((v) => v > 0) && Object.values(window.__ink!.colors).includes("#1b2560");
  })).toBe(true);
});

test("replans the route when the page grows after loading", async ({ page }) => {
  await page.goto("/"); await ready(page); await jump(page, 5); await page.waitForTimeout(400);
  await page.evaluate(() => { document.querySelector<HTMLElement>(".about-body")!.style.paddingBottom = "80px"; });
  await expect.poll(() => page.evaluate(() => {
    const word = window.__ink!.pieces.filter((o) => o.kind === "write").at(-1)!, r = document.querySelector("[data-write=contact] .ch")!.getBoundingClientRect();
    return Math.abs(word.start.y - (r.top + scrollY + r.height / 2));
  })).toBeLessThan(12);
});

test("nav links scroll to their section", async ({ page }) => {
  await page.goto("/"); await introDone(page); await page.waitForTimeout(500);
  await page.locator(".links a", { hasText: "Work" }).click();
  await expect.poll(() => page.evaluate(() => Math.abs(document.querySelector("#work")!.getBoundingClientRect().top)), { timeout: 8000 }).toBeLessThan(3);
});

test("the resume opens as a PDF", async ({ page, request }) => {
  await page.goto("/");
  const res = await request.get((await page.locator("#experience a", { hasText: "resume" }).getAttribute("href"))!);
  expect([res.status(), res.headers()["content-type"]]).toEqual([200, "application/pdf"]);
});

test.describe("reduced motion", () => {
  test.use({ contextOptions: { reducedMotion: "reduce" } });
  test("shows the finished page without the pen", async ({ page }) => {
    await page.goto("/"); await introDone(page);
    await expect(page.locator(".ch:not(.on), .fade:not(.on), .card:not(.on)")).toHaveCount(0);
    await expect(page.locator("#pen")).toBeHidden();
  });
});

test("the progress bar follows the scroll in the current ink", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("ink", "2"));
  await page.goto("/"); await ready(page);
  const bar = page.locator(".progress div");
  const filled = () => bar.evaluate((e) => e.getBoundingClientRect().width / innerWidth);
  expect(await filled()).toBeLessThan(0.01);
  await jump(page, 1e6);
  await expect.poll(filled).toBeGreaterThan(0.99);
  await expect(bar).toHaveCSS("background-color", "rgb(255, 90, 54)");
  expect(await page.evaluate(() => +getComputedStyle(document.querySelector(".progress")!).zIndex > +getComputedStyle(document.querySelector("nav")!).zIndex)).toBe(true);
});

test("search and sharing files are in place", async ({ page, request }) => {
  await page.goto("/");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /^https:/);
  const data = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!);
  expect(data["@graph"].map((n: { "@type": string }) => n["@type"])).toEqual(["ProfilePage", "Person", "ItemList"]);
  const paths = ["/robots.txt", "/sitemap.xml", "/manifest.webmanifest", "/favicon.ico", "/icon-192.png", "/icon-512.png", "/icon-maskable-512.png"];
  for (const sel of ['meta[property="og:image"]', 'link[rel="apple-touch-icon"]']) {
    const el = page.locator(sel), url = (await el.getAttribute(sel.startsWith("meta") ? "content" : "href"))!;
    paths.push(new URL(url, "http://localhost").pathname);
  }
  for (const p of paths) expect((await request.get(p)).status(), p).toBe(200);
  for (const host of ["ko-fi.com", "buymeacoffee.com"]) await expect(page.locator(`.support a[href*="${host}"]`)).toHaveCount(1);
});
