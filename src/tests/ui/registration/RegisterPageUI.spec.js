const { test, expect } = require('@playwright/test');

const { RegisterPage } = require('../../../pages/RegisterPage');
const { takeScreenshot } = require('../../../utils/screenshotHelper');
const { writeLog } = require('../../../utils/logger');

test('Register Page UI Validation', async ({ page }) => {

    const registerPage = new RegisterPage(page);

    // ======================================
    // Open Register Page
    // ======================================

    await registerPage.openRegisterPage();

    await expect(page).toHaveURL("https://stg-patient.ophc.in/auth/register");

    writeLog("Register page opened");

    await takeScreenshot(page, "01-register-page.png");

    // ======================================
    // Verify Logo
    // ======================================

    await expect(registerPage.logo).toBeVisible();

    writeLog("One Power Logo verified");

    await takeScreenshot(page, "02-logo.png");

    // ======================================
    // Verify Heading
    // ======================================

    await expect(registerPage.heading).toHaveText("Patient Register");

    writeLog("Patient Register heading verified");

    await takeScreenshot(page, "03-heading.png");

    // ======================================
    // Verify Subtitle
    // ======================================

    await expect(registerPage.subtitle)
        .toHaveText("Let's get you all set up so you can access your personal account.");

    writeLog("Subtitle verified");

    await takeScreenshot(page, "04-subtitle.png");

    // ======================================
    // Verify Full Name Label
    // ======================================

    await expect(registerPage.fullNameLabel).toBeVisible();

    writeLog("Full Name label verified");

    await takeScreenshot(page, "05-fullname-label.png");

    // ======================================
    // Verify Email Label
    // ======================================

    await expect(registerPage.emailLabel).toBeVisible();

    writeLog("Email Address label verified");

    await takeScreenshot(page, "06-email-label.png");

    // ======================================
    // Verify Phone Label
    // ======================================

    await expect(registerPage.phoneLabel).toBeVisible();

    writeLog("Phone Number label verified");

    await takeScreenshot(page, "07-phone-label.png");

    // ======================================
    // Verify WhatsApp Label
    // ======================================

    await expect(registerPage.whatsAppLabel).toBeVisible();

    writeLog("WhatsApp label verified");

    await takeScreenshot(page, "08-whatsapp-label.png");

    // ======================================
    // Verify Same As Mobile Text
    // ======================================

    await expect(registerPage.sameAsMobileText).toBeVisible();

    writeLog("Same As Mobile text verified");

    await takeScreenshot(page, "09-same-as-mobile-text.png");
// ======================================
// Same As Mobile Validation
// ======================================

writeLog("Click Same As Mobile checkbox");

try {
    await registerPage.sameAsMobile.click();
} catch (e) {
    // Ignore because application blocks the checkbox
}

await expect(registerPage.sameAsMobileValidation).toBeVisible();

await expect(registerPage.sameAsMobileValidation)
    .toHaveText("Please enter a valid 10-digit phone number first");

writeLog("Validation message displayed successfully");

await takeScreenshot(page, "same-as-mobile-validation.png");

// ======================================
// Verify Close Button
// ======================================

await expect(registerPage.closeButton).toBeVisible();

await expect(registerPage.closeButton).toHaveText("Close");

writeLog("Close button is displayed with correct text");

await takeScreenshot(page, "close-button.png");

// ======================================
// Click Close Button
// ======================================

await registerPage.closeButton.click();

writeLog("Close button clicked successfully");

await takeScreenshot(page, "popup-closed.png");



    // ======================================
    // Verify Terms Text
    // ======================================

    await expect(registerPage.termsText).toContainText("I agree to all the");

    writeLog("Terms and Privacy Policy text verified");

    await takeScreenshot(page, "12-terms-text.png");

    // ======================================
    // Verify Terms Checkbox
    // ======================================

    await expect(registerPage.terms).toBeVisible();

    writeLog("Terms checkbox displayed");

    await registerPage.terms.check();

    await expect(registerPage.terms).toBeChecked();

    writeLog("Terms checkbox checked");

    await takeScreenshot(page, "13-terms-checked.png");

    await registerPage.terms.uncheck();

    await expect(registerPage.terms).not.toBeChecked();

    writeLog("Terms checkbox unchecked");

    await takeScreenshot(page, "14-terms-unchecked.png");

    // ======================================
    // Verify Sign Up Button
    // ======================================

    await expect(registerPage.signUp).toBeVisible();

    writeLog("Sign Up button verified");

    await takeScreenshot(page, "15-sign-up-button.png");

    // ======================================
    // Verify Already Have Account Text
    // ======================================

    await expect(registerPage.alreadyAccountText).toBeVisible();

    writeLog("Already have an account text verified");

    await takeScreenshot(page, "16-already-have-account.png");

    // ======================================
    // Verify Login Link
    // ======================================

    await expect(registerPage.loginLink).toBeVisible();

    writeLog("Login link verified");

    await takeScreenshot(page, "17-login-link.png");

    // ======================================
    // Verify Login Navigation
    // ======================================

    await registerPage.loginLink.click();

    await expect(page).toHaveURL("https://stg-patient.ophc.in/auth/login");

    writeLog("Login page opened successfully");

    await takeScreenshot(page, "18-login-page.png");

    // ======================================
    // Verify Browser Back
    // ======================================

    await page.goBack();

    await expect(page).toHaveURL("https://stg-patient.ophc.in/auth/register");

    writeLog("Returned to Register page successfully");

    await takeScreenshot(page, "19-back-register-page.png");

    // ======================================
    // Test Completed
    // ======================================

// ======================================
// Verify Logo Navigation to Home Page
// ======================================

await expect(registerPage.logo).toBeVisible();

writeLog("One Power Logo is visible");

await takeScreenshot(page, "16-register-logo.png");

await registerPage.logo.click();

await expect(page).toHaveURL("https://stg-patient.ophc.in/landing/Homepage");

writeLog("Successfully navigated to Home page by clicking the logo");

await takeScreenshot(page, "17-home-page-after-logo-click.png");

writeLog("Register Page UI Validation Completed Successfully");
});