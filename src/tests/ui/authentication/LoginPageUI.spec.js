const { test, expect } = require('@playwright/test');

const { HomePage } = require('../../../pages/HomePage');
const { LoginPage } = require('../../../pages/LoginPage');

const { baseUrl } = require('../../../../config/env');

const { takeScreenshot } = require('../../../utils/screenshotHelper');
const { writeLog } = require('../../../utils/logger');

test('Login Page UI Validation', async ({ page }) => {

    const homePage = new HomePage(page);
    const loginPage = new LoginPage(page);

    // ======================================
    // Open Home Page
    // ======================================

    await homePage.open(baseUrl);

    writeLog("Home page opened");

    await takeScreenshot(page, "01-home-page.png");

    // ======================================
    // Open Login Page
    // ======================================

    await homePage.clickLogin();

    await expect(page).toHaveURL(/.*\/auth\/login/);

    writeLog("Login page opened");

    await takeScreenshot(page, "02-login-page.png");

    // ======================================
    // Verify Login Page UI
    // ======================================

    await expect(loginPage.logo).toBeVisible();
    writeLog("One Power logo verified");
    await takeScreenshot(page, "03-logo.png");

    await expect(loginPage.patientLoginHeading).toBeVisible();
    writeLog("Patient Login heading verified");
    await takeScreenshot(page, "04-patient-login-heading.png");

    await expect(loginPage.subtitle).toBeVisible();
    writeLog("Login subtitle verified");
    await takeScreenshot(page, "05-login-subtitle.png");

    await expect(loginPage.emailPhoneLabel).toBeVisible();
    writeLog("Email / Phone Number label verified");
    await takeScreenshot(page, "06-email-phone-label.png");

    await expect(loginPage.emailOrPhoneInput).toBeVisible();
    writeLog("Mobile input field verified");
    await takeScreenshot(page, "07-mobile-input.png");

    await expect(loginPage.loginButton).toBeVisible();
    writeLog("Login button verified");
    await takeScreenshot(page, "08-login-button.png");

    await expect(loginPage.registerLink).toBeVisible();
    writeLog("Register link verified");
    await takeScreenshot(page, "09-register-link.png");

    await expect(loginPage.registerText).toBeVisible();
    writeLog("Register text verified");
    await takeScreenshot(page, "10-register-text.png");

    // ======================================
    // Verify Invalid Mobile Number
    // ======================================

    writeLog("Entering invalid mobile number");

    await loginPage.enterMobileNumber("98765");

    await takeScreenshot(page, "11-invalid-mobile.png");

    //await loginPage.clickLogin();

    await expect(loginPage.mobileValidation).toBeVisible();

    writeLog("10-digit validation message verified");

    await takeScreenshot(page, "12-mobile-validation.png");

    // ======================================
// Verify Register Navigation
// ======================================

writeLog("Clicking Register link");

await loginPage.clickRegister();

await expect(page).toHaveURL("https://stg-patient.ophc.in/auth/register");

writeLog("Register page opened successfully");

await takeScreenshot(page, "13-register-page.png");

// ======================================
// Back to Login Page
// ======================================

writeLog("Navigating back to Login page");

await page.goBack();

// Wait until login page is loaded
await expect(page).toHaveURL("https://stg-patient.ophc.in/auth/login");

// Verify Login page heading
await expect(loginPage.patientLoginHeading).toBeVisible();

writeLog("Successfully navigated back to Login page");

await takeScreenshot(page, "14-back-to-login-page.png");


// ======================================
// Verify Logo Navigation to Home Page
// ======================================

writeLog("Clicking One Power logo");

await loginPage.clickLogo();

await expect(page).toHaveURL("https://stg-patient.ophc.in/landing/Homepage");

writeLog("Home page opened successfully after clicking logo");

await takeScreenshot(page, "15-logo-home-navigation.png");

writeLog("Login Page UI Validation Completed Successfully");









});