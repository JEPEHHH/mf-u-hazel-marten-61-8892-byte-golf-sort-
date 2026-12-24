// Byte Golf Helper: Validation and sorting utilities
// Validates that a TSV row has the expected number of columns

/**
 * Validates a TSV row has at least 2 columns
 * @param {string[]} row - The TSV row split by tabs
 * @returns {boolean} - True if valid
 */
function isValidRow(row) {
  return row.length >= 2;
}

/**
 * Parses the second column as a number, returns 0 if invalid
 * @param {string} value - The raw value from column 2
 * @returns {number} - The parsed number
 */
function parseNumeric(value) {
  const n = Number(value);
  return isNaN(n) ? 0 : n;
}

/**
 * Compares two TSV rows by their second column (numeric-aware)
 * @param {string[]} a - First row
 * @param {string[]} b - Second row
 * @returns {number} - Negative if a < b, positive if a > b, 0 if equal
 */
function compareRows(a, b) {
  const na = parseNumeric(a[1]);
  const nb = parseNumeric(b[1]);
  if (na !== nb) return na - nb;
  return (a[1] || '').localeCompare(b[1] || '');
}

module.exports = { isValidRow, parseNumeric, compareRows };
