async function highlightElement(locator) {

    try {

        await locator.waitFor({
            state: "visible",
            timeout: 5000
        });

        await locator.evaluate((element) => {
            element.style.outline = "4px solid red";
            element.style.outlineOffset = "2px";
        });

    } catch (error) {

        console.log("Highlight skipped:", error.message);

    }

}

async function removeHighlight(locator) {

    try {

        await locator.evaluate((element) => {
            element.style.outline = "";
            element.style.outlineOffset = "";
        });

    } catch (error) {

        console.log("Remove highlight skipped:", error.message);

    }

}

module.exports = {
    highlightElement,
    removeHighlight
};