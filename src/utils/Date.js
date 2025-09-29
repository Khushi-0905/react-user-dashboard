/**
 * Formats a date object into a specified string format.
 * @param {*} date - The date to format.
 * @param {*} format - The format string (e.g., "dd-mm-yyyy").
 * @returns The formatted date string.
 * @example
 * formatDate(new Date(), "dd-mm-yyyy"); // returns "01-01-2023"
 */

export function formatDate(date, format) {
    const d = date instanceof Date ? date : new Date(date);
    if (isNaN(d.getTime())) return 'Invalid Date'; // ✅ FIXED

    const day = String(d.getDate()).padStart(2, '0');
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const year = d.getFullYear();
    const yearShort = String(year).slice(-2);

    switch (format) {
        case 'dd-mm-yyyy':
            return `${day}-${month}-${year}`;
        case 'dd-mm-yy':
            return `${day}-${month}-${yearShort}`;
        case 'mm-dd-yyyy':
            return `${month}-${day}-${year}`;
        case 'yyyy-mm-dd':
            return `${year}-${month}-${day}`;
        default:
            return `${day}-${month}-${year}`;
    }
}

export function isValidPastDate(date) {
    const today = new Date();
    const inputDate = new Date(date);
    return inputDate < today;
}
