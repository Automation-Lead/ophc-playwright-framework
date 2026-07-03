const { test, expect } = require('@playwright/test');
const { allure } = require('allure-playwright');

const { HomePage } = require('../../../pages/HomePage');
const { LoginPage } = require('../../../pages/LoginPage');
const { OtpPage } = require('../../../pages/OtpPage');
const { ProfilePage } = require('../../../pages/ProfilePage');

const { baseUrl } = require('../../../../config/env');
const { mobileNumber, otp } = require('../../../testdata/loginData');

const { takeScreenshot } = require('../../../utils/screenshotHelper');
const { writeLog } = require('../../../utils/logger');

test('User should login with mobile OTP and logout successfully', async ({ page }) => {
  await allure.epic('OPHC Patient Application');
  await allure.feature('Authentication');
  await allure.story('Login with Mobile OTP and Logout');
  await allure.severity('critical');

  const homePage = new HomePage(page);
  const loginPage = new LoginPage(page);
  const otpPage = new OtpPage(page);
  const profilePage = new ProfilePage(page);

  await allure.step('Open home page', async () => {
    await homePage.open(baseUrl);
    await takeScreenshot(page, '01-home-page.png');
    writeLog('Home page opened');
  });

  await allure.step('Open login page', async () => {
    await homePage.clickLogin();
    await expect(loginPage.emailOrPhoneInput).toBeVisible();
    await takeScreenshot(page, '02-login-page.png');
    writeLog('Home page Login button clicked');
  });

  await allure.step('Enter mobile number', async () => {
    await loginPage.enterMobileNumber(mobileNumber);
    await takeScreenshot(page, '03-mobile-number-entered.png');
    writeLog('Mobile number entered');
  });

  await allure.step('Go to OTP page', async () => {
    await loginPage.clickLogin();
    await otpPage.waitForOtpPage();
    await takeScreenshot(page, '04-otp-page.png');
    writeLog('OTP page displayed');
  });

  await allure.step('Enter and verify OTP', async () => {
    await otpPage.enterOtp(otp);
    await otpPage.verifyOtpEntered(otp);
    await takeScreenshot(page, '05-otp-entered.png');
    writeLog('OTP entered successfully');
  });

  await allure.step('Verify OTP and confirm success popup', async () => {
    await otpPage.clickVerify();
    await expect(otpPage.popup).toBeVisible();
    await takeScreenshot(page, '06-success-popup.png');
    writeLog('Success popup displayed');
  });

  await allure.step('Open profile menu', async () => {
    await profilePage.clickProfileButton();
    await takeScreenshot(page, '07-profile-menu.png');
    writeLog('Profile menu opened');
  });

  await allure.step('Logout successfully', async () => {

    await profilePage.clickLogout();

    // Verify logout
    await expect(homePage.loginButton).toBeVisible();

    // Check unexpected network error
    if (await profilePage.isNetworkErrorDisplayed()) {

        const errorText = await profilePage.getNetworkErrorText();

        await takeScreenshot(page, '08-network-error.png');

        writeLog(`Application Bug: ${errorText}`);

        console.log("Application Bug:", errorText);
    } else {

        await takeScreenshot(page, '08-after-logout.png');

        writeLog("Logout successful");

    }

});
}); 


// TC01 → Open Home Page
//         ↓
// TC02 → Open Login Page
//         ↓
// TC03 → Enter Mobile Number
//         ↓
// TC04 → Open OTP Page
//         ↓
// TC05 → Enter OTP
//         ↓
// TC06 → Verify Successful Login
//         ↓
// TC07 → Open Profile Menu
//         ↓
// TC08 → Logout
//         ↓
// TC09 → Verify Network Error (if displayed)