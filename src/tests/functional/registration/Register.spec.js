const { test, expect } = require('@playwright/test');

const { RegisterPage } = require('../../../pages/RegisterPage');
const { OtpPage } = require('../../../pages/OtpPage');
const { ProfilePage } = require('../../../pages/ProfilePage');
const { HomePage } = require('../../../pages/HomePage');

const registerData = require('../../../testdata/registerData');

const { takeScreenshot } = require('../../../utils/screenshotHelper');
const { writeLog } = require('../../../utils/logger');

test('User should register successfully', async ({ page }) => {

    const registerPage = new RegisterPage(page);
    const otpPage = new OtpPage(page);
    const profilePage = new ProfilePage(page);
    const homePage = new HomePage(page);

    // Open Register Page
    await registerPage.openRegisterPage();

    writeLog("Register page opened");
    await takeScreenshot(page, "01-register-page.png");

    // Fill Registration Form
    await registerPage.registerUser(registerData);

    writeLog("Registration details entered");
    await takeScreenshot(page, "02-registration-details.png");

    // OTP Page
    await otpPage.waitForOtpPage();

    await otpPage.enterOtp(registerData.otp);

    await otpPage.verifyOtpEntered(registerData.otp);

    await takeScreenshot(page, "03-otp-entered.png");

    // Verify OTP
    await otpPage.clickVerify();

    await expect(otpPage.popup).toBeVisible();

    writeLog("Registration successful");

    await takeScreenshot(page, "04-registration-success.png");

    // Logout
    await profilePage.clickProfileButton();

    await takeScreenshot(page, "05-profile.png");

    await profilePage.clickLogout();

    await expect(homePage.loginButton).toBeVisible();

    writeLog("Logout successful");

    await takeScreenshot(page, "06-logout.png");
}); 

// TC01 → Open Register Page
//         ↓
// TC02 → Fill Registration Form
//         ↓
// TC03 → Enter OTP
//         ↓
// TC04 → Verify Registration Success
//         ↓
// TC05 → Open Profile Menu
//         ↓
// TC06 → Logout Successfully