const { test, expect } = require('@playwright/test');
const { RegisterPage } = require('../../../pages/RegisterPage');
const { takeScreenshot } = require('../../../utils/screenshotHelper');
const { writeLog } = require('../../../utils/logger');

test('Register Validation Flow', async ({ page }) => {

    const registerPage = new RegisterPage(page);

    // Open Register page only once
    await registerPage.openRegisterPage();

    // ==========================================================
    // TC01 - All fields empty
    // ==========================================================

    writeLog("TC01 - Empty Form Validation");

    await registerPage.clickSignUp();

    await registerPage.verifyValidationMessages();

    await takeScreenshot(page, "TC01-EmptyForm.png");

    // Refresh Register Page
    await registerPage.refreshRegisterPage();

    // ==========================================================
    // TC02 - Full Name Only
    // ==========================================================

    writeLog("TC02 - Full Name Only");

    await registerPage.enterFullName("Shiv");

    await registerPage.clickSignUp();

    await expect(registerPage.fullNameRequired).not.toBeVisible();
    await expect(registerPage.emailRequired).toBeVisible();
    await expect(registerPage.phoneRequired).toBeVisible();
    await expect(registerPage.whatsAppRequired).toBeVisible();
    await expect(registerPage.termsRequired).toBeVisible();

    await takeScreenshot(page, "TC02-FullName.png");

    // Refresh Register Page
    await registerPage.refreshRegisterPage();

    // ==========================================================
    // TC03 - Full Name + Email
    // ==========================================================

    writeLog("TC03 - Full Name + Email");

    await registerPage.enterFullName("Shiv");

    await registerPage.enterEmail("shiv@test.com");

    await registerPage.clickSignUp();

    await expect(registerPage.phoneRequired).toBeVisible();
    await expect(registerPage.whatsAppRequired).toBeVisible();
    await expect(registerPage.termsRequired).toBeVisible();

    await takeScreenshot(page, "TC03-NameEmail.png");

    // Refresh Register Page
    await registerPage.refreshRegisterPage();

    // ==========================================================
    // TC04 - Name + Email + Phone
    // ==========================================================

    writeLog("TC04 - Name + Email + Phone");

    await registerPage.enterFullName("Shiv");

    await registerPage.enterEmail("shiv@test.com");

    await registerPage.enterPhone("9876543210");

    await registerPage.clickSignUp();

    await expect(registerPage.whatsAppRequired).toBeVisible();
    await expect(registerPage.termsRequired).toBeVisible();

    await takeScreenshot(page, "TC04-Phone.png");

    // Refresh Register Page
    await registerPage.refreshRegisterPage();

   writeLog("TC05 - Same As Mobile");

await registerPage.enterFullName("Shiv");

await registerPage.enterEmail("shiv@test.com");

await registerPage.enterPhone("9876543210");

await registerPage.checkSameAsMobile();

await registerPage.clickSignUp();

await expect(registerPage.termsRequired).toBeVisible();

await takeScreenshot(page, "TC05-SameAsMobile.png");

    writeLog("Register Validation Flow Completed Successfully");

}); 

// | Test Case ID | Description                                             | Expected Result                                                           |
// | ------------ | ------------------------------------------------------- | ------------------------------------------------------------------------- |
// | **RV_TC01**  | Click Sign Up without entering any data                 | All mandatory validation messages should be displayed.                    |
// | **RV_TC02**  | Enter only Full Name and click Sign Up                  | Email, Phone, WhatsApp and Terms validation messages should be displayed. |
// | **RV_TC03**  | Enter Full Name and Email                               | Phone, WhatsApp and Terms validation messages should be displayed.        |
// | **RV_TC04**  | Enter Full Name, Email and Phone                        | WhatsApp and Terms validation messages should be displayed.               |
// | **RV_TC05**  | Enter Full Name, Email, Phone and select Same As Mobile | Only Terms validation message should be displayed.                        |
