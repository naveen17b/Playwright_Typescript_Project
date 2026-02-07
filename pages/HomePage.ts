import { Page, Locator, expect } from "@playwright/test";

export class HomePage {
  private readonly page: Page;
  private readonly searchBox: Locator;
  private readonly searchButton: Locator;
  private readonly MyAccountLink: Locator;
  private readonly loginLink: Locator;
  private readonly registerLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.MyAccountLink = page.locator("span:has-text('My Account')");
    this.registerLink = page.locator("a:has-text('Register')");
    this.loginLink = page.locator("a:has-text('Login')");
    this.searchBox = page.locator("input[name='search']");
    this.searchButton = page.locator("button[class='btn btn-default btn-lg']");
  }
  //action methods
  async isHomepageExists() {
    //no eassertions should be added in the methods
    let title: String = await this.page.title();
    if (title) {
      return true;
    }
    // await expect(this.page).toHaveTitle(/Your Store/);
    return false;
  }

  async clickMyAccountLink() {
    try {
      await this.MyAccountLink.click();
    } catch (error) {
      console.error("Error clicking My Account link:", error);
      throw error; //throws error to commands line
    }
    await this.registerLink.click();
  }

  async clickRegisterLink() {
    try {
      await this.registerLink.click();
    } catch (error) {
      console.log("Error clicking My");
    }
  }

  async clickLoginLink() {
    try {
      await this.loginLink.click();
    } catch (error) {
      console.error("Error clicking My Account link:", error);
      throw error;
    }
    await this.loginLink.click();
  }

  async searchProduct(productName: string) {
    try {
      await this.searchBox.fill(productName);
    } catch (error) {
      console.error("Error filling search box:", error);
      throw error;
    }
  }

  async clickSearchButton() {
    try {
      await this.searchButton.click();
    } catch (error) {
      console.error("Error clicking search button:", error);
      throw error;
    }
  }
}
