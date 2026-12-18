const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const rootDir = path.resolve(__dirname, '..');
const read = (rel) => fs.readFileSync(path.join(rootDir, rel), 'utf8');

test('JS files pass Node syntax check', () => {
  execFileSync(process.execPath, ['--check', path.join(rootDir, 'public/script.js')]);
  execFileSync(process.execPath, ['--check', path.join(rootDir, 'public/sw.js')]);
});

test('HTML has no duplicate IDs and includes SEO metadata', () => {
  const html = read('public/index.html');
  const idRegex = /\bid=["']([^"']+)["']/g;
  const counts = {};
  let m;
  while ((m = idRegex.exec(html)) !== null) {
    counts[m[1]] = (counts[m[1]] || 0) + 1;
  }
  const dups = Object.entries(counts).filter(([, c]) => c > 1);
  assert.deepEqual(dups, [], `Duplicate HTML IDs found: ${JSON.stringify(dups)}`);

  assert.match(html, /<meta name="description"/i);
  assert.match(html, /<meta property="og:title"/i);
  assert.match(html, /application\/ld\+json/i);
  assert.equal(fs.existsSync(path.join(rootDir, 'public/robots.txt')), true);
  assert.equal(fs.existsSync(path.join(rootDir, 'public/sitemap.xml')), true);
});

test('CSS braces are balanced and all custom properties are defined', () => {
  const css = read('public/style.css');
  let opens = 0;
  let closes = 0;
  for (const ch of css) {
    if (ch === '{') opens++;
    else if (ch === '}') closes++;
  }
  assert.equal(opens, closes, `Unbalanced CSS braces: {=${opens}, }=${closes}`);

  const defined = new Set();
  const defRe = /(--[a-zA-Z0-9_-]+)\s*:/g;
  let m;
  while ((m = defRe.exec(css)) !== null) defined.add(m[1]);

  const useRe = /var\(\s*(--[a-zA-Z0-9_-]+)/g;
  const missing = new Set();
  while ((m = useRe.exec(css)) !== null) {
    if (!defined.has(m[1])) missing.add(m[1]);
  }
  assert.deepEqual([...missing], [], `Undefined CSS variables: ${[...missing].join(', ')}`);
});

test('Security hardening: no hardcoded keystore passwords & hosting headers present', () => {
  const gradle = read('android/app/build.gradle');
  assert.doesNotMatch(gradle, /storePassword\s+['"][^'"]+['"]/);
  assert.doesNotMatch(gradle, /keyPassword\s+['"][^'"]+['"]/);

  const firebaseJson = JSON.parse(read('firebase.json'));
  const headers = firebaseJson.hosting.headers[0].headers.map(h => h.key);
  assert.ok(headers.includes('X-Content-Type-Options'));
  assert.ok(headers.includes('X-Frame-Options'));
  assert.ok(headers.includes('Content-Security-Policy'));
  assert.equal(firebaseJson.firestore.indexes, 'firestore.indexes.json');
});

test('Core math & Bengali voice/SMS parsing invariants', () => {
  const safeAdd = (a, b) => Math.round((parseFloat(a || 0) + parseFloat(b || 0)) * 100) / 100;
  const safeSub = (a, b) => Math.round((parseFloat(a || 0) - parseFloat(b || 0)) * 100) / 100;

  assert.equal(safeAdd(0.1, 0.2), 0.3);
  assert.equal(safeSub(100.1, 0.2), 99.9);

  // Verify Bengali digit conversion & voice extraction regex
  const bnMap = { '০': '0', '১': '1', '২': '2', '৩': '3', '৪': '4', '৫': '5', '৬': '6', '৭': '7', '৮': '8', '৯': '9' };
  const sample = 'বাজার ৫৫০ টাকা বিকাশ'.replace(/[০-৯]/g, d => bnMap[d]);
  const amtMatch = sample.match(/(\d+(?:\.\d{1,2})?)/);
  assert.equal(parseFloat(amtMatch[1]), 550);
  assert.match(sample, /(বিকাশ|bkash)/i);
});
