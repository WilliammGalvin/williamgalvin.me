import { expect, test, type Page } from "@playwright/test";

const navigation = (page: Page) => page.getByRole("navigation");

async function openHome(page: Page) {
  await page.goto("/");
  await expect(navigation(page)).toBeVisible();
  await expect(
    page.getByRole("heading", { name: /Systems\s+Developer\./ }),
  ).toBeVisible();
}

async function goToSection(page: Page, title: string) {
  const button = navigation(page).getByRole("button", {
    name: title,
    exact: true,
  });

  await button.click();
  await expect(button).toHaveAttribute("aria-current", "page");
}

test.describe("default theme", () => {
  test.use({ colorScheme: "dark" });

  test("defaults to light mode even when the system prefers dark", async ({
    page,
  }) => {
    await openHome(page);

    await expect(page.locator("html")).not.toHaveClass(/dark/);
    await expect
      .poll(() => page.evaluate(() => localStorage.getItem("theme")))
      .toBeNull();
    await expect(
      page.getByText(/Available for\s+summer\s+internships\./),
    ).toBeVisible();
    await expect(page.getByText(/winter/i)).toHaveCount(0);
  });
});

test("hides panel scrollbars while keeping panels scrollable", async ({
  page,
}) => {
  await openHome(page);

  const panel = page.locator("main > div > ul > li").first();

  await expect(panel).toHaveCount(1);
  await expect(panel).toHaveCSS("overflow-y", "auto");
  expect(
    await panel.evaluate((element) => getComputedStyle(element).scrollbarWidth),
  ).toBe("none");
});

test("navigates between every section", async ({ page }) => {
  const sections = [
    { tab: "Home", heading: "Systems Developer." },
    { tab: "Experience", heading: "Experience" },
    { tab: "About", heading: "Background" },
    { tab: "Leadership", heading: "Leadership" },
    { tab: "Articles", heading: "Medium articles" },
    { tab: "Projects", heading: "What I've made" },
    { tab: "Contact", heading: "Get in touch" },
  ];

  await openHome(page);

  for (const section of sections) {
    await goToSection(page, section.tab);
    await expect(
      page.getByRole("heading", { name: section.heading, exact: true }),
    ).toBeInViewport();
  }
});

test("hero button navigates to projects", async ({ page }) => {
  await openHome(page);

  await page
    .getByRole("button", { name: "See my projects", exact: true })
    .click();

  await expect(
    page.getByRole("heading", { name: "What I've made", exact: true }),
  ).toBeInViewport();
  await expect(
    navigation(page).getByRole("button", { name: "Projects", exact: true }),
  ).toHaveAttribute("aria-current", "page");
});

test("loads projects, maps categories, and centers the grid", async ({
  page,
}) => {
  await openHome(page);
  await goToSection(page, "Projects");
  await expect(
    page.getByRole("heading", { name: "What I've made", exact: true }),
  ).toBeInViewport();

  await expect(
    page.getByText("ull-benchmarking", { exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText("Other Development", { exact: true }),
  ).toBeVisible();

  const githubLink = page.getByRole("link", { name: /GitHub/ }).first();
  await expect(githubLink).toHaveAttribute("href", /github\.com/);
  await expect(githubLink).toHaveAttribute("target", "_blank");
  await expect(githubLink).toHaveAttribute("rel", "noopener noreferrer");

  const grid = page.locator("ul.grid-flow-row");
  const box = await grid.boundingBox();
  const viewport = page.viewportSize();

  expect(box).not.toBeNull();
  expect(viewport).not.toBeNull();
  expect(
    Math.abs(box!.x + box!.width / 2 - viewport!.width / 2),
  ).toBeLessThan(8);
});

test("loads articles with safe external links", async ({ page }) => {
  await openHome(page);
  await goToSection(page, "Articles");

  const article = page.getByRole("link", {
    name: /Exploring the Foundation of Language Processing/,
  });
  await expect(article).toBeVisible();
  await expect(article).toHaveAttribute("href", /medium\.com/);
  await expect(article).toHaveAttribute("target", "_blank");
  await expect(article).toHaveAttribute("rel", "noopener noreferrer");

  const allArticles = page.getByRole("link", { name: /View all articles/ });
  await expect(allArticles).toHaveAttribute("href", /medium\.com/);
  await expect(allArticles).toHaveAttribute("rel", "noopener noreferrer");
});

test("renders contact links", async ({ page }) => {
  await openHome(page);
  await goToSection(page, "Contact");

  await expect(
    page.getByRole("link", { name: /liam\.galvin@bell\.net/ }),
  ).toHaveAttribute("href", "mailto:liam.galvin@bell.net");
  await expect(
    page.getByRole("link", { name: /resume\.pdf/ }),
  ).toHaveAttribute("href", "/resume.pdf");
  await expect(
    page.getByRole("link", { name: /LinkedIn/ }),
  ).toHaveAttribute("rel", "noopener noreferrer");
  await expect(
    page.getByRole("link", { name: /WilliammGalvin/ }),
  ).toHaveAttribute("href", "https://github.com/WilliammGalvin");
});

test("theme toggle persists across reloads", async ({ page }) => {
  await openHome(page);

  const html = page.locator("html");
  const toggle = page.getByRole("button", { name: "Toggle color theme" });

  await expect(html).not.toHaveClass(/dark/);

  await toggle.click();
  await expect(html).toHaveClass(/dark/);
  await expect
    .poll(() => page.evaluate(() => localStorage.getItem("theme")))
    .toBe("dark");

  await page.reload();
  await expect(html).toHaveClass(/dark/);

  await toggle.click();
  await expect(html).not.toHaveClass(/dark/);
  await expect
    .poll(() => page.evaluate(() => localStorage.getItem("theme")))
    .toBe("light");
});

test.describe("mobile navigation", () => {
  test.use({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  });

  test("opens, navigates, and closes", async ({ page }) => {
    await openHome(page);

    const menu = page.getByRole("button", {
      name: "Toggle navigation menu",
    });
    const panel = page.locator("#mobile-navigation");

    await expect(menu).toHaveAttribute("aria-expanded", "false");
    await expect(panel).toBeHidden();

    await menu.click();
    await expect(menu).toHaveAttribute("aria-expanded", "true");
    await expect(panel).toBeVisible();
    await expect(
      panel.getByRole("button", { name: "Home", exact: true }),
    ).toHaveAttribute("aria-current", "page");

    await panel
      .getByRole("button", { name: "Experience", exact: true })
      .click();

    await expect(menu).toHaveAttribute("aria-expanded", "false");
    await expect(
      page.getByRole("heading", { name: "Experience", exact: true }),
    ).toBeInViewport();
  });
});
