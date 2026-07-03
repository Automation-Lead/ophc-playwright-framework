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

    writeLog("TC01 - verify Home page opened");

    await takeScreenshot(page, "01-home-page.png");

    // ======================================
    // Open Login Page
    // ======================================

    await homePage.clickLogin();

    await expect(page).toHaveURL(/.*\/auth\/login/);

    writeLog("TC02 - verify Login page opened");

    await takeScreenshot(page, "02-login-page.png");

    // ======================================
    // Verify Login Page UI
    // ======================================

    await expect(loginPage.logo).toBeVisible();
    
    writeLog("TC03 - verify One Power logo verified");
    await takeScreenshot(page, "03-logo.png");

    await expect(loginPage.patientLoginHeading).toBeVisible();
    writeLog("TC04 - verify Patient Login heading verified");
    await takeScreenshot(page, "04-patient-login-heading.png");

    await expect(loginPage.subtitle).toBeVisible();
    writeLog("TC05 - Verify Login subtitle");
    await takeScreenshot(page, "05-login-subtitle.png");

    await expect(loginPage.emailPhoneLabel).toBeVisible();
    writeLog("TC06 - Verify Email / Phone Number Label");
    await takeScreenshot(page, "06-email-phone-label.png");

    await expect(loginPage.emailOrPhoneInput).toBeVisible();
    writeLog("TC07 - Verify Mobile Number Input Field");
    await takeScreenshot(page, "07-mobile-input.png");

    await expect(loginPage.loginButton).toBeVisible();
    writeLog("TC08 - Verify Login Button");
    await takeScreenshot(page, "08-login-button.png");

    await expect(loginPage.registerLink).toBeVisible();
    writeLog("TC09 - Verify Register Link");
    await takeScreenshot(page, "09-register-link.png");

    await expect(loginPage.registerText).toBeVisible();
    writeLog("TC10 - Verify Register Text");
    await takeScreenshot(page, "10-register-text.png");

    // ======================================
    // Verify Invalid Mobile Number
    // ======================================

    writeLog("TC11 - Verify Invalid Mobile Number Validation");

    await loginPage.enterMobileNumber("98765");

    await takeScreenshot(page, "11-invalid-mobile.png");

    //await loginPage.clickLogin();

    await expect(loginPage.mobileValidation).toBeVisible();

    writeLog("TC12 - Verify 10-digit validation message verified");

    await takeScreenshot(page, "12-mobile-validation.png");

    // ======================================
// Verify Register Navigation
// ======================================

writeLog("TC13 - Verify Clicking Register link");

await loginPage.clickRegister();

await expect(page).toHaveURL(/.*\/auth\/register/);

writeLog("TC14 - Verify Register page opened successfully");

await takeScreenshot(page, "13-register-page.png");

// ======================================
// Back to Login Page
// ======================================

writeLog("TC15 - Verify Navigating back to Login page");

await page.goBack();

// Wait until login page is loaded
await expect(page).toHaveURL("https://stg-patient.ophc.in/auth/login");

// Verify Login page heading
await expect(loginPage.patientLoginHeading).toBeVisible();

writeLog("TC16 - Verify Successfully navigated back to Login page");

await takeScreenshot(page, "14-back-to-login-page.png");


// ======================================
// Verify Logo Navigation to Home Page
// ======================================

writeLog("TC17 - Verify Clicking One Power logo");

await loginPage.clickLogo();

await expect(page).toHaveURL("https://stg-patient.ophc.in/landing/Homepage");

writeLog("TC18 - Verify Home page opened successfully after clicking logo");

await takeScreenshot(page, "15-logo-home-navigation.png");

writeLog("Login Page UI Validation Completed Successfully");



});


// Login Page UI Validation
// │
// ├── TC01 - Verify Login Page Opens Successfully
// ├── TC02 - Verify One Power Logo
// ├── TC03 - Verify Patient Login Heading
// ├── TC04 - Verify Login Subtitle
// ├── TC05 - Verify Email / Phone Number Label
// ├── TC06 - Verify Mobile Number Input Field
// ├── TC07 - Verify Login Button
// ├── TC08 - Verify Register Link
// ├── TC09 - Verify Register Text
// ├── TC10 - Verify Invalid Mobile Number Validation
// ├── TC11 - Verify Register Link Navigation
// ├── TC12 - Verify Browser Back Navigation
// └── TC13 - Verify Logo Navigation to Home Page