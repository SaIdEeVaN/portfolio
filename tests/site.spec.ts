import { expect, test, type Page } from "@playwright/test";
import { PAGES } from "../src/app/lib/pages";
import { PROJECTS } from "../src/app/lib/projects";

const ROUTES = [
  ...PAGES.map((page) => page.href as string),
  ...PROJECTS.map((project) => `/projects/${project.slug}`),
];
const WIDTHS = [320, 360, 390, 768, 1440];

// Collects console errors, uncaught exceptions and requests to other sites for the whole test.
// Every icon, font and image is served by this site, so a request elsewhere is a regression.
function watchErrors(page: Page, baseURL: string | undefined) {
  const origin = new URL(baseURL!).origin;
  const errors: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("request", (request) => {
    const url = new URL(request.url());
    if (url.protocol.startsWith("http") && url.origin !== origin) {
      errors.push(`request to another site: ${request.url()}`);
    }
  });
  return errors;
}

// Loads a page, waits out the intro loader, then scrolls to the bottom so every
// scroll reveal and chart has mounted before anything is measured.
async function open(page: Page, route: string) {
  await page.goto(route);
  await page.waitForFunction(() => document.documentElement.dataset.appReady === "true");

  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  const step = page.viewportSize()!.height / 2;
  for (let y = 0; y <= height; y += step) {
    await page.evaluate((top) => window.scrollTo(0, top), y);
    await page.waitForTimeout(40);
  }
  await page.waitForTimeout(800);
}

// Anything wider than the screen: the page itself, an element poking past the right edge,
// or a heading whose text is wider than its own box (which overflow: clip would hide).
async function findOverflow(page: Page) {
  return page.evaluate(() => {
    const width = document.documentElement.clientWidth;
    const problems: string[] = [];
    const describe = (element: Element) =>
      `${element.tagName.toLowerCase()}.${String(element.className).split(" ")[0]} "${element.textContent?.trim().slice(0, 30)}"`;

    if (document.documentElement.scrollWidth > width) {
      problems.push(`page is ${document.documentElement.scrollWidth}px wide`);
    }
    for (const element of document.querySelectorAll("body *")) {
      // The skills marquee scrolls past both edges on purpose; the loader and wipe are overlays.
      if (element.closest(".marquee-wrap, .loader, .wipe")) continue;
      const box = element.getBoundingClientRect();
      if (box.width > 0 && box.right > width + 1) {
        problems.push(`${describe(element)} ends at ${Math.round(box.right)}px`);
      }
    }
    for (const heading of document.querySelectorAll("h1, h2, h3, .feature__title, .next-page__title")) {
      if (heading.scrollWidth > heading.clientWidth + 1) {
        problems.push(`${describe(heading)} text is ${heading.scrollWidth}px in ${heading.clientWidth}px`);
      }
    }
    // A skill's name is one word in a narrow tile: it must end inside the tile's padding.
    for (const name of document.querySelectorAll(".tile__name")) {
      const tile = name.closest(".tile")!;
      const style = getComputedStyle(tile);
      const inner =
        tile.getBoundingClientRect().right - parseFloat(style.paddingRight) - parseFloat(style.borderRightWidth);
      const right = name.getBoundingClientRect().right;
      if (right > inner + 1) {
        problems.push(`${describe(name)} runs ${Math.round(right - inner)}px past its tile`);
      }
    }
    return problems.slice(0, 10);
  });
}

for (const width of WIDTHS) {
  test.describe(`${width}px wide`, () => {
    test.use({ viewport: { width, height: 900 } });

    for (const route of ROUTES) {
      test(`${route} fits the screen with no errors`, async ({ page, baseURL }) => {
        const errors = watchErrors(page, baseURL);
        await open(page, route);
        expect(await findOverflow(page)).toEqual([]);
        expect(errors).toEqual([]);
      });
    }
  });
}

