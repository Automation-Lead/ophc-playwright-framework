const { test, expect } = require('@playwright/test');

const { HomePage } = require('../../../pages/HomePage');
const { ConsultancyTypePage } = require('../../../pages/ConsultancyTypePage');

const { baseUrl } = require('../../../../config/env');

const { takeScreenshot } = require('../../../utils/screenshotHelper');
const { writeLog } = require('../../../utils/logger');

test('Book Appointment Navigation Flow', async ({ page }) => {

    const homePage = new HomePage(page);
    const consultancyPage = new ConsultancyTypePage(page);

    // =====================================
    // Open Home Page
    // =====================================

    await homePage.open(baseUrl);

    await expect(page).toHaveURL("https://stg-patient.ophc.in/landing/Homepage");

    writeLog("Home page opened");

    await takeScreenshot(page, "01-home-page.png");

    // =====================================
    // Verify Book Appointment Button
    // =====================================

    await expect(homePage.bookAppointmentButton).toBeVisible();

    writeLog("Book Appointment button verified");

    await takeScreenshot(page, "02-book-appointment-button.png");

    // =====================================
    // Click Book Appointment
    // =====================================

    await homePage.clickBookAppointment();

    await expect(page).toHaveURL("https://stg-patient.ophc.in/auth/consultancy-type");

    writeLog("Consultancy Type page opened");

    await takeScreenshot(page, "03-consultancy-page.png");

    // =====================================
    // Verify Green Card
    // =====================================

    await expect(consultancyPage.greenCard).toBeVisible();

    writeLog("Green consultation card verified");

    await takeScreenshot(page, "04-green-card.png");

    // =====================================
    // Verify Blue Card
    // =====================================

    await expect(consultancyPage.blueCard).toBeVisible();

    writeLog("Blue consultation card verified");

    await takeScreenshot(page, "05-blue-card.png");

    // =====================================
    // Click Green Card
    // =====================================

    await consultancyPage.clickGreenCard();

    await expect(page).toHaveURL("https://stg-patient.ophc.in/landing/find-doctor/home");

    writeLog("Find Doctor page opened");

    await takeScreenshot(page, "06-find-doctor-page.png");

    // =====================================
    // Browser Back
    // =====================================

    await page.goBack();

    await expect(page).toHaveURL("https://stg-patient.ophc.in/auth/consultancy-type");

    writeLog("Returned to Consultancy Type page");

    await takeScreenshot(page, "07-back-consultancy-page.png");

    // =====================================
    // Click Blue Card
    // =====================================

    await consultancyPage.clickBlueCard();

    await expect(page).toHaveURL("https://stg-patient.ophc.in/auth/login");

    writeLog("Login page opened");

    await takeScreenshot(page, "08-login-page.png");

    // =====================================
    // Browser Back
    // =====================================

    await page.goBack();

    await expect(page).toHaveURL("https://stg-patient.ophc.in/auth/consultancy-type");

    writeLog("Returned to Consultancy Type page");

    await takeScreenshot(page, "09-back-consultancy-page.png");

    // =====================================
    // Browser Back to Home
    // =====================================

    await page.goBack();

    await expect(page).toHaveURL("https://stg-patient.ophc.in/landing/Homepage");

    writeLog("Returned to Home page");

    await takeScreenshot(page, "10-home-page.png");

    writeLog("Book Appointment Flow completed successfully");

});