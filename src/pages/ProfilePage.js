class ProfilePage {
  constructor(page) {
    this.page = page;

    this.profileButton = page.locator(
      "//div[contains(@class,'auth-section')]//img[contains(@class,'profile-avatar')]"
    );

    this.logoutButton = page.locator("//span[normalize-space()='Log out']");
  
  this.networkErrorMessage = page.locator("text=Network error. Please check your connection.");
  
  }

  async waitForProfileButton() {
    await this.profileButton.waitFor({
      state: 'visible',
      timeout: 15000
    });
  }

  async clickProfileButton() {
    await this.waitForProfileButton();
    await this.profileButton.click();

    await this.logoutButton.waitFor({
      state: 'visible',
      timeout: 10000
    });
  }

  async clickLogout() {
    await this.logoutButton.scrollIntoViewIfNeeded();
    await this.logoutButton.click();
  }

  async logout() {
    await this.clickProfileButton();
    await this.clickLogout();
  }

async isNetworkErrorDisplayed() {
    return await this.networkErrorMessage.isVisible().catch(() => false);
}

async getNetworkErrorText() {
    return await this.networkErrorMessage.textContent();
}






}

module.exports = { ProfilePage };