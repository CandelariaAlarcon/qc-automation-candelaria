import { expect, test } from "../fixtures/saucedemo.fixture";
import { SauceFooter, SocialNetwork } from "../../pages/saucedemo/SauceFooter";

// Destino esperado de cada enlace del footer.
const socialLinks: { network: SocialNetwork; url: string }[] = [
  { network: "X", url: "https://x.com/saucelabs" },
  { network: "Facebook", url: "https://www.facebook.com/saucelabs" },
  { network: "LinkedIn", url: "https://www.linkedin.com/company/sauce-labs/" },
];

test.describe(
  "SauceDemo - Redes sociales",
  { tag: ["@saucedemo", "@social"] },
  () => {
    for (const social of socialLinks) {
      test(`abre el enlace de ${social.network} en una pestaña nueva`, async ({
        page,
        authenticatedInventoryPage,
      }) => {
        const footer = new SauceFooter(page);

        await test.step("Simula el sitio externo para no depender de él", async () => {
          await page.context().route(social.url, (route) =>
            route.fulfill({
              status: 200,
              contentType: "text/html",
              body: "<h1>Sitio externo simulado</h1>",
            }),
          );
        });

        await test.step("Verifica el destino del enlace", async () => {
          const link = footer.getSocialLink(social.network);
          await expect(link).toBeVisible();
          await expect(link).toHaveAttribute("href", social.url);
          await expect(link).toHaveAttribute("target", "_blank");
        });

        const newTab = await test.step("Abre el enlace en una pestaña nueva", async () => {
          const tab = await footer.openSocialLink(social.network);
          await expect(tab).toHaveURL(social.url);
          return tab;
        });

        await test.step("Cierra la pestaña y vuelve a SauceDemo", async () => {
          await newTab.close();
          await page.bringToFront();
          await expect(page).toHaveURL(/inventory\.html/);
          await authenticatedInventoryPage.waitUntilLoaded();
        });
      });
    }
  },
);