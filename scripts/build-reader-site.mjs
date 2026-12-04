import fs from 'node:fs';
import { sourceIdentity, sourceIdentityLabel } from './source-identity.mjs';
import path from 'node:path';
import { buildSearchIndex } from './build-search-index.mjs';
import { buildPublicCatalog } from './build-public-catalog.mjs';
import { buildTraditionsPage } from './build-traditions-profiles.mjs';
import { buildRoadmapPage } from './build-public-roadmap.mjs';

const RESEARCH_READERS = [
  ['master-notes.html', 'Study Notes', 'The full study — audits, corrections, and the reading in progress.'],
  ['field-guide.html', 'Observations', 'Reading and conversation reference: claims, context, questions, and sources.'],
  ['history.html', 'Historical Framework', 'Chronology, empires, textual history, and canon formation.'],
  ['sources.html', 'Sources & Primary Texts', 'Named scholars, publications, and primary-text citations.'],
  ['other-side.html', 'The Strongest Case', 'The strongest traditional and apologetic cases, stated fairly.'],
  ['translations.html', 'Translations', 'Translation history and the choices behind disputed renderings.'],
  ['translation-evidence.html', 'Translation Evidence', 'What changed in Bible translations, how it changed, why, and what the evidence establishes.'],
  ['prophecy-audit.html', 'Biblical Prophecy Audit', 'Trace earlier passages, later fulfillment claims, and external historical evidence.'],
  ['illness-explanations.html', 'Illness Explanations', 'Ancient illness, spirits, divine punishment, medicine, contagion, and evidence limits.'],
  ['method-reference.html', 'Method & Reference', 'Survey method, open audit queue, reading timeline.'],
  ['glossary.html', 'Glossary', 'Terms and definitions used across the study.'],
  ['law-covenant.html', 'Law & Covenant', 'Torah, the biblical covenants, Second Temple Judaism, and the scholarly debate over Paul and the law.'],
  ['cited-persons.html', 'Cited Persons', 'Who the cited scholars, theologians, historians, and other sources are — including relevant context and flags.'],
  ['religion-law.html', 'Religion & Law', 'U.S. and comparative law research separating legal text, historical influence, current rationale, and enforceability.'],
  ['gender-over-time.html', 'Gender Over Time', 'Sex, gender systems, intersex history, religious roles, reproduction, law, and social classification across cultures and time.'],
  ['patterns-synthesis.html', 'Patterns & Synthesis', 'Recurring patterns across religion, institutions, gender, colonialism, transmission, historical change, and evidence — with limits kept visible.'],
];
const PERSONAL_PAGES = [
  ['personal-belief-history.html', 'Personal Belief History', 'A reconstruction log for what I actually believed at different stages, with unknowns preserved.'],
];
const DISCOVERY_PAGES = [
  ['catalog.html', 'Gods, Religions & People', 'Find gods, religions, cultures, stories, and the people cited in this research.'],
  ['traditions.html', 'Religions & Traditions', 'Explore 27 historical profiles with documented periods, types of evidence, and research limitations.'],
  ['comparisons.html', 'Comparison Tables', 'See timelines and tables comparing history, law, gender, and biblical texts.'],
  ['search.html', 'Search the Library', 'Look up a name, word, place, or question across the research.'],
  ['roadmap.html', 'Research Roadmap & Updates', 'See recent releases, current reviews, and planned research.'],
];
// The catalog is generated from Timeline data at build time; it is not a committed reader file.
const GENERATED_PAGES = new Set(['catalog.html','traditions.html','roadmap.html']);
const READERS = [...RESEARCH_READERS, ...PERSONAL_PAGES, ...DISCOVERY_PAGES]
  .filter(([file]) => !GENERATED_PAGES.has(file));

// The deployed site is the full product, mirroring the repo layout so the
// app's relative paths (../data/…, ../master-notes.html) work unchanged:
// readers at the root, the app under app/, its data under data/, and the
// canonical Markdown alongside for the app's "open original" fallback.
const APP_FILES = [
  'app/index.html',
  'app/styles.css',
  'app/app.js',
  'app/position-history.js',
  'app/source-links.js',
  'app/review-backup.js',
  'app/source-library.js',
];

