const { expect } = require('@playwright/test');

class LoginPage {
  constructor(page) {
    this.page = page;

    this.emailOrPhoneInput = page.locator("//input[@id='emailOrPhone']");
    this.loginButton = page.locator("//button[normalize-space()='Login']");
 
 this.noAccountMessage =
page.locator("text=No account found with this phoneNumber");

this.registerLink = page.locator("a.register-link");
 
  

this.logo = page.locator("//img[@alt='One Power Logo']");

this.patientLoginHeading =
page.locator("//h1[normalize-space()='Patient Login']");

this.subtitle =
page.locator("//p[@class='login-subtitle']");

this.emailPhoneLabel =
page.locator("//label[normalize-space()='Email / Phone Number']");

this.mobileValidation = page.getByText("Phone number must be exactly 10 digits");

this.registerText = page.locator("//p[contains(.,\"Don't have an account?\")]");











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


async isAccountNotFound(){

    try{

        await this.noAccountMessage.waitFor({
            timeout:3000
        });

        return true;

    }catch{

        return false;

    }

}

async clickRegister() {

    await this.registerLink.waitFor({
        state: "visible"
    });

    await this.registerLink.click();

    await this.page.waitForURL("**/auth/register");

}


async verifyLoginPage() {

    await expect(this.logo).toBeVisible();

    await expect(this.patientLoginHeading).toBeVisible();

    await expect(this.subtitle).toBeVisible();

    await expect(this.emailPhoneLabel).toBeVisible();

    await expect(this.loginButton).toBeVisible();

    await expect(this.registerLink).toBeVisible();

    await expect(this.registerText).toBeVisible();

}

async clickLogo() {
    await this.logo.click();
}


}

module.exports = { LoginPage };