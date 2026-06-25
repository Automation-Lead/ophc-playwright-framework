const path = require('path');
const { allure } = require('allure-playwright');

async function takeScreenshot(page, fileName) {
  await page.waitForTimeout(500);

  const filePath = path.join('screenshots', fileName);

  await page.screenshot({
    path: filePath,
    fullPage: true
  });

  const imageBuffer = await page.screenshot({
    fullPage: true
  });

  await allure.attachment(fileName, imageBuffer, 'image/png');
}

module.exports = { takeScreenshot };