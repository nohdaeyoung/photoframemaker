import { describe, it, expect } from 'vitest';
import { escapeHtml, makeUniqueZipName, clampImageCount } from '../src/utils.js';

// --- escapeHtml ---

describe('escapeHtml', () => {
    it('escapes &, <, >, "', () => {
        expect(escapeHtml('<b class="x">a & b</b>')).toBe('&lt;b class=&quot;x&quot;&gt;a &amp; b&lt;/b&gt;');
    });

    it('returns non-strings as-is', () => {
        expect(escapeHtml(42)).toBe(42);
        expect(escapeHtml(null)).toBe(null);
        expect(escapeHtml(undefined)).toBe(undefined);
    });

    it('returns empty string unchanged', () => {
        expect(escapeHtml('')).toBe('');
    });
});

// --- makeUniqueZipName ---

describe('makeUniqueZipName', () => {
    it('returns baseName_pfm.png on first use', () => {
        const nameCount = {};
        expect(makeUniqueZipName('photo1', nameCount)).toBe('photo1_pfm.png');
        expect(nameCount['photo1_pfm.png']).toBe(1);
    });

    it('appends (2) on second use of same name', () => {
        const nameCount = {};
        makeUniqueZipName('photo1', nameCount);
        expect(makeUniqueZipName('photo1', nameCount)).toBe('photo1_pfm(2).png');
    });

    it('appends (3) on third use of same name', () => {
        const nameCount = {};
        makeUniqueZipName('photo1', nameCount);
        makeUniqueZipName('photo1', nameCount);
        expect(makeUniqueZipName('photo1', nameCount)).toBe('photo1_pfm(3).png');
    });

    it('different base names do not collide', () => {
        const nameCount = {};
        expect(makeUniqueZipName('a', nameCount)).toBe('a_pfm.png');
        expect(makeUniqueZipName('b', nameCount)).toBe('b_pfm.png');
    });
});

// --- clampImageCount ---

describe('clampImageCount', () => {
    it('allows all files when under limit', () => {
        const result = clampImageCount(3, 4);
        expect(result.filesToAdd).toBe(4);
        expect(result.overflow).toBe(0);
    });

    it('clamps to available slots at limit boundary', () => {
        const result = clampImageCount(8, 5);
        expect(result.filesToAdd).toBe(2);
        expect(result.overflow).toBe(3);
    });

    it('returns 0 filesToAdd when already at max', () => {
        const result = clampImageCount(10, 3);
        expect(result.filesToAdd).toBe(0);
        expect(result.overflow).toBe(3);
        expect(result.available).toBe(0);
    });

    it('respects custom max', () => {
        const result = clampImageCount(0, 5, 3);
        expect(result.filesToAdd).toBe(3);
        expect(result.overflow).toBe(2);
    });
});
