const { expect } = require('@playwright/test');

class RegisterPage {
  constructor(page) {
    this.page = page;

    this.fullName = page.locator("//input[@placeholder='Enter full name']");
    this.email = page.locator("//input[@placeholder='name@example.com']");
    this.phone = page.locator("//div[3]//div[1]//input[1]");
    this.sameAsMobile = page.locator("//input[@id='sameAsMobile']");
    this.terms = page.locator("//input[@id='terms']");
    this.signUp = page.locator("//button[@type='submit']");
 
 // Validation messages
this.fullNameRequired = page.locator("text=Full name is required");

this.emailRequired = page.locator("text=Email is required");

this.phoneRequired = page.locator("text=Phone number is required");

this.whatsAppRequired = page.locator("text=WhatsApp number is required");

this.termsRequired = page.locator("text=You must accept terms to continue");
 
 
this.logo = page.locator("//img[@alt='One Power Logo']");

this.heading =
page.locator("//h1[normalize-space()='Patient Register']");

this.subtitle =
page.locator("//p[@class='subtitle']");

this.fullNameLabel =
page.getByText("Full Name *");

this.emailLabel =
page.getByText("Email Address *");

this.phoneLabel =
page.getByText("Phone Number *");

this.whatsAppLabel =
page.getByText("WhatsApp *");

this.sameAsMobileText =
page.getByText("Same as mobile");

this.sameAsMobile =
page.locator("//input[@id='sameAsMobile']");

this.termsText =
page.locator("//label[contains(text(),'I agree to all the')]");

this.terms =
page.locator("//input[@id='terms']");

this.signUp =
page.locator("//button[@type='submit']");

this.alreadyAccountText =
page.getByText("Already have an account?");

this.loginLink =
page.locator("//a[normalize-space()='Login']");


this.sameAsMobileValidation = page.getByText(
    "Please enter a valid 10-digit phone number first"
);
this.closeButton = page.locator("(//span[@class='mdc-button__label'])[1]");




  }

  async waitForRegisterPage() {
    await this.fullName.waitFor({
      state: 'visible',
      timeout: 10000
    });
  }

  async fillRegistrationForm(data) {

    await this.waitForRegisterPage();

    await this.fullName.fill(data.fullName);

    await this.email.fill(data.email);

    await this.phone.fill(data.mobileNumber);

    await this.sameAsMobile.check();

    await this.terms.check();

    await expect(this.signUp).toBeEnabled();
  }

  async clickSignUp() {
    await this.signUp.click();
  }

  async registerUser(data) {
    await this.fillRegistrationForm(data);
    await this.clickSignUp();
  }



async clickSignUp() {
    await this.signUp.click();
}

async verifyValidationMessages() {

    await expect(this.fullNameRequired).toBeVisible();

    await expect(this.emailRequired).toBeVisible();

    await expect(this.phoneRequired).toBeVisible();

    await expect(this.whatsAppRequired).toBeVisible();

    await expect(this.termsRequired).toBeVisible();

}


async enterFullName(name) {
    await this.fullName.fill(name);
}

async enterEmail(email) {
    await this.email.fill(email);
}

async enterPhone(phone) {
    await this.phone.fill(phone);
}

async checkSameAsMobile() {
    await this.sameAsMobile.check();
}

async acceptTerms() {
    await this.terms.check();
}

async openRegisterPage(baseUrl) {

    await this.page.goto(baseUrl);

    await this.page.locator("//button[normalize-space()='Login']").click();

    await this.page.locator("//a[normalize-space()='Register']").click();

    await this.waitForRegisterPage();

}



async openRegisterPage() {

    await this.page.goto("https://stg-patient.ophc.in/auth/register", {
        waitUntil: "domcontentloaded"
    });

    await this.waitForRegisterPage();
}

async refreshRegisterPage() {

    await this.page.reload({
        waitUntil: "domcontentloaded"
    });

    await this.waitForRegisterPage();
}









}

module.exports = { RegisterPage };