test.describe("with reduced motion", () => {
  test.use({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });

  for (const route of ROUTES) {
    test(`${route} fits the screen with no errors`, async ({ page, baseURL }) => {
      const errors = watchErrors(page, baseURL);
      await open(page, route);
      expect(await findOverflow(page)).toEqual([]);
      expect(errors).toEqual([]);
    });
  }
});

test.describe("titles and share previews", () => {
  test("every page has its own title", async ({ page }) => {
    const titles = new Set<string>();
    for (const route of ROUTES) {
      await page.goto(route);
      titles.add(await page.title());
    }
    expect(titles.size).toBe(ROUTES.length);
  });

  for (const project of PROJECTS) {
    test(`/projects/${project.slug} has its own share tags and preview images`, async ({ page, request }) => {
      const path = `/projects/${project.slug}`;
      await page.goto(path);

      await expect(page).toHaveTitle(new RegExp(`^${project.name}`));
      await expect(page.locator("h1")).toHaveText(project.name);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", new RegExp(`${path}$`));
      await expect(page.locator('meta[property="og:description"]')).toHaveAttribute("content", project.summary);

      for (const selector of ['meta[property="og:image"]', 'meta[name="twitter:image"]']) {
        const url = new URL((await page.locator(selector).getAttribute("content"))!);
        expect(url.pathname.startsWith(`${path}/`)).toBe(true);
        const image = await request.get(url.pathname);
        expect(image.status()).toBe(200);
        expect(image.headers()["content-type"]).toBe("image/png");
      }
    });
  }

  test("an unknown project is a 404", async ({ request }) => {
    expect((await request.get("/projects/not-a-project")).status()).toBe(404);
  });

  test("the sitemap lists every project page", async ({ request }) => {
    const sitemap = await (await request.get("/sitemap.xml")).text();
    for (const project of PROJECTS) {
      expect(sitemap).toContain(`/projects/${project.slug}</loc>`);
    }
  });
});

test.describe("getting to a project", () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test("the Supabase skill leads to Recallio's source and demo", async ({ page }) => {
    await open(page, "/skills");
    const tile = page.locator(".tile").filter({ hasText: "Supabase" });
    await tile.getByRole("link", { name: "Recallio" }).click();
    await expect(page).toHaveURL("/projects/recallio");
    await expect(page.getByRole("link", { name: "View code on GitHub" })).toHaveAttribute(
      "href", "https://github.com/SaIdEeVaN/recallio",
    );
    await expect(page.getByRole("link", { name: "Open live demo" })).toHaveAttribute(
      "href", "https://recallio-sai.vercel.app",
    );
  });

  test("a card on /projects opens that project, with Projects marked in the nav", async ({ page }) => {
    const [project] = PROJECTS;
    await open(page, "/projects");
    await page.locator(`#${project.slug} a`).click();

    await expect(page).toHaveURL(`/projects/${project.slug}`);
    await expect(page.locator("h1")).toHaveText(project.name);
    await expect(page.locator('.nav__link[aria-current="true"]')).toHaveText("Projects");
  });

  test("the next-project link goes to the next project", async ({ page }) => {
    const [first, second] = PROJECTS;
    await open(page, `/projects/${first.slug}`);
    await page.getByRole("navigation", { name: "Next project" }).getByRole("link").click();

    await expect(page).toHaveURL(`/projects/${second.slug}`);
    await expect(page.locator("h1")).toHaveText(second.name);
  });

  test("the Experience page links the club role to its project page", async ({ page }) => {
    await open(page, "/experience");
    await page.getByRole("link", { name: /See the club website I built/ }).click();

    await expect(page).toHaveURL("/projects/bic-rec");
    await expect(page.locator("h1")).toHaveText("Blockchain Innovation Club, REC");
    await expect(page.getByRole("link", { name: "View code on GitHub" })).toHaveCount(0);
    await expect(page.getByRole("link", { name: "Visit website" })).toHaveAttribute(
      "href", "https://bicrec.web.app",
    );
  });

  test("old /projects#slug links still land on that project's card", async ({ page }) => {
    await page.goto("/projects#bic-rec");
    await expect(page.locator("#bic-rec")).toBeInViewport();
  });
});
