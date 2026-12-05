import { currentConclusionText, currentConclusionStatus } from './current-conclusions.mjs';
/**
 * Build search-index.json from all HTML reader files.
 * Run: node scripts/build-search-index.mjs [--output path/to/search-index.json]
 */
import fs from 'node:fs';
import { extractPublicDiscovery, extractPublicSynthesis } from './public-discovery-search.mjs';
import path from 'node:path';

const DOC_META = [
  ['master-notes.html',    'Study Notes'],
  ['field-guide.html',     'Observations'],
  ['history.html',         'History'],
  ['sources.html',         'Sources'],
  ['other-side.html',      'The Strongest Case'],
  ['translations.html',    'Translations'],
  ['translation-evidence.html','Translation Evidence'],
  ['prophecy-audit.html',  'Biblical Prophecy Audit'],
  ['illness-explanations.html', 'Illness Explanations'],
  ['method-reference.html','Method & Reference'],
  ['glossary.html',        'Glossary'],
  ['law-covenant.html',    'Law & Covenant'],
  ['cited-persons.html',   'Cited Persons'],
  ['gender-over-time.html', 'Gender Over Time'],
  ['patterns-synthesis.html','Patterns & Synthesis'],
];

function stripHtml(html) {
  return html
    .replace(/<[^>]*>/gs, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#8217;/g, '’')
    .replace(/&#8220;/g, '“')
    .replace(/&#8221;/g, '”')
    .replace(/&#8211;/g, '–')
    .replace(/&#8212;/g, '—')
    .replace(/&#167;/g, '§')
    .replace(/&#\d+;/g, ' ')
    .replace(/&#x[0-9a-f]+;/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractPersons(html, filename, docTitle) {
  const entries = [];
  const pRe = /<p id="(person-[^"]+)">([\s\S]*?)<\/p>/gi;
  let m;
  while ((m = pRe.exec(html)) !== null) {
    const [, id, inner] = m;
    const text = stripHtml(inner);
    const nameM = inner.match(/<strong>([^<]+)<\/strong>/);
    const name = nameM ? nameM[1] : id.replace('person-', '').replace(/-/g, ' ');
    const flag = /<span class="flag-tag"/.test(inner);
    entries.push({
      url: `${filename}#${id}`,
      doc: docTitle,
      title: name,
      text: text.slice(0, 600),
      flag,
    });
  }
  return entries;
}

function extractSections(html, filename, docTitle) {
  const entries = [];
  const headRe = /<h([23])[^>]*\sid="([^"]+)"[^>]*>([\s\S]*?)<\/h\1>/gi;
  const headings = [];
  let m;
  while ((m = headRe.exec(html)) !== null) {
    headings.push({ id: m[2], title: stripHtml(m[3]), pos: m.index, end: headRe.lastIndex });
  }
  for (let i = 0; i < headings.length; i++) {
    const h = headings[i];
    const nextPos = headings[i + 1]?.pos ?? html.length;
    const body = html.slice(h.end, nextPos);
    // Skip the section if it's mostly nav/metadata (< 30 chars of body text)
    // Reviewed Study Notes carry-forward corrections have a leading current reading and a retained audit.
    // Scope this to explicit reviewed sections; never infer that all legacy audits supersede all prose.
    const reviewedStudyNote = filename === 'master-notes.html' && ['s3-2', 's3-4', 's3-5', 's3-6', 's6-3', 's7', 's8', 's8-1', 's8-5', 's8-6', 's9-2', 's9-3', 's9-5-4', 's9-6-5', 's11-2'].includes(h.id);
    let studyCurrent = null;
    if (reviewedStudyNote) {
      const auditStart = body.indexOf('<details class="audit"');
      if (auditStart < 0 || !body.slice(0, auditStart).includes('<strong>Current reading (4 December 2026).</strong>')) {
        throw new Error('Study Notes current reading mapping requires review: ' + h.id);
      }
      studyCurrent = stripHtml(body.slice(0, auditStart));
    }
    const current = studyCurrent ?? currentConclusionText(body, stripHtml);
    const text = current ?? stripHtml(body);
    if (text.length < 30) continue;
    entries.push({
      url: `${filename}#${h.id}`,
      doc: docTitle,
      title: h.title,
      text: text.slice(0, 600),
      flag: current !== null,
      ...(current !== null ? { correctionStatus: reviewedStudyNote ? (['s8', 's8-5', 's8-6', 's9-3', 's9-5-4'].includes(h.id) ? 'current-disputed' : 'current-corrected') : currentConclusionStatus(body) } : {}),
    });
  }
  return entries;
}

function stripMarkdown(md) {
  return md
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/^[-*•]\s+/gm, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/\*\*|__|\*|_/g, '')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/^---+$/gm, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractReligionLaw(baseDir) {
  const entries = [];
  const root = path.join(baseDir, 'research', 'religion-law');
  const statesDir = path.join(root, 'us-states');
  if (!fs.existsSync(statesDir)) return entries;

  for (const file of fs.readdirSync(statesDir).filter((name) =>
    name.endsWith('.md') && !['index.md', 'profile-template.md', 'anchor-state-status.md'].includes(name)
  ).sort()) {
    const md = fs.readFileSync(path.join(statesDir, file), 'utf8');
    const title = md.match(/^#\s+(.+)$/m)?.[1]?.trim() || file.replace(/\.md$/, '');
    entries.push({
      url: `religion-law.html#state=${file.replace(/\.md$/, '')}`,
      doc: 'Religion & Law',
      title,
      text: stripMarkdown(md).slice(0, 1400),
      flag: false,
    });
  }

  const supportingDocs = [
    ['methodology.md', 'Methodology', 'methodology'],
    ['us-constitutional-federal.md', 'U.S. Constitutional & Federal Baseline', 'federal'],
    ['formal-law-institutional-practice.md', 'Formal Law vs. Institutional Practice', 'formal-practice'],
    ['us-state-law.md', 'U.S. State-Law Module', 'state-module'],
    ['state-context-methodology.md', 'State Demographics & Power Methodology', 'state-context'],
    ['source-registry.md', 'Religion & Law Source Registry', 'sources'],
    ['comparative-constitutional-systems.md', 'Comparative Constitutional Systems', 'comparative'],
  ];
  for (const [file, title, route] of supportingDocs) {
    const fullPath = path.join(root, file);
    if (!fs.existsSync(fullPath)) continue;
    const md = fs.readFileSync(fullPath, 'utf8');
    entries.push({
      url: `religion-law.html#doc=${route}`,
      doc: 'Religion & Law',
      title,
      text: stripMarkdown(md).slice(0, 1400),
      flag: false,
    });
  }

  const overviewData = [
    ['records/policy-influence.json', 'Policy influence', 'issue', 'policy-overview'],
    ['records/global-legal-structure.json', 'Global legal structure', 'issue', 'global-overview'],
    ['records/institutional-practice.json', 'Institutional practice', 'example', 'practice-overview'],
  ];
  for (const [file, group, titleField, anchor] of overviewData) {
    const fullPath = path.join(root, file);
    if (!fs.existsSync(fullPath)) continue;
    const rows = JSON.parse(fs.readFileSync(fullPath, 'utf8'));
    for (const row of rows) {
      const text = Object.entries(row)
        .filter(([key]) => !['id', 'sources'].includes(key))
        .map(([, value]) => String(value))
        .join(' ');
      entries.push({
        url: `religion-law.html#${anchor}`,
        doc: 'Religion & Law',
        title: `${group}: ${row[titleField] || row.id}`,
        text: text.slice(0, 1400),
        flag: false,
      });
    }
  }
  return entries;
}

export function buildSearchIndex(baseDir = '.', { includePublicDiscovery = false } = {}) {
  const index = [];
  for (const [filename, docTitle] of DOC_META) {
    const filepath = path.join(baseDir, filename);
    if (!fs.existsSync(filepath)) {
      process.stderr.write(`SKIP (not found): ${filepath}\n`);
      continue;
    }
    // Drop script/style blocks: stripHtml removes tags but keeps their text
    // content, which let the readers' inline JS leak into the last section's
    // indexed text.
    const html = fs.readFileSync(filepath, 'utf8')
      .replace(/<script[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style[\s\S]*?<\/style>/gi, ' ');
    const entries = filename === 'cited-persons.html'
      ? extractPersons(html, filename, docTitle)
      : extractSections(html, filename, docTitle);
    index.push(...entries);
    process.stdout.write(`  ${filename}: ${entries.length} entries\n`);
  }
  index.push(...extractReligionLaw(baseDir));
  if (includePublicDiscovery) {
    const catalog=fs.readFileSync(path.join(baseDir,'catalog.html'),'utf8');
    const traditions=fs.readFileSync(path.join(baseDir,'traditions.html'),'utf8');
    index.push(...extractPublicDiscovery(catalog,traditions));
    index.push(...extractPublicSynthesis(fs.readFileSync(path.join(baseDir,'patterns-synthesis.html'),'utf8')));
  }
  return index;
}

// CLI entry point
if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(import.meta.url.replace('file://', ''))) {
  const args = process.argv.slice(2);
  let outFile = 'search-index.json';
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--output' && args[i + 1]) { outFile = args[++i]; }
  }
  process.stdout.write('Building search index...\n');
  const index = buildSearchIndex('.');
  const json = JSON.stringify(index);
  fs.writeFileSync(outFile, json, 'utf8');
  process.stdout.write(`\nWrote ${outFile}: ${index.length} entries, ${json.length} bytes\n`);
}
