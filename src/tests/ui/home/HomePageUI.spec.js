const { test, expect } = require('@playwright/test');

const { HomePage } = require('../../../pages/HomePage');

const { baseUrl } = require('../../../../config/env');

const { takeScreenshot } = require('../../../utils/screenshotHelper');
const { writeLog } = require('../../../utils/logger');

const {
    highlightElement,
    removeHighlight
} = require('../../../utils/highlightHelper');

test('Home Page UI Validation', async ({ page }) => {

    const homePage = new HomePage(page);

    // ======================================
    // Open Home Page
    // ======================================

    await homePage.open(baseUrl);

    await expect(page).toHaveURL("https://stg-patient.ophc.in/landing/Homepage");

    writeLog("Home page opened successfully");

    await takeScreenshot(page, "01-home-page.png");

    // ======================================
    // Verify Logo
    // ======================================

    await expect(homePage.logo).toBeVisible();

    await highlightElement(homePage.logo);

    writeLog("One Power Logo verified");

    await takeScreenshot(page, "02-logo.png");

    await removeHighlight(homePage.logo);

    // ======================================
    // Verify About Menu
    // ======================================

    await expect(homePage.aboutMenu).toBeVisible();

    await expect(homePage.aboutMenu).toHaveText("About");

    await highlightElement(homePage.aboutMenu);

    writeLog("About menu verified");

    await takeScreenshot(page, "03-about-menu.png");

    await removeHighlight(homePage.aboutMenu);

    // ======================================
    // Verify Find Doctors Menu
    // ======================================

    await expect(homePage.findDoctorsMenu).toBeVisible();

    await expect(homePage.findDoctorsMenu).toHaveText("Find Doctors");

    await highlightElement(homePage.findDoctorsMenu);

    writeLog("Find Doctors menu verified");

    await takeScreenshot(page, "04-find-doctors.png");

    await removeHighlight(homePage.findDoctorsMenu);

    // ======================================
    // Verify Services Menu
    // ======================================

    await expect(homePage.servicesMenu).toBeVisible();

    await expect(homePage.servicesMenu).toHaveText("Services");

    await highlightElement(homePage.servicesMenu);

    writeLog("Services menu verified");

    await takeScreenshot(page, "05-services.png");

    await removeHighlight(homePage.servicesMenu);

    // ======================================
    // Verify Health Hub Menu
    // ======================================

    await expect(homePage.healthHubMenu).toBeVisible();

    await expect(homePage.healthHubMenu).toHaveText("Health Hub");

    await highlightElement(homePage.healthHubMenu);

    writeLog("Health Hub menu verified");

    await takeScreenshot(page, "06-health-hub.png");

    await removeHighlight(homePage.healthHubMenu);

    // ======================================
    // Verify Reports Menu
    // ======================================

    await expect(homePage.reportsMenu).toBeVisible();

    await expect(homePage.reportsMenu).toHaveText("Reports");

    await highlightElement(homePage.reportsMenu);

    writeLog("Reports menu verified");

    await takeScreenshot(page, "07-reports.png");

    await removeHighlight(homePage.reportsMenu);

    // ======================================
    // Verify Hero Heading
    // ======================================

    await expect(homePage.heroHeading).toBeVisible();

    await expect(homePage.heroHeading)
        .toHaveText("Your Health, Our Priority");

    await highlightElement(homePage.heroHeading);

    writeLog("Hero heading verified");

    await takeScreenshot(page, "08-hero-heading.png");

    await removeHighlight(homePage.heroHeading);

    // ======================================
    // Verify Hero Subtitle
    // ======================================

    await expect(homePage.heroSubtitle).toBeVisible();

    await expect(homePage.heroSubtitle)
        .toContainText("Consult experienced and verified doctors anytime");

    await highlightElement(homePage.heroSubtitle);

    writeLog("Hero subtitle verified");

    await takeScreenshot(page, "09-hero-subtitle.png");

    await removeHighlight(homePage.heroSubtitle);

    writeLog("Home Page UI Validation Completed Successfully");

});