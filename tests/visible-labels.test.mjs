import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { repairVisibleLabels } from '../scripts/repair-visible-labels.mjs';

test('legacy labels become readable without editing audit or historical disclosure content', () => {
 const raw = '<p>**Why it matters: **Example</p><details class="audit" data-status="overstated"><p>**Reference: **Original</p></details><details class="superseded-history"><p>**Reference: **Old</p></details>';
 const expected = '<p><strong>Why it matters:</strong> Example</p><details class="audit" data-status="overstated"><p>**Reference: **Original</p></details><details class="superseded-history"><p>**Reference: **Old</p></details>';
 assert.equal(repairVisibleLabels('field-guide.html',raw),expected);
 assert.equal(repairVisibleLabels('history.html',raw),raw);
 assert.equal(repairVisibleLabels('field-guide.html',expected),expected);
});
test('generated Observations has no malformed leading labels outside preserved audit disclosures', () => {
 const html = fs.readFileSync('field-guide.html','utf8');
 const visible = html.replace(/<details class="(?:audit|superseded-history)"[^>]*>[\s\S]*?<\/details>/g,'');
 assert.doesNotMatch(visible,/<p>\*\*[^*\n<]+:[ \t]+\*\*/);
 assert.match(visible,/<p><strong>What it is:<\/strong> /);
 assert.match(visible,/data-current-conclusion="true"/);
});
