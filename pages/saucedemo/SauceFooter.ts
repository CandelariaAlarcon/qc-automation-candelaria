import { Locator, Page } from "@playwright/test";

// Las tres redes que aparecen en el footer de SauceDemo.
export type SocialNetwork = "X" | "Facebook" | "LinkedIn";

export class SauceFooter {
  private readonly page: Page;
  private readonly footer: Locator;

  constructor(page: Page) {
    this.page = page;
    // El <footer> de la página tiene el rol "contentinfo".
    this.footer = page.getByRole("contentinfo");
  }

  // Devuelve el enlace de una red social buscándolo por su texto visible.
  getSocialLink(network: SocialNetwork): Locator {
    return this.footer.getByRole("link", { name: network, exact: true });
  }

  // Hace clic en el enlace y devuelve la pestaña nueva que se abre.
  async openSocialLink(network: SocialNetwork): Promise<Page> {
    const newTabPromise = this.page.waitForEvent("popup");
    await this.getSocialLink(network).click();
    const newTab = await newTabPromise;
    await newTab.waitForLoadState();
    return newTab;
  }
}