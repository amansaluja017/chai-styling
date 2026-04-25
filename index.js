import { spportedClasses } from "./style.js";

function convertToCssStyle(property, value) {
    if (!value) {
        const propertyChar = property.split("").filter(char => char === char.toUpperCase());
        if (!property.length) {
            return { [spportedClasses[property]]: property }
        } else {
            const index = property.indexOf(propertyChar);
            property.substring(0, index) + "-" + property.substring(index).toLowerCase();
            return { [spportedClasses[property]]: property }
        }
    };

    return isNaN(value)
        ? { [spportedClasses[property]]: value }
        : { [spportedClasses[property]]: `${value * 10}px` };
};

function validateSupportedClasses(style, oldStyle) {
    const property = style[0];
    const value = style[1];

    if (!oldStyle) return { newStyle: convertToCssStyle(property, value), oldStyle };

    if (spportedClasses[property]) {
        return { newStyle: convertToCssStyle(property, value) };
    }

    return { newStyle: null };
};

const all = document.querySelectorAll("*");

all.forEach(el => {
    const els = el.classList;

    els && Array.from(els)
        .filter(cls => cls.startsWith("chai-"))
        .map(chaiClass => chaiClass.split("-").slice(1))
        .forEach(style => {
            el.classList.remove(`chai-${style.join("-")}`);
            const { newStyle } = validateSupportedClasses(style, el.style);

            newStyle && Object.assign(el.style, newStyle);
        });
});