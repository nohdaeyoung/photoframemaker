/**
 * Pure utility functions shared between app.js and tests.
 * These are extracted for testability — logic must stay in sync with app.js.
 */

/**
 * Escape HTML special characters to prevent XSS in DOM injection.
 * @param {*} str
 * @returns {string}
 */
export function escapeHtml(str) {
    if (typeof str !== 'string') return str;
    return str.replace(/&/g, '&amp;')
              .replace(/</g, '&lt;')
              .replace(/>/g, '&gt;')
              .replace(/"/g, '&quot;');
}

/**
 * Generate a unique ZIP filename by appending (N) suffix on collision.
 * Mutates the nameCount map.
 * @param {string} baseName - filename without extension
 * @param {Object} nameCount - mutable map of { zipName: count }
 * @returns {string} unique filename
 */
export function makeUniqueZipName(baseName, nameCount) {
    const candidate = `${baseName}_pfm.png`;
    if (nameCount[candidate]) {
        nameCount[candidate]++;
        return `${baseName}_pfm(${nameCount[candidate]}).png`;
    }
    nameCount[candidate] = 1;
    return candidate;
}

/**
 * Clamp the number of files to add given existing count and max limit.
 * Returns { filesToAdd, overflow } where overflow > 0 means some were dropped.
 * @param {number} existing - current image count
 * @param {number} incoming - number of new files
 * @param {number} max - maximum allowed (default 10)
 * @returns {{ available: number, filesToAdd: number, overflow: number }}
 */
export function clampImageCount(existing, incoming, max = 10) {
    const available = Math.max(0, max - existing);
    const filesToAdd = Math.min(incoming, available);
    const overflow = incoming - filesToAdd;
    return { available, filesToAdd, overflow };
}
