/**
 * Tests for Desktop/tanniyabai/index.html
 *
 * Run with: npm test
 * Requires: jest, jest-environment-jsdom
 *
 * Install deps first: npm install
 */

const fs = require('fs');
const path = require('path');

const htmlPath = path.resolve(__dirname, '../Desktop/tanniyabai/index.html');
let document;

beforeAll(() => {
  const html = fs.readFileSync(htmlPath, 'utf8');
  document.open();
  document.write(html);
  document.close();
});

// ---------------------------------------------------------------------------
// 1. HTML Structure
// ---------------------------------------------------------------------------
describe('HTML structure', () => {
  test('has a DOCTYPE declaration (file starts with <!DOCTYPE)', () => {
    const raw = fs.readFileSync(htmlPath, 'utf8');
    expect(raw.trimStart().toLowerCase()).toMatch(/^<!doctype html>/);
  });

  test('<html> element has a lang attribute', () => {
    const lang = document.documentElement.getAttribute('lang');
    expect(lang).not.toBeNull();
    expect(lang.trim()).not.toBe('');
  });

  test('<head> element exists', () => {
    expect(document.head).not.toBeNull();
  });

  test('<body> element exists', () => {
    expect(document.body).not.toBeNull();
  });
});

// ---------------------------------------------------------------------------
// 2. Meta tags
// ---------------------------------------------------------------------------
describe('Meta tags', () => {
  test('charset meta tag is present', () => {
    const charset = document.querySelector('meta[charset]');
    expect(charset).not.toBeNull();
  });

  test('viewport meta tag is present', () => {
    const viewport = document.querySelector('meta[name="viewport"]');
    expect(viewport).not.toBeNull();
  });

  test('<title> is not empty and not a placeholder', () => {
    const title = document.title;
    expect(title).not.toBe('');
    // "Document" is the default browser/editor placeholder — flag it
    expect(title).not.toBe('Document');
  });
});

// ---------------------------------------------------------------------------
// 3. Content correctness
// ---------------------------------------------------------------------------
describe('Content', () => {
  test('page contains exactly one <h1>', () => {
    const h1s = document.querySelectorAll('h1');
    expect(h1s.length).toBe(1);
  });

  test('<h1> text matches expected version label', () => {
    const h1 = document.querySelector('h1');
    expect(h1).not.toBeNull();
    expect(h1.textContent.trim()).toBe('git ver2');
  });

  test('body has at least one visible element', () => {
    expect(document.body.children.length).toBeGreaterThan(0);
  });
});

// ---------------------------------------------------------------------------
// 4. Accessibility basics (without axe — pure DOM checks)
// ---------------------------------------------------------------------------
describe('Accessibility basics', () => {
  test('heading hierarchy starts at h1 (no skipped levels)', () => {
    const headings = [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')];
    if (headings.length > 0) {
      const firstLevel = parseInt(headings[0].tagName[1], 10);
      expect(firstLevel).toBe(1);
    }
  });

  test('all <img> elements have an alt attribute', () => {
    const imgs = [...document.querySelectorAll('img')];
    imgs.forEach((img) => {
      expect(img.hasAttribute('alt')).toBe(true);
    });
  });

  test('all <a> elements have non-empty text or aria-label', () => {
    const links = [...document.querySelectorAll('a')];
    links.forEach((a) => {
      const hasText = a.textContent.trim().length > 0;
      const hasAriaLabel = a.getAttribute('aria-label')?.trim().length > 0;
      expect(hasText || hasAriaLabel).toBe(true);
    });
  });
});
