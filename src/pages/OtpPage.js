const { expect } = require('@playwright/test');

class OtpPage {
  constructor(page) {
    this.page = page;

    // This assumes exactly six visible OTP boxes on this page.
    this.otpBoxes = page.locator('input:visible');

    this.verifyButton = page.locator("//button[@type='submit']");
    this.popup = page.locator("//div[@class='cdk-overlay-container']");
  
  this.invalidOtpMessage = page.locator("text=Invalid OTP code. Please check and try again.");
  
  }

  async waitForOtpPage() {
    await expect(this.otpBoxes).toHaveCount(6);
  }

  async enterOtp(otp) {
    await this.waitForOtpPage();

    for (let i = 0; i < otp.length; i++) {
      const otpBox = this.otpBoxes.nth(i);

      await otpBox.click();
      await otpBox.fill(otp[i]);
      await this.page.waitForTimeout(250);
    }
  }

  async verifyOtpEntered(otp) {
    for (let i = 0; i < otp.length; i++) {
      await expect(this.otpBoxes.nth(i)).toHaveValue(otp[i]);
    }
  }

  async clickVerify() {
    await expect(this.verifyButton).toBeEnabled();
    await this.verifyButton.click();
  }

  async verifyOtp(otp) {
    await this.enterOtp(otp);
    await this.verifyOtpEntered(otp);
    await this.clickVerify();
  }


async verifyInvalidOtpMessage() {
    await expect(this.invalidOtpMessage).toBeVisible({
        timeout: 120000
    });
}




}

module.exports = { OtpPage };