# Test Coverage Analysis

## Current State

**Coverage: 0%**

The repository contains a single source file:

- `Desktop/tanniyabai/index.html` — a minimal HTML5 page displaying a heading

There are no tests, no test framework, no CI configuration, and no dependency management files. Every aspect of the codebase is currently untested.

---

## Proposed Areas for Improvement

### 1. HTML Structure Validity

**Priority: High**

The HTML file has no automated validation. A malformed tag, missing required attribute, or broken nesting would go undetected.

What to test:
- Document parses as valid HTML5
- Required meta tags are present (`charset`, `viewport`)
- `<title>` element is non-empty
- `<body>` contains at least one visible element

Recommended tool: [`html-validate`](https://html-validate.org/) or W3C Validator via CLI.

```bash
# Example setup
npm install --save-dev html-validate
npx html-validate Desktop/tanniyabai/index.html
```

---

### 2. Accessibility (a11y)

**Priority: High**

Even a simple page should meet basic WCAG 2.1 AA criteria. Currently nothing verifies:
- Page language is declared (`lang` attribute on `<html>`) ✓ present, but untested
- Heading hierarchy is logical (no skipped levels)
- Colour contrast of text vs background (relies on browser defaults — may fail if CSS is added later)
- No missing `alt` attributes when images are added in future

Recommended tool: [`axe-core`](https://github.com/dequelabs/axe-core) with Playwright or jest-axe.

```js
// Example with jest-axe
const { axe, toHaveNoViolations } = require('jest-axe');
expect.extend(toHaveNoViolations);

test('index.html has no accessibility violations', async () => {
  const html = fs.readFileSync('Desktop/tanniyabai/index.html', 'utf8');
  const results = await axe(html);
  expect(results).toHaveNoViolations();
});
```

---

### 3. Content / Copy Correctness

**Priority: Medium**

The page displays a specific heading (`git ver2`). If the content is versioned intentionally, a snapshot test ensures it does not drift unexpectedly.

What to test:
- `<h1>` text matches the expected string
- Page `<title>` is meaningful (currently `"Document"` — a placeholder)

```js
test('h1 contains correct version label', () => {
  const dom = new JSDOM(html);
  expect(dom.window.document.querySelector('h1').textContent).toBe('git ver2');
});
```

---

### 4. Meta / SEO Tags

**Priority: Medium**

The `<title>` is currently set to the browser default placeholder `"Document"`, which would hurt SEO and usability.

What to test:
- `<title>` is not empty and not a placeholder
- `<meta name="description">` exists (currently absent)
- `charset` and `viewport` meta tags are present

---

### 5. Visual Regression

**Priority: Low (for now)**

As the UI grows, visual regression tests catch unintended layout changes.

Recommended tool: [Playwright](https://playwright.dev/) with screenshot comparison.

```js
test('page renders correctly', async ({ page }) => {
  await page.goto('file://.../index.html');
  await expect(page).toHaveScreenshot('index.png');
});
```

---

### 6. CI/CD Integration

**Priority: High (process)**

Without a CI pipeline, none of the above tests would run automatically. Adding a GitHub Actions workflow ensures tests run on every push and pull request.

```yaml
# .github/workflows/test.yml
name: Test
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20 }
      - run: npm ci
      - run: npm test
```

---

## Recommended Immediate Next Steps

| Step | Action | Tool |
|------|--------|------|
| 1 | Add `package.json` and testing dependencies | npm |
| 2 | Write HTML structure + content tests | Jest + jsdom |
| 3 | Add accessibility tests | jest-axe |
| 4 | Fix `<title>` placeholder | — |
| 5 | Add GitHub Actions CI workflow | GitHub Actions |

Starting with steps 1–3 would take the coverage from 0% to covering the core behaviour of every element currently in the file.
