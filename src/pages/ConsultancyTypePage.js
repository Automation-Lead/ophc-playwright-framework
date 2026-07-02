const { expect } = require('@playwright/test');

class ConsultancyTypePage {

    constructor(page) {

        this.page = page;

        this.greenCard =
        page.locator("//div[@class='consult-card green']");

        this.blueCard =
        page.locator("//div[@class='consult-card blue']");
    }

    async verifyPage() {

        await expect(this.greenCard).toBeVisible();

        await expect(this.blueCard).toBeVisible();

    }

    async clickGreenCard() {

        await this.greenCard.click();

    }

    async clickBlueCard() {

        await this.blueCard.click();

    }

}

module.exports = { ConsultancyTypePage };