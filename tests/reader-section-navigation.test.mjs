import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const scripts = readFileSync('reader-chapters.js', 'utf8');
const stylesheet = readFileSync('reader-chapters.css', 'utf8');
const generator = readFileSync('scripts/build-readers.mjs', 'utf8');
const manifest = readFileSync('scripts/build-reader-site.mjs', 'utf8');

test('focused reading is enabled for all eight generated research readers', () => {
  const files = ['master-notes', 'field-guide', 'history', 'sources',
    'other-side', 'translations', 'method-reference', 'glossary'];
  for (const name of files) {
    const markup = readFileSync(name + '.html', 'utf8');
    assert.match(markup, /<link rel="stylesheet" href="reader-chapters.css">/, name);
    assert.match(markup, /<script src="reader-chapters.js"><\/script>/, name);
    assert.match(markup, /id="sec-intro"/, name);
    assert.match(markup, /<select id="document-switcher"/, name);
    assert.doesNotMatch(markup, /<div class="docswitch">/, name);
    assert.ok((markup.match(/<section id="sec-/g) || []).length >= 3, name);
  }
  assert.match(generator, /function buildDocswitch/);
  assert.match(generator, /documentPicker\.addEventListener\('change'/);
  assert.match(manifest, /'reader-chapters\.js'/);
  assert.match(manifest, /'reader-chapters\.css'/);
});

test('reader navigation remains accessible, searchable and deep-linkable', () => {
  assert.doesNotThrow(() => new vm.Script(scripts));
  assert.match(scripts, /reader-section-select/);
  assert.match(scripts, /section\.tabIndex = 0/);
  assert.match(scripts, /section\.setAttribute\('role', 'region'\)/);
  assert.match(scripts, /section\.textContent\.length < 7500/);
  assert.match(scripts, /next\.id = 'read-' \+ node\.id/);
  assert.match(scripts, /const intro = main\.querySelector\(':scope > #sec-intro'\)/);
  assert.match(scripts, /about\.append\(intro\)/);
  assert.match(scripts, /summary\.textContent = 'About this document'/);
  assert.match(scripts, /let encounteredFirst = false/);
  assert.match(scripts, /if \(encounteredFirst\)/);
  assert.match(scripts, /encounteredFirst = true/);
  assert.doesNotMatch(scripts, /return 'Introduction'/);
  assert.match(scripts, /Choose a topic/);
  assert.match(scripts, /readerProgressKey = 'religion-reader-topic:' \+ location\.pathname/);
  assert.match(scripts, /sessionStorage\.setItem\(readerProgressKey, sections\[index\]\.id\)/);
  assert.match(scripts, /sessionStorage\.getItem\(readerProgressKey\)/);
  assert.match(scripts, /const previous = previousTopicIndex\(\)/);
  assert.match(scripts, /const explicitTarget = openHashTarget\(\{ scroll: false \}\)/);
  assert.match(scripts, /target\.closest\('\.reader-about'\)/);
  assert.match(scripts, /aria-live="polite"/);
  assert.match(scripts, /section\.hidden = hits\.length === 0 \|\| i !== index/);
  assert.match(scripts, /document\.getElementById\(hash\)/);
  assert.match(scripts, /addEventListener\('hashchange'/);
  assert.match(scripts, /addEventListener\('popstate'/);
  assert.match(scripts, /addEventListener\('input', event/);
  assert.match(scripts, /addEventListener\('click', event/);
  assert.match(scripts, /if \(!openHashTarget/);
  assert.match(stylesheet, /main > section\[hidden\]/);
  assert.match(stylesheet, /@media\(max-width:640px\)/);
  const browserSmoke = readFileSync('scripts/test-reader-navigation.sh','utf8');
  assert.match(browserSmoke, /READER_ROUNDTRIP_SMOKE=PASS/);
  assert.match(browserSmoke, /history\.back\(\)/);
  assert.match(browserSmoke, /data-reader-roundtrip="pass"/);
  assert.doesNotMatch(scripts, /fetch\(|innerHTML\s*=\s*location/);
});


function luminance(hex) {
  const channels = [1,3,5].map(i => parseInt(hex.slice(i,i+2), 16) / 255);
  const srgb = channels.map(x => x <= .04045 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4);
  return srgb[0] * .2126 + srgb[1] * .7152 + srgb[2] * .0722;
}
function contrast(a, b) {
  const [higher, lower] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (higher + .05) / (lower + .05);
}

test('laptop reading workspace keeps controls and a scrollable passage in one viewport', () => {
  assert.match(stylesheet, /@media\(min-width:900px\) and \(min-height:640px\)/);
  assert.match(stylesheet, /height:calc\(100dvh - var\(--rk-nav-h,56px\)\)/);
  assert.match(stylesheet, /flex-direction:column/);
  assert.match(stylesheet, /flex:1 1 0/);
  assert.match(stylesheet, /overflow-y:auto/);
  assert.match(stylesheet, /scrollbar-gutter:stable/);
  assert.match(stylesheet, /@media\(max-width:899px\), \(max-height:639px\)/);
  assert.match(scripts, /className = 'reader-about'/);
  assert.match(scripts, /min-width:900px/);
  assert.match(scripts, /scrollTop = 0/);
  assert.match(scripts, /Switch to light theme/);
  assert.match(scripts, /Switch to dark theme/);
});

test('reader dark theme is legible and light remains the saved-preference default', () => {
  const shared = readFileSync('site-shell.css', 'utf8');
  const dark = shared.match(/:root\[data-theme=dark\] \.rk-with-sitebar\{([\s\S]*?)\}/);
  const overrides = stylesheet.match(/:root\[data-theme=dark\] body\.rk-reader-page \{([\s\S]*?)\}/);
  assert.ok(overrides, 'Missing reader-specific surface tokens');
  assert.doesNotMatch(overrides[1], /--(?:ground|paper|ink|ink2|ink3|rule|accent|accent-soft):/);
  assert.ok(dark, 'Missing dark-mode reading palette');
  const colors = Object.fromEntries([...dark[1].matchAll(/--([\w-]+):\s*(#[0-9a-f]{6})/gi)]
    .map(([, key, color]) => [key, color]));
  for (const foreground of ['ink','ink2','ink3','accent']) {
    for (const background of ['ground','paper']) {
      const score = contrast(colors[foreground], colors[background]);
      assert.ok(score >= 4.5, foreground + ' against ' + background +
        ' should meet WCAG 4.5:1; got ' + score.toFixed(2));
    }
  }
  assert.ok(contrast(colors.rule, colors.paper) >= 3,
    'Dark theme control borders should remain visually distinguishable');
  for (const html of ['master-notes.html','field-guide.html']) {
    assert.match(readFileSync(html,'utf8'), /data-theme="light"/);
  }
});


test('reader UI selects exactly one TOC destination and exposes mobile sticky navigation', () => {
  assert.match(scripts, /const selectedAnchor = exact/);
  assert.match(scripts, /link\.classList\.toggle\('here', selected\)/);
  assert.match(scripts, /link\.setAttribute\('aria-current', 'location'\)/);
  assert.match(scripts, /link\.removeAttribute\('aria-current'\)/);
  assert.doesNotMatch(scripts, /link\.classList\.toggle\('here', !!target && sectionFromTarget\(target\) === index\)/);
  assert.match(scripts, /reader-section-heading/);
  assert.match(scripts, /← Previous/);
  assert.match(scripts, /Next →/);
  assert.match(stylesheet, /\.reader-paginated \.reader-section-nav\s*\{[^}]*position:sticky/s);
  assert.match(stylesheet, /\.reader-paginated \.reader-section-footer\s*\{[^}]*position:fixed/s);
  assert.match(stylesheet, /padding-bottom:calc\(6rem \+ env\(safe-area-inset-bottom\)\)/);
  assert.match(stylesheet, /grid-template-columns:auto minmax\(0,1fr\) auto/);
});


test('audit actions are progressively disclosed but reading focus stays immediate', () => {
  assert.match(scripts, /menu\.className = 'reader-audit-menu'/);
  assert.match(scripts, /menu\.append\(auditSummary, actions\)/);
  assert.match(scripts, /auditButtons\.forEach\(button => actions\.append\(button\)\)/);
  assert.match(scripts, /'Audit tools'/);
  assert.match(stylesheet, /\.reader-audit-menu > summary:focus-visible/);
  assert.match(stylesheet, /#tools #focusbtn/);
});


test('reading position is saved locally, restored only without an explicit deep link and sized against the actual docks', () => {
  assert.match(scripts, /positionKey = 'religion-reader-position-v1:' \+ location.pathname/);
  assert.match(scripts, /if \(restoringPosition \|\| query \|\| auditStatus/);
  assert.match(scripts, /localStorage\.setItem\(positionKey/);
  assert.match(scripts, /else restorePosition\(savedPosition\)/);
  assert.match(scripts, /if \(!restoringPosition\) return/);
  assert.match(scripts, /new ResizeObserver\(measurePagers\)/);
  assert.match(stylesheet, /scroll-padding-top:calc\(var\(--rk-nav-h,56px\) \+ var\(--rk-pager-height,80px\)/);
  assert.match(stylesheet, /padding-bottom:calc\(var\(--rk-footer-height,64px\) \+ 1.5rem\)/);
});


test('legacy dark palette declarations do not override shared navigation colors', () => {
  assert.doesNotMatch(stylesheet, /background:#5A3F4A|background:#32343A/);
  assert.match(stylesheet, /@media\(max-height:420px\)/);
  assert.match(stylesheet, /section :is\(\[id\],a,button,summary,input,select\)/);
});
