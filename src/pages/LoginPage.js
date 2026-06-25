class LoginPage {
  constructor(page) {
    this.page = page;

    this.emailOrPhoneInput = page.locator("//input[@id='emailOrPhone']");
    this.loginButton = page.locator("//button[normalize-space()='Login']");
  }

  async enterMobileNumber(mobileNumber) {
    await this.emailOrPhoneInput.waitFor({ state: 'visible' });
    await this.emailOrPhoneInput.fill(mobileNumber);
  }

  async clickLogin() {
    await this.loginButton.click();
  }

  async loginWithMobile(mobileNumber) {
    await this.enterMobileNumber(mobileNumber);
    await this.clickLogin();
  }
}

module.exports = { LoginPage };