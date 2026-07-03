const { test, expect } = require('@playwright/test');

const { HomePage } = require('../../../pages/HomePage');
const { ConsultancyTypePage } = require('../../../pages/ConsultancyTypePage');

const { baseUrl } = require('../../../../config/env');

const { takeScreenshot } = require('../../../utils/screenshotHelper');
const { writeLog } = require('../../../utils/logger');

test.describe('Book Appointment Flow', () => {

    test.setTimeout(120000);

    test('Book Appointment Navigation Flow', async ({ page }) => {

        const homePage = new HomePage(page);
        const consultancyPage = new ConsultancyTypePage(page);

        // =====================================
        // Open Home Page
        // =====================================

        await homePage.open(baseUrl);

        await page.waitForLoadState('domcontentloaded');

        await expect(page).toHaveURL(/Homepage/);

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

        await page.waitForLoadState('domcontentloaded');

        await expect(page).toHaveURL(/consultancy-type/);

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

        await page.waitForLoadState('domcontentloaded');

        await expect(page).toHaveURL(/find-doctor/);

        writeLog("Find Doctor page opened");

        await takeScreenshot(page, "06-find-doctor-page.png");

        // =====================================
        // Back to Consultancy Page
        // =====================================

        await page.goBack({ waitUntil: "domcontentloaded" });

        await expect(page).toHaveURL(/consultancy-type/);

        writeLog("Returned to Consultancy Type page");

        await takeScreenshot(page, "07-back-consultancy-page.png");

        // =====================================
        // Click Blue Card
        // =====================================

        await consultancyPage.clickBlueCard();

        await page.waitForLoadState('domcontentloaded');

        await expect(page).toHaveURL(/login/);

        writeLog("Login page opened");

        await takeScreenshot(page, "08-login-page.png");

        // =====================================
        // Back to Consultancy Page
        // =====================================

        await page.goBack({ waitUntil: "domcontentloaded" });

        await expect(page).toHaveURL(/consultancy-type/);

        writeLog("Returned to Consultancy Type page");

        await takeScreenshot(page, "09-back-consultancy-page.png");

        // =====================================
        // Back to Home Page
        // =====================================

        await page.goBack({ waitUntil: "domcontentloaded" });

        await expect(page).toHaveURL(/Homepage/);

        writeLog("Returned to Home page");

        await takeScreenshot(page, "10-home-page.png");

        writeLog("Book Appointment Flow completed successfully");

    });

});  

// TC01 → Open Home Page
//         ↓
// TC02 → Verify Book Appointment Button
//         ↓
// TC03 → Navigate to Consultancy Type Page
//         ↓
// TC04 → Verify Green Consultation Card
//         ↓
// TC05 → Verify Blue Consultation Card
//         ↓
// TC06 → Navigate to Find Doctor Page
//         ↓
// TC07 → Back to Consultancy Type Page
//         ↓
// TC08 → Navigate to Login Page
//         ↓
// TC09 → Back to Consultancy Type Page
//         ↓
// TC10 → Back to Home Page