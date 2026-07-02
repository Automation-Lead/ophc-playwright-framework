async function highlightElement(locator) {
    await locator.evaluate((element) => {
        element.style.outline = "4px solid red";
        element.style.outlineOffset = "2px";
    });
}

async function removeHighlight(locator) {
    await locator.evaluate((element) => {
        element.style.outline = "";
        element.style.outlineOffset = "";
    });
}

module.exports = {
    highlightElement,
    removeHighlight
};