const DATA_FILES = [
  'data/normalized/records.js',
  'data/review/overrides.js',
];

const MISC_FILES = [
  'highlight-referral.js',
  'correction-form.js',
  'site-shell.css',
  'reading-preferences.js',
  'reader-chapters.js',
  'reader-chapters.css',
  'research-page-nav.js',
  'research-page-nav.css',
  'traditions.js',
  'traditions.css',
];

// Only files needed for public navigation and research source links are deployed.
// Internal STATUS/REVIEW/TODO/staging records remain in GitHub, outside the site.
const PUBLIC_RESEARCH_FILES = [
  ...[
    'us-constitutional-federal.md', 'formal-law-institutional-practice.md',
    'comparative-constitutional-systems.md', 'us-state-law.md',
    'state-context-methodology.md', 'methodology.md', 'source-registry.md',
  ].map(name => 'research/religion-law/' + name),
  ...[
    'records/us-federal-starter.json', 'records/us-state-starter.json',
    'records/us-md-maryland.json', 'records/pending-causation/us-tx-penal-21-06.json', 'records/policy-influence.json',
    'records/global-legal-structure.json', 'records/institutional-practice.json',
    'context/us-state-context.json',
  ].map(name => 'research/religion-law/' + name),
  ...fs.readdirSync('research/religion-law/us-states')
    .filter(name => name.endsWith('.md') &&
      !['anchor-state-status.md', 'profile-template.md'].includes(name))
    .map(name => 'research/religion-law/us-states/' + name),
  'research/gender-over-time/index.md',
  'research/gender-over-time/records.json',
  'research/translation-evidence/index.md',
  'research/synthesis/index.md',
];

const CANONICAL_SOURCES = [
  'Bible_Deep_Dive_Master_Notes.md',
  'Field_Guide_Conversation_Reference.md',
  'Glossary.md',
  'Historical_Framework.md',
  'Method_and_Reference.md',
  'Sources_and_Primary_Texts.md',
  'The_Other_Side.md',
  'Translations.md',
  'Personal_Belief_History.md',
];

function parseArgs(argv) {
  const args = { output: 'dist/reader-site' };
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i] === '--output') {
      if (!argv[i + 1]) throw new Error('--output requires a path');
      args.output = argv[i + 1];
      i += 1;
    }
  }
  return args;
}

