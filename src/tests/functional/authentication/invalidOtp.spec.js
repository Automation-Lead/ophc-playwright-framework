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



// | **TC No** | **Test Case Name**                    | **Validation**                                                                           |
// | --------- | ------------------------------------- | ---------------------------------------------------------------------------------------- |
// | **TC01**  | Verify Home Page Opens Successfully   | Open the Home page and verify it loads successfully.                                     |
// | **TC02**  | Verify Login Page Opens               | Click the **Login** button and verify the Login page is displayed.                       |
// | **TC03**  | Verify Login with Valid Mobile Number | Enter a valid mobile number and proceed to the OTP page.                                 |
// | **TC04**  | Verify Invalid OTP Entry              | Enter an invalid OTP (e.g., `111111`) and verify the OTP is entered correctly.           |
// | **TC05**  | Verify Invalid OTP Error Message      | Click **Verify** and verify that the appropriate invalid OTP error message is displayed. |
 

// TC01 - Verify Home Page Opens Successfully
//         ↓
// TC02 - Verify Login Page Opens
//         ↓
// TC03 - Verify Login with Valid Mobile Number
//         ↓
// TC04 - Verify Invalid OTP Entry
//         ↓
// TC05 - Verify Invalid OTP Error Message