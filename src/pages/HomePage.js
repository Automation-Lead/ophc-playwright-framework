class HomePage {
  constructor(page) {
    this.page = page;

    this.loginButton = page.locator("//button[normalize-space()='Login']");

this.logo =
page.locator("//div[@class='logo-box']//img[@alt='One Power']");

this.aboutMenu =
page.locator("//ul[@class='nav-links']//a[contains(text(),'About')]");

this.findDoctorsMenu =
page.locator("//ul[@class='nav-links']//a[contains(text(),'Find Doctors')]");

this.servicesMenu =
page.locator("//ul[@class='nav-links']//a[contains(text(),'Services')]");

this.healthHubMenu =
page.locator("//ul[@class='nav-links']//a[contains(text(),'Health Hub')]");

this.reportsMenu =
page.locator("//ul[@class='nav-links']//a[normalize-space()='Reports']");

this.heroHeading =
page.locator("//h1[normalize-space()='Your Health, Our Priority']");

this.heroSubtitle =
page.locator("//p[@class='hero-subtitle']");
this.bookAppointmentButton =
page.locator("//button[normalize-space()='Book Appointment']");


  }

  async open(url) {
    await this.page.goto(url, { waitUntil: 'domcontentloaded' });

    // Wait until real home-page content is visible
    await this.loginButton.waitFor({
      state: 'visible',
      timeout: 15000
    });

    // Small wait only for UI animation/rendering
    await this.page.waitForTimeout(500);
  }

  async clickLogin() {
    await this.loginButton.waitFor({ state: 'visible' });
    await this.loginButton.click();
  }

  async clickBookAppointment() {
    await this.bookAppointmentButton.click();
}

}

module.exports = { HomePage };