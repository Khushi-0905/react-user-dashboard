/**
 * @description Utility functions for manipulating letter case.
 * These functions include converting strings to lower case, upper case, and title case.
 * @example
 * const text = "Hello World";
 * console.log(toLowerCase(text)); // Output: "hello world"
 * console.log(toUpperCase(text)); // Output: "HELLO WORLD"
 * console.log(toTitleCase(text)); // Output: "Hello World"
 */

export const toLowerCase = (str) => {
    return str.toLowerCase();
};

export const toUpperCase = (str) => {
    return str.toUpperCase();
}

export const toTitleCase = (str) => {
    if (typeof str !== 'string') {
        return '';
    }
    return str
        .toLowerCase()
        .split(' ')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
};