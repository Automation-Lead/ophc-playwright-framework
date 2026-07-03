const { expect } = require('@playwright/test');

class RegisterPage {

    constructor(page) {

        this.page = page;

        // ===========================
        // Form Fields
        // ===========================

        this.fullName = page.locator("//input[@placeholder='Enter full name']");
        this.email = page.locator("//input[@placeholder='name@example.com']");
        this.phone = page.locator("//div[3]//div[1]//input[1]");

        this.sameAsMobile = page.locator("#sameAsMobile");
        this.terms = page.locator("#terms");

        this.signUp = page.locator("//button[@type='submit']");

        // ===========================
        // Validation Messages
        // ===========================

        this.fullNameRequired = page.getByText("Full name is required");
        this.emailRequired = page.getByText("Email is required");
        this.phoneRequired = page.getByText("Phone number is required");
        this.whatsAppRequired = page.getByText("WhatsApp number is required");
        this.termsRequired = page.getByText("You must accept terms to continue");

        this.sameAsMobileValidation = page.getByText(
            "Please enter a valid 10-digit phone number first"
        );

        // ===========================
        // Page Elements
        // ===========================

        this.logo = page.locator("//img[@alt='One Power Logo']");
        this.heading = page.getByText("Patient Register");
        this.subtitle = page.locator("//p[@class='subtitle']");

        this.fullNameLabel = page.getByText("Full Name *");
        this.emailLabel = page.getByText("Email Address *");
        this.phoneLabel = page.getByText("Phone Number *");
       this.whatsAppLabel = page.locator("//label[contains(normalize-space(.), 'WhatsApp')]");

        this.sameAsMobileText = page.getByText("Same as mobile");

        this.termsText = page.locator("//label[contains(text(),'I agree to all the')]");

        this.alreadyAccountText = page.getByText("Already have an account?");
        this.loginLink = page.getByText("Login");

        this.closeButton = page.locator("//span[@class='mdc-button__label']");
    }



   // =====================================
// Wait For Register Page
// =====================================

async waitForRegisterPage() {

    await expect(this.fullName).toBeVisible({
        timeout: 30000
    });

}

    // =====================================
    // Open Register Page
    // =====================================


async openRegisterPage() {

    await this.page.goto(
        "https://stg-patient.ophc.in/auth/register",
        {
            waitUntil: "domcontentloaded",
            timeout: 60000
        }
    );

    console.log("Current URL:", this.page.url());

    await this.waitForRegisterPage();
}


    async refreshRegisterPage() {

        await this.page.reload({
            waitUntil: "domcontentloaded"
        });

        await this.waitForRegisterPage();

    }

    // =====================================
    // Enter Data
    // =====================================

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

        // Verify checkbox is checked
        await expect(this.sameAsMobile).toBeChecked();

    }

    async acceptTerms() {

        await this.terms.check();

        await expect(this.terms).toBeChecked();

    }

    async clickSignUp() {

        await this.signUp.click();

    }

    // =====================================
    // Complete Registration
    // =====================================

    async fillRegistrationForm(data) {

        await this.enterFullName(data.fullName);

        await this.enterEmail(data.email);

        await this.enterPhone(data.mobileNumber);

        await this.checkSameAsMobile();

        await this.acceptTerms();

    }

    async registerUser(data) {

        await this.fillRegistrationForm(data);

        await this.clickSignUp();

    }

    // =====================================
    // Validation
    // =====================================

    async verifyValidationMessages() {

        await expect(this.fullNameRequired).toBeVisible();

        await expect(this.emailRequired).toBeVisible();

        await expect(this.phoneRequired).toBeVisible();

        await expect(this.whatsAppRequired).toBeVisible();

        await expect(this.termsRequired).toBeVisible();

    }

}

module.exports = { RegisterPage };