function buildIndexHtml(identity) {
  const cardsFor = (items) => items.map(([file, title, blurb]) => `
      <a class="card" href="${file}">
        <h2>${title}</h2>
        <p>${blurb}</p>
      </a>`).join('');
  const pick = (files) => files.map((file) => {
    const record = RESEARCH_READERS.find(([name]) => name === file);
    if (!record) throw new Error(`Missing homepage reader: ${file}`);
    return record;
  });
  const topicCards = cardsFor(pick([
    'history.html', 'religion-law.html', 'gender-over-time.html', 'patterns-synthesis.html',
  ]));
  const bibleCards = cardsFor(pick([
    'translations.html', 'translation-evidence.html', 'prophecy-audit.html', 'illness-explanations.html', 'master-notes.html', 'field-guide.html', 'other-side.html', 'law-covenant.html',
  ]));
  const referenceCards = cardsFor(pick([
    'sources.html', 'cited-persons.html', 'method-reference.html', 'glossary.html',
  ]));
  const personalCards = cardsFor(PERSONAL_PAGES);
  const discoveryCards = cardsFor(DISCOVERY_PAGES);

  return `<!DOCTYPE html>
<html lang="en" data-theme="light"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Religion Knowledge</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,400;6..72,500;6..72,600&display=swap" rel="stylesheet">
<style>
:root{
  --ground:#F5F1F0;--paper:#FFFDFC;--ink:#241B1E;--ink2:#62565A;--ink3:#6F6066;
  --rule:#DDD2D5;--accent:#8B3A4A;--accent-strong:#6F2D3A;--accent-soft:#F4E7EA;
  --shadow:0 18px 45px rgba(57,34,42,.07);
  --f-display:"Newsreader",Georgia,serif;
  --f-body:"Atkinson Hyperlegible Next",system-ui,sans-serif;
}
*{box-sizing:border-box}
html,body{overflow-x:hidden}
body{
  margin:0;color:var(--ink);font-family:var(--f-body);line-height:1.58;
  -webkit-font-smoothing:antialiased;
  background:
    radial-gradient(circle at 78% -10%,rgba(139,58,74,.09),transparent 34rem),
    var(--ground)
}
main{max-width:1080px;margin:0 auto;padding:5rem 1.6rem 6rem}
.hero{max-width:720px;margin-bottom:2.5rem}
.eyebrow{
  margin:0 0 .8rem;font-size:.68rem;font-weight:600;letter-spacing:.17em;
  text-transform:uppercase;color:var(--accent)
}
h1{
  font-family:var(--f-display);font-size:clamp(2.65rem,6vw,4.4rem);font-weight:500;
  letter-spacing:-.035em;line-height:.98;margin:0 0 1rem
}
main>.hero>p{color:var(--ink2);margin:0;max-width:62ch;font-size:1.03rem}
.app-card{
  position:relative;display:block;overflow:hidden;
  background:linear-gradient(135deg,var(--accent-strong),var(--accent));
  color:#FFF8FA;border:1px solid rgba(255,255,255,.12);border-radius:18px;
  padding:1.65rem 1.75rem;text-decoration:none;margin:0 0 2.1rem;
  box-shadow:0 18px 45px rgba(111,45,58,.18);
  transition:transform .18s ease,box-shadow .18s ease
}
.app-card::after{
  content:"→";position:absolute;right:1.6rem;top:50%;transform:translateY(-52%);
  font-size:1.45rem;opacity:.72;transition:transform .18s ease
}
.app-card:hover{
  transform:translateY(-2px);
  box-shadow:0 22px 52px rgba(111,45,58,.23)
}
.app-card:hover::after{transform:translate(.2rem,-52%)}
.app-card h2{
  font-family:var(--f-display);font-size:1.45rem;font-weight:500;margin:0 0 .35rem
}
.app-card p{margin:0;padding-right:3rem;font-size:.94rem;color:#F2DDE2;line-height:1.5}
.section-label{
  margin:2.2rem 0 .9rem;font-size:.7rem;font-weight:600;letter-spacing:.14em;
  text-transform:uppercase;color:var(--ink3)
}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:1rem}
.compact-grid{grid-template-columns:minmax(250px,520px)}
.card{
  display:block;min-height:150px;background:color-mix(in srgb,var(--paper) 96%,var(--accent-soft));
  border:1px solid var(--rule);border-radius:14px;padding:1.35rem 1.45rem;
  text-decoration:none;color:inherit;box-shadow:0 8px 24px rgba(57,34,42,.035);
  transition:transform .16s ease,border-color .16s ease,box-shadow .16s ease,background .16s ease
}
.card:hover{
  transform:translateY(-2px);border-color:color-mix(in srgb,var(--accent) 58%,var(--rule));
  background:var(--paper);box-shadow:var(--shadow)
}
.card h2{
  font-family:var(--f-display);font-size:1.2rem;font-weight:500;margin:0 0 .5rem;color:var(--ink)
}
.card p{margin:0;font-size:.91rem;color:var(--ink3);line-height:1.5}
@media(max-width:620px){
  main{padding:3.5rem 1rem 4rem}
  .hero{margin-bottom:2rem}
  .app-card{padding:1.4rem 1.35rem}
  .app-card::after{right:1.2rem}
  .grid{grid-template-columns:1fr}
  .card{min-height:0}
}
:root[data-theme=dark]{
  --ground:#120E10;--paper:#1C1518;--ink:#F7F2F3;--ink2:#C4B7BB;--ink3:#978A8F;
  --rule:#382B30;--accent:#D8899A;--accent-strong:#8B3A4A;--accent-soft:#3A2028;
  --shadow:0 18px 45px rgba(0,0,0,.22)
}
:root[data-theme=dark] .app-card{
  background:linear-gradient(135deg,#5F2734,#8B3A4A);
  border-color:#6F4650;box-shadow:0 18px 45px rgba(0,0,0,.26)
}
:root[data-theme=dark] .app-card p{color:#E8CCD3}
/* ---------- landing readability refinement ---------- */
body{line-height:1.66}
main{padding-top:5.5rem}
.hero{max-width:760px;margin-bottom:2.8rem}
main>.hero>p{font-size:1.08rem;line-height:1.72;max-width:64ch}
.app-card{padding:1.8rem 1.9rem}
.app-card h2{font-size:1.55rem}
.app-card p{font-size:.98rem;line-height:1.62}
.section-label{margin-top:2.5rem}
.card{min-height:156px;padding:1.45rem 1.5rem}
.card h2{font-size:1.26rem;line-height:1.25}
.card p{font-size:.96rem;line-height:1.62}
.app-card:focus-visible,.card:focus-visible{
  outline:3px solid color-mix(in srgb,var(--accent) 34%,transparent);
  outline-offset:3px
}
:root[data-theme=dark]{--ink2:#D1C5C9;--ink3:#AA9CA1;--rule:#44343A}
@media(max-width:620px){
  main{padding-top:4rem}
  main>.hero>p{font-size:1rem}
  .app-card{padding:1.5rem 1.4rem}
  .card{padding:1.25rem 1.3rem}
}

/* ---------- landing interface refinement ---------- */
.grid{gap:1.1rem}
.card{position:relative;padding-right:3.2rem}
.card::after{
  content:"→";
  position:absolute;
  right:1.3rem;
  top:1.35rem;
  color:var(--accent);
  opacity:.55;
  transition:transform .16s ease,opacity .16s ease
}
.card:hover::after,.card:focus-visible::after{transform:translateX(.18rem);opacity:1}
.section-label{
  font-family:var(--f-body);
  font-size:.76rem;
  font-weight:600;
  letter-spacing:.08em
}
@media(max-width:620px){
  .card{padding-right:2.8rem}
  .card::after{right:1.1rem;top:1.2rem}
}
.section-head{
  display:grid;
  grid-template-columns:minmax(0,1fr) minmax(240px,420px);
  gap:1rem 2rem;
  align-items:end;
  margin:2.8rem 0 1rem;
}
.section-head .section-label{margin:0 0 .32rem}
.section-head h2{
  margin:0;
  font-family:var(--f-display);
  font-size:1.55rem;
  font-weight:500;
  letter-spacing:-.02em;
}
.section-head>p{
  margin:0;
  color:var(--ink3);
  font-size:.9rem;
  line-height:1.55;
}
@media(max-width:720px){
  .section-head{grid-template-columns:1fr;gap:.35rem;margin-top:2.35rem}
}

.hero .comparison-entry{margin-top:1rem}
.hero .comparison-entry a{color:var(--accent);font-weight:600;text-underline-offset:4px}
/* ---------- editorial landing: fewer cards, more hierarchy ---------- */
:root{
  --info:#486A8D;
  --verified:#47654F;
  --pending:#A8681B;
}
.app-card{
  color:var(--ink);
  background:color-mix(in srgb,var(--paper) 88%,var(--accent-soft));
  border:0;
  border-top:1px solid var(--rule);
  border-bottom:1px solid var(--rule);
  border-left:4px solid var(--accent);
  border-radius:0;
  box-shadow:none;
}
.app-card p{color:var(--ink2)}
.app-card:hover{transform:none;box-shadow:none;background:var(--paper)}
.grid{
  grid-template-columns:repeat(2,minmax(0,1fr));
  gap:0 2.4rem;
  border-bottom:1px solid var(--rule);
}
.discovery-head + .grid{
  grid-template-columns:repeat(3,minmax(0,1fr));
  gap:0 1.6rem;
}
@media(max-width:900px){
  .discovery-head + .grid{grid-template-columns:repeat(2,minmax(0,1fr))}
}
.card{
  min-height:0;
  padding:1.15rem 2.3rem 1.15rem 0;
  border:0;
  border-top:1px solid var(--rule);
  border-radius:0;
  background:transparent;
  box-shadow:none;
}
.card:hover{
  transform:none;
  border-color:var(--rule);
  background:transparent;
  box-shadow:none;
}
.card:hover h2,.card:focus-visible h2{color:var(--accent)}
.card::after{right:0;top:1.2rem}
.research-head .section-label{color:var(--accent)}
.discovery-head .section-label{color:var(--info)}
.personal-head .section-label{color:var(--verified)}
:root[data-theme=dark]{
  --info:#91AED0;
  --verified:#8FB89B;
  --pending:#D8B56E;
}
@media(max-width:620px){
  .grid,.discovery-head + .grid{grid-template-columns:1fr}
  .app-card{padding:1.35rem 1rem}
}
/* Source identification is operational metadata, not research verification. */
.release-identity{max-width:1080px;margin:0 auto;padding:0 1.6rem 2rem;font-size:.875rem;line-height:1.5;overflow-wrap:anywhere}
.release-identity a{color:inherit;text-decoration:underline}
</style>
<link rel="stylesheet" href="site-shell.css">
<script>try{var __v="religion-knowledge-theme-default-v2";if(!localStorage.getItem(__v)){localStorage.removeItem("religion-knowledge-theme");localStorage.setItem(__v,"1")}var __t=localStorage.getItem("religion-knowledge-theme");document.documentElement.dataset.theme=__t||"light"}catch(e){document.documentElement.dataset.theme="light"}</script>
</head><body class="rk-with-sitebar rk-landing-page">
<header class="rk-sitebar">
  <div class="rk-sitebar-inner">
    <a class="rk-brand" href="index.html">Religion Knowledge<small>Research library</small></a>
    <nav class="rk-global-nav" aria-label="Site navigation">
      <a href="index.html" aria-current="page">Library</a>
      <a href="history.html">History</a>
      <a href="religion-law.html">Religion &amp; Law</a>
      <a href="search.html">Search</a>
    </nav>
    <button id="landingTheme" class="rk-site-control" type="button" aria-label="Toggle theme">Theme</button>
  </div>
</header>
<main>
  <div class="hero">
    <p class="eyebrow">Research library</p>
    <h1>Religion Knowledge</h1>
    <p>Explore how religions, beliefs, and biblical texts changed over time. Choose a topic below or search for something specific.</p>
  </div>
  <section aria-labelledby="explore-title">
    <div class="section-head discovery-head">
      <div><p class="section-label">Start here</p><h2 id="explore-title">Explore the research</h2></div>
      <p>Find people, religions, gods, and side-by-side comparisons.</p>
    </div>
    <div class="grid">${discoveryCards}</div>
  </section>
  <section aria-labelledby="topics-title">
    <div class="section-head research-head">
      <div><p class="section-label">Understand the context</p><h2 id="topics-title">History and society</h2></div>
      <p>Start with history, then explore law, gender, and themes shared across cultures.</p>
    </div>
    <div class="grid">${topicCards}</div>
  </section>
  <section aria-labelledby="bible-title">
    <div class="section-head research-head">
      <div><p class="section-label">Read more deeply</p><h2 id="bible-title">Bible and religious texts</h2></div>
      <p>Follow the translation choices, study notes, questions, and different interpretations.</p>
    </div>
    <div class="grid">${bibleCards}</div>
  </section>
  <section aria-labelledby="evidence-title">
    <div class="section-head research-head">
      <div><p class="section-label">Check the evidence</p><h2 id="evidence-title">Sources and definitions</h2></div>
      <p>Find the publications, people, methods, and terms behind the research.</p>
    </div>
    <div class="grid">${referenceCards}</div>
  </section>
  <section aria-labelledby="personal-title">
    <div class="section-head personal-head">
      <div><p class="section-label">Personal record</p><h2 id="personal-title">Belief history</h2></div>
      <p>A separate record of remembered beliefs, including what is still unknown.</p>
    </div>
    <div class="grid compact-grid">${personalCards}</div>
  </section>
</main>
<footer class="release-identity" aria-label="Source version">${sourceIdentityLabel(identity)} · <a href="release.json">Build information</a></footer>
<script>
const landingTheme=document.getElementById('landingTheme');
if(landingTheme)landingTheme.addEventListener('click',()=>{
  const root=document.documentElement;
  root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';
  try{localStorage.setItem('religion-knowledge-theme',root.dataset.theme)}catch(e){}
});
</script>
</body></html>
`;
}

