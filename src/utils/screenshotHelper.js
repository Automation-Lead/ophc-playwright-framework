const path = require('path');
const { allure } = require('allure-playwright');

async function takeScreenshot(page, fileName) {

    if (page.isClosed()) {
        console.log(`Page already closed. Skipping screenshot: ${fileName}`);
        return;
    }

    await page.waitForTimeout(500);

    const filePath = path.join('screenshots', fileName);

    const imageBuffer = await page.screenshot({
        path: filePath,
        fullPage: true
    });

    await allure.attachment(fileName, imageBuffer, 'image/png');
}

module.exports = { takeScreenshot };