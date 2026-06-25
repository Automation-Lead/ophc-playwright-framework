class HomePage {
  constructor(page) {
    this.page = page;

    this.loginButton = page.locator("//button[normalize-space()='Login']");
  }

  async open(url) {
    await this.page.goto(url, { waitUntil: 'domcontentloaded' });

    // Wait until real home-page content is visible
    await this.loginButton.waitFor({
      state: 'visible',
      timeout: 15000
    });

    // Small wait only for UI animation/rendering
    await this.page.waitForTimeout(500);
  }

  async clickLogin() {
    await this.loginButton.waitFor({ state: 'visible' });
    await this.loginButton.click();
  }
}

module.exports = { HomePage };