const { output } = parseArgs(process.argv.slice(2));

const generatedDir = 'data/normalized/generated';
const generatedFiles = fs.existsSync(generatedDir)
  ? fs.readdirSync(generatedDir).filter((f) => f.endsWith('.js')).map((f) => path.join(generatedDir, f))
  : [];
if (!generatedFiles.length) throw new Error('No generated record files found — run "npm run generate-records" first');

const allFiles = [
  ...READERS.map(([file]) => file),
  ...MISC_FILES,
  ...APP_FILES,
  ...DATA_FILES,
  ...generatedFiles,
  ...CANONICAL_SOURCES,
  ...PUBLIC_RESEARCH_FILES,
];
for (const file of allFiles) {
  if (!fs.existsSync(file)) throw new Error(`Deploy input missing: ${file}`);
}
fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(output, { recursive: true });

for (const file of allFiles) {
  const target = path.join(output, file);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.copyFileSync(file, target);
}
// app/index.html now owns the light-first theme bootstrap so local,
// standalone, and deployed builds all share the same behavior.

const identity = sourceIdentity();
fs.writeFileSync(path.join(output, 'index.html'), buildIndexHtml(identity), 'utf8');
fs.writeFileSync(path.join(output, 'catalog.html'), buildPublicCatalog(), 'utf8');
fs.writeFileSync(path.join(output, 'traditions.html'), buildTraditionsPage(), 'utf8');
fs.writeFileSync(path.join(output, 'roadmap.html'), buildRoadmapPage(), 'utf8');

