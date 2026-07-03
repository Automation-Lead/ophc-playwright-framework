const fs = require("fs");
const path = require("path");
const { allure } = require("allure-playwright");

async function takeScreenshot(page, fileName) {

    try {

        if (page.isClosed()) {
            console.log("Page already closed");
            return;
        }

        const folder = "screenshots";

        if (!fs.existsSync(folder)) {
            fs.mkdirSync(folder, { recursive: true });
        }

        const filePath = path.join(folder, fileName);

        const imageBuffer = await page.screenshot({
            path: filePath,
            fullPage: false,
            timeout: 10000
        });

        await allure.attachment(fileName, imageBuffer, "image/png");

    } catch (e) {

        console.log("Screenshot skipped:", e.message);

    }

}

module.exports = { takeScreenshot };