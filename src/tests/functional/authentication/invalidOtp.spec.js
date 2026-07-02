const { test, expect } = require('@playwright/test');

const { HomePage } = require('../../../pages/HomePage');
const { LoginPage } = require('../../../pages/LoginPage');
const { OtpPage } = require('../../../pages/OtpPage');

const { baseUrl } = require('../../../../config/env');
const { mobileNumber } = require('../../../testdata/loginData');

const { takeScreenshot } = require('../../../utils/screenshotHelper');
const { writeLog } = require('../../../utils/logger');

test('User should see error message for invalid OTP', async ({ page }) => {

    const homePage = new HomePage(page);
    const loginPage = new LoginPage(page);
    const otpPage = new OtpPage(page);

    const wrongOtp = "111111";

    await homePage.open(baseUrl);

    await homePage.clickLogin();

    await loginPage.loginWithMobile(mobileNumber);

    await otpPage.enterOtp(wrongOtp);

    await takeScreenshot(page, "invalid-otp-entered.png");

    await otpPage.clickVerify();

    await otpPage.verifyInvalidOtpMessage();

    await takeScreenshot(page, "invalid-otp-message.png");

    writeLog("Invalid OTP validation verified successfully");

});