// Every public library page, old or newly added, must inherit the shared
// shell. Keep the internal app's separate interface outside this contract.
for (const file of fs.readdirSync(output).filter(name => name.endsWith('.html'))) {
  const html = fs.readFileSync(path.join(output, file), 'utf8');
  if (!/<link\b[^>]*href=["']site-shell\.css["'][^>]*>/i.test(html) ||
      !/<body\b[^>]*class=["'][^"']*\brk-with-sitebar\b/i.test(html)) {
    throw new Error('Public page missing shared library UI: ' + file);
  }
  // A single built-site enhancement is inherited by old and new pages alike.
  if (!/<\/body>/i.test(html)) throw new Error('Public page missing body terminator: ' + file);
  fs.writeFileSync(path.join(output, file), html.replace(/<\/body>/i, '<script src="reading-preferences.js"></script>\n</body>'), 'utf8');
}

// Build search index from the reader HTML files already copied to dist
const searchIndex = buildSearchIndex(output, { includePublicDiscovery: true });
const searchIndexJson = JSON.stringify(searchIndex);
fs.writeFileSync(path.join(output, 'search-index.json'), searchIndexJson, 'utf8');
fs.writeFileSync(path.join(output, 'release.json'), JSON.stringify({schemaVersion:1,...identity,searchEntries:searchIndex.length},null,2)+'\n','utf8');

console.log(`READER_SITE_BUILD_SUMMARY=${JSON.stringify({
  output,
  readers: READERS.length,
  app_files: APP_FILES.length,
  data_files: DATA_FILES.length + generatedFiles.length,
  canonical_sources: CANONICAL_SOURCES.length,
  public_research_files: PUBLIC_RESEARCH_FILES.length,
  search_entries: searchIndex.length,
  total_files: allFiles.length + 6,
})}`);
