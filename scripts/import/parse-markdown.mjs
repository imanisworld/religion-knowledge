import crypto from 'node:crypto';

export const PARSER_VERSION = '1.2.0';

const PROVENANCE = Object.freeze({
  MY_WORDS: 'MY_WORDS',
  MY_POSITION: 'MY_POSITION',
  MY_QUESTION: 'MY_QUESTION',
  CLAUDE: 'CLAUDE',
  CHATGPT: 'CHATGPT',
  SOURCE: 'SOURCE',
  INFERENCE: 'INFERENCE',
  REVIEW_REQUIRED: 'REVIEW_REQUIRED',
  PRE_CONVENTION: 'PRE_CONVENTION',
});

function cleanInlineMarkdown(text) {
  return text
    .replace(/^[\t ]*(?:>[\t ]?)+/gm, '')
    .replace(/^[\t ]*[-*+][\t ]+/gm, '')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\*\*([^*\n]+)\*\*/g, '$1')
    .replace(/\*([^*\n]+)\*/g, '$1')
    .trim();
}

function markerInfo(raw) {
  const present = [
    ['YOURS', /⟨YOURS(?:\s*—[^⟩]*)?⟩/i],
    ['INFERENCE', /⟨INFERENCE(?:\s*—[^⟩]*)?⟩/i],
    ['DOCUMENTED', /⟨DOCUMENTED(?:\s*—[^⟩]*)?⟩/i],
  ].filter(([, pattern]) => pattern.test(raw));

  if (present.length > 1) {
    return {
      provenance_type: PROVENANCE.REVIEW_REQUIRED,
      representation_type: 'VERBATIM',
      speaker: null,
      attribution_confidence: 'UNKNOWN',
      attribution_evidence: {
        method: 'multiple_explicit_markers',
        value: `Paragraph contains multiple provenance marker types (${present.map(([name]) => name).join(', ')}); marker mentions cannot prove authorship.`,
      },
      review_required: true,
    };
  }

  if (/⟨YOURS(?:\s*—[^⟩]*)?⟩/i.test(raw)) {
    return {
      provenance_type: PROVENANCE.MY_WORDS,
      representation_type: 'VERBATIM',
      speaker: 'user',
      attribution_confidence: 'PROVEN',
      attribution_evidence: { method: 'explicit_marker', value: '⟨YOURS⟩' },
      review_required: false,
    };
  }
  if (/⟨INFERENCE(?:\s*—[^⟩]*)?⟩/i.test(raw)) {
    // The original unsuffixed convention identifies Claude. An explicitly
    // author-qualified ChatGPT marker identifies only the new editorial reasoning.
    const chatgpt = /⟨INFERENCE\s*—\s*ChatGPT\s*⟩/i.test(raw);
    const legacy = /⟨INFERENCE⟩/i.test(raw);
    if (chatgpt && legacy) return {
      provenance_type: PROVENANCE.REVIEW_REQUIRED,
      representation_type: 'INFERENCE',
      speaker: null,
      attribution_confidence: 'UNKNOWN',
      attribution_evidence: { method: 'multiple_explicit_markers', value: 'Mixed Claude and ChatGPT inference markers' },
      review_required: true,
    };
    return {
      provenance_type: chatgpt ? PROVENANCE.CHATGPT : PROVENANCE.CLAUDE,
      representation_type: 'INFERENCE',
      speaker: chatgpt ? 'ChatGPT' : 'Claude',
      attribution_confidence: 'PROVEN',
      attribution_evidence: { method: 'explicit_marker', value: raw.match(/⟨INFERENCE[^⟩]*⟩/i)?.[0] ?? '⟨INFERENCE⟩' },
      review_required: false,
    };
  }
  if (/⟨DOCUMENTED(?:\s*—[^⟩]*)?⟩/i.test(raw)) {
    return {
      provenance_type: PROVENANCE.SOURCE,
      representation_type: 'PARAPHRASE',
      speaker: null,
      attribution_confidence: 'PROVEN',
      attribution_evidence: { method: 'explicit_marker', value: raw.match(/⟨DOCUMENTED[^⟩]*⟩/i)?.[0] ?? '⟨DOCUMENTED⟩' },
      review_required: false,
    };
  }
  return null;
}

function classifyRecordType(text, headingPath, inAudit) {
  const t = text.toLowerCase();
  if (inAudit && /^as recorded(?:\s*\([^)]*\))?\s*:/i.test(text)) return 'CLAIM';
  if (inAudit && /^status\s*:/i.test(text)) return 'AUDIT_STATUS';
  if (inAudit && /^corrected\s*:/i.test(text)) return 'CORRECTION';
  if (inAudit && /^why it looked right\s*:/i.test(text)) return 'AUDIT_REASONING';
  if (inAudit && /^what survives/i.test(text)) return 'AUDIT_SURVIVAL';
  if (/\?$/.test(text.trim())) return 'QUESTION';
  if (headingPath.some((h) => h && /glossary/i.test(h))) return 'DEFINITION';
  if (t.startsWith('core stance:')) return 'POSITION';
  return inAudit ? 'AUDIT_NOTE' : 'OBSERVATION';
}

function legacyIdentity(value) {
  // Keep identifiers stable across the reader-facing Study Notes rename. The
  // legacy title remains part of the hash seed only; it is never displayed.
  return value
    .replace(/\bThe Strongest Case\b/g, 'The Other Side')
    .replace(/\bStudy Notes\b/g, 'Master Notes')
    .replace(/\bObservations\b/g, 'Field Guide')
    .replace(/OBSERVATIONS: LIVE CONVERSATION REFERENCE/g, 'FIELD GUIDE: LIVE CONVERSATION REFERENCE')
    // Reader-facing labels can evolve without orphaning review state attached
    // to unchanged records beneath those headings.
    .replace(/Historical Timeline/g, 'The Chronological Spine')
    .replace(/Three questions for evaluating historical claims/g, 'The three questions that resolve most disputes')
    .replace(/A live scholarly question: how big was David's kingdom\?/g, "The one live fight: how big was David's kingdom?")
    .replace(/The Second Temple period$/g, 'The gap nobody teaches: Second Temple period')
    .replace(/Constantine and Nicaea — What the Evidence Shows/g, 'Constantine and Nicaea — Get This Right')
    .replace(/COMMON SKEPTICAL CLAIMS — What the Evidence Supports/g, 'BAD SKEPTIC HISTORY — Stop Using These')
    .replace(/COMMON APOLOGETIC CLAIMS — What the Evidence Supports/g, 'APOLOGETIC HISTORY — What to Expect and How to Answer')
    .replace(/Handling Uncertainty in Reading and Conversation/g, 'Losing Gracefully — The Live-Conversation Move')
    .replace(/Thinkers and Traditions Worth Knowing/g, 'Who Is Actually Worth Engaging')
    .replace(/Philosophers — major contemporary positions/g, 'Philosophers — the genuinely difficult tier')
    .replace(/Apologetics — academic and popular approaches/g, 'The apologetics tier — expect these, they are what you will actually meet')
    .replace(/The genre point is legitimate$/g, 'The genre point is legitimate — concede it')
    .replace(/A useful interpretive question/g, 'The diagnostic question')
    .replace(/Principles for Reading and Conversation/g, 'Rules for Engaging Well')
    .replace(/Source Verification/g, 'Checking Yourself')
    .replace(/COMMON CLAIMS — CONTEXT AND QUESTIONS/g, 'COMMON CLAIMS & RESPONSES')
    .replace(/HISTORICAL CASE STUDIES/g, 'HISTORICAL COUNTERS')
    .replace(/Learned Religious Fear/g, 'Innate vs. Learned Fear')
    .replace(/AUDIT — Is Religious Fear Innate or Learned\?/g, 'AUDIT — "Only Two Innate Fears"')
    .replace(/QUESTIONS FOR CONVERSATION/g, 'QUESTIONS TO ASK IN LIVE CONVERSATION')
    .replace(/Clarifying circular reasoning:/g, 'Exposing circular reasoning:')
    .replace(/Clarifying the Euthyphro dilemma:/g, 'Exposing the Euthyphro dilemma:')
    .replace(/Noticing a changed standard:/g, 'Exposing moving goalposts:')
    .replace(/Understanding fear-based reasoning:/g, 'Exposing the fear trap:')
    .replace(/CONVERSATION OBSERVATIONS \(ADD AS THEY HAPPEN\)/g, 'FIELDWORK OBSERVATIONS (LIVE — ADD AS THEY HAPPEN)')
    .replace(/COMMON CONVERSATION PATTERNS/g, 'COMMON DEFLECTION PHRASES')
    .replace(/"DON'T ADD YOUR OWN UNDERSTANDING" — AN INTERPRETIVE TENSION/g, 'THE SELF-DEFEATING ARGUMENT: "DON\'T ADD YOUR OWN UNDERSTANDING"')
    .replace(/MORAL FRAMEWORKS — SECULAR AND RELIGIOUS APPROACHES/g, 'MORAL FRAMEWORKS — WHAT BELIEVERS DISMISS AND WHY')
    .replace(/EMPIRICAL CLAIMS — EVIDENCE AND INTERPRETATION/g, 'ASKING FOR EMPIRICAL EVIDENCE — RESPONSES AND COUNTERS')
    .replace(/Pre-Nicene Diversity — Historical Context/g, "Pre-Nicene Diversity — What Believers Usually Don't Know")
    .replace(/Logical Questions Raised by the Doctrine/g, 'Logical Problems the Doctrine Produces')
    .replace(/Changing Standards of Evidence/g, 'Meta-Point: The Standard Keeps Shifting')
    .replace(/WOMEN IN BIBLICAL TEXTS AND INTERPRETATION/g, 'GOD AND WOMEN — WHAT THE TEXT ACTUALLY SAYS')
    .replace(/The Theological Tension/g, 'The Theological Trap')
    .replace(/Deborah and Mary Magdalene in Egalitarian Readings/g, 'The Deborah and Mary Magdalene Counters')
    .replace(/"JESUS ONLY DID IT FOR US" — IN-GROUP EXCLUSIVITY/g, '"JESUS ONLY DID IT FOR US" — THE IN-GROUP EXCLUSIVITY PROBLEM')
    .replace(/OT & GOSPEL REFERENCE NOTES/g, 'OT & GOSPEL TALKING POINTS')
    .replace(/QUICK TIMELINE — DATES FOR READING AND CONVERSATION/g, 'QUICK TIMELINE — DATES YOU NEED MID-CONVERSATION')
    .replace(/The Second Temple period between the Testaments/g, "The 400-year gap most believers don't know")
    .replace(/Source gaps — key intervals to remember/g, 'The gaps — the numbers that actually win arguments')
    .replace(/Where to Look While Reading or in Conversation/g, 'Where to Look When Something Comes Up Mid-Conversation')
    .replace(/Why this assessment holds — questions for conversation:/g, 'Why this critique holds up — and what to say:')
    .replace(/Clarifying question:/g, 'Soft:')
    .replace(/Direct question:/g, 'Sharp:');
}

export function recordIdentityKey(sourceFile, sectionPath, rawText) {
  const identitySection = sectionPath.filter(Boolean).map(legacyIdentity).join(' > ');
  return `${sourceFile}\u0000${identitySection}\u0000${legacyIdentity(rawText)}`;
}

function stableId(sourceFile, sectionPath, ordinal, rawText, existingIds) {
  const identityKey = recordIdentityKey(sourceFile, sectionPath, rawText);
  const preserved = existingIds?.get(identityKey);
  if (preserved?.length) return preserved.shift();

  const identitySection = sectionPath.filter(Boolean).map(legacyIdentity).join(' > ');
  const input = `${sourceFile}\u0000${identitySection}\u0000${ordinal}\u0000${legacyIdentity(rawText)}`;
  return `rk_${crypto.createHash('sha256').update(input).digest('hex').slice(0, 20)}`;
}

function majorSection(headingPath) {
  for (const heading of headingPath) {
    if (!heading) continue;
    const match = heading.match(/^(\d+)\b/);
    if (match) return Number(match[1]);
  }
  return null;
}

function reviewRequired(value) {
  return {
    provenance_type: PROVENANCE.REVIEW_REQUIRED,
    representation_type: 'VERBATIM',
    speaker: null,
    attribution_confidence: 'UNKNOWN',
    attribution_evidence: { method: 'document_warning', value },
    review_required: true,
  };
}

function claudeDocumentDefault(value) {
  // PROVEN means a specific, per-record marker or rule established this claim.
  // A document-level default is an inherited header assertion, not per-record
  // proof, even when the assertion itself is true — keep the two distinct.
  return {
    provenance_type: PROVENANCE.CLAUDE,
    representation_type: 'SUMMARY',
    speaker: 'Claude',
    attribution_confidence: 'DOCUMENT_DEFAULT',
    attribution_evidence: { method: 'document_provenance', value },
    review_required: false,
  };
}

function userDocumentDefault(value) {
  return {
    provenance_type: PROVENANCE.MY_WORDS,
    representation_type: 'VERBATIM',
    speaker: 'user',
    attribution_confidence: 'DOCUMENT_DEFAULT',
    attribution_evidence: { method: 'document_provenance', value },
    review_required: false,
  };
}

// A span the document's own provenance note declares genuinely mixed and no
// longer separable (Master Notes §0-9, Observations §1-17 minus §7). Distinct
// from REVIEW_REQUIRED: nothing here is actionable, so it must not carry the
// same "needs review" flag as content that simply lacks a marker.
function preConventionDefault(value) {
  return {
    provenance_type: PROVENANCE.PRE_CONVENTION,
    representation_type: 'VERBATIM',
    speaker: null,
    attribution_confidence: 'UNKNOWN',
    attribution_evidence: { method: 'document_warning', value },
    review_required: false,
  };
}

function documentDefaultInfo(sourceFile, headingPath, text) {
  const major = majorSection(headingPath);

  if (sourceFile === 'Bible_Deep_Dive_Master_Notes.md') {
    if (Number.isFinite(major) && major >= 0 && major <= 9) {
      return preConventionDefault('Study Notes §0–§9 explicitly described as mixed and no longer cleanly separable.');
    }
    // The document's own provenance note promises everything past §9 is
    // marked. Unmarked content here is a broken promise, not evidence of
    // authorship — it must not be silently assumed to be the user's words.
    return reviewRequired('Study Notes provenance says everything from the audit sections onward is marked; this passage carries no marker, so authorship cannot be assumed.');
  }

  if (sourceFile === 'Field_Guide_Conversation_Reference.md') {
    if (major === 7) {
      return userDocumentDefault('Observations provenance explicitly states the fieldwork observations at §7 are the user\'s.');
    }
    if (Number.isFinite(major) && major >= 1 && major <= 17) {
      return preConventionDefault('Observations §1–§17 explicitly described as genuinely mixed and no longer cleanly separable, except §7 stated exception. (§8 method and §19 timeline moved to Method_and_Reference.md on 10 Aug 2026.)');
    }
    return reviewRequired('Observations provenance does not deterministically assign this section to one speaker, and it falls outside the declared §1–17 pre-convention span.');
  }

  if (sourceFile === 'Glossary.md') {
    return claudeDocumentDefault('Glossary provenance explicitly states: Written by Claude; plain-English definitions of standard field terms.');
  }

  if (sourceFile === 'Historical_Framework.md') {
    return claudeDocumentDefault('Historical Framework provenance explicitly states: Written by Claude; nothing here is the user\'s prior work.');
  }

  if (sourceFile === 'Method_and_Reference.md') {
    return claudeDocumentDefault('Method & Reference provenance explicitly states the survey method and timeline are Claude compilations from named sources, moved verbatim out of Observations §8/§19 on 10 Aug 2026.');
  }

  if (sourceFile === 'Sources_and_Primary_Texts.md') {
    if (/^what it says\s*\./i.test(text)) {
      return {
        provenance_type: PROVENANCE.SOURCE,
        representation_type: 'PARAPHRASE',
        speaker: null,
        attribution_confidence: 'PROVEN',
        attribution_evidence: { method: 'document_provenance', value: 'Sources document explicitly states what each source says is documented.' },
        review_required: false,
      };
    }
    return claudeDocumentDefault('Sources & Primary Texts provenance explicitly states the document was written by Claude; interpretation of what sources establish is Claude\'s reading unless separately marked.');
  }

  if (sourceFile === 'The_Other_Side.md') {
    return claudeDocumentDefault('The Strongest Case provenance explicitly states: Written by Claude; rankings/judgments are Claude\'s where marked.');
  }

  if (sourceFile === 'Translations.md') {
    return claudeDocumentDefault('Translations provenance explicitly states: Written by Claude, verified by search.');
  }

  return null;
}

export function parseMarkdown({ sourceFile, content, existingIds = null }) {
  if (!sourceFile || typeof sourceFile !== 'string') throw new TypeError('sourceFile is required');
  if (typeof content !== 'string') throw new TypeError('content must be a string');

  const lines = content.replace(/\r\n?/g, '\n').split('\n');
  const headingPath = [];
  const records = [];
  const warnings = [];
  const auditTitles = new Map();
  let paragraph = [];
  let ordinal = 0;
  let currentAuditId = null;

  const flush = () => {
    if (!paragraph.length) return;
    const rawText = paragraph.join('\n').trim();
    paragraph = [];
    if (!rawText || /^---+$/.test(rawText)) return;

    ordinal += 1;
    const explicitMarkerAttribution = markerInfo(rawText);
    const cleanedText = cleanInlineMarkdown(rawText);
    const text = explicitMarkerAttribution?.attribution_evidence.method === 'multiple_explicit_markers'
      ? cleanedText
      : cleanedText.replace(/⟨(?:YOURS|INFERENCE|DOCUMENTED)(?:\s*—[^⟩]*)?⟩/gi, '').trim();
    if (!text) return;

    const inAudit = Boolean(currentAuditId);
    const recordType = classifyRecordType(text, headingPath, inAudit);
    let attribution = explicitMarkerAttribution;

    if (!attribution && inAudit) {
      attribution = {
        provenance_type: PROVENANCE.SOURCE,
        representation_type: 'PARAPHRASE',
        speaker: null,
        attribution_confidence: 'CONTEXTUAL',
        attribution_evidence: { method: 'audit_body_rule', value: 'Unmarked audit-body claim; document provenance rule says unmarked audit claims are documented.' },
        review_required: false,
      };
    }

    if (!attribution) attribution = documentDefaultInfo(sourceFile, headingPath, text);

    if (!attribution) {
      attribution = {
        provenance_type: PROVENANCE.REVIEW_REQUIRED,
        representation_type: 'VERBATIM',
        speaker: null,
        attribution_confidence: 'UNKNOWN',
        attribution_evidence: { method: 'none', value: 'No deterministic provenance marker or applicable source rule.' },
        review_required: true,
      };
    }

    if (attribution.provenance_type === PROVENANCE.MY_WORDS && recordType === 'QUESTION') {
      attribution = { ...attribution, provenance_type: PROVENANCE.MY_QUESTION };
    }
    if (attribution.provenance_type === PROVENANCE.MY_WORDS && recordType === 'POSITION') {
      attribution = { ...attribution, provenance_type: PROVENANCE.MY_POSITION };
    }

    const id = stableId(sourceFile, headingPath, ordinal, rawText, existingIds);
    const record = {
      id,
      text,
      raw_text: rawText,
      provenance_type: attribution.provenance_type,
      representation_type: attribution.representation_type,
      speaker: attribution.speaker,
      topics: headingPath.filter(Boolean),
      subtopics: [],
      record_type: recordType,
      status: null,
      position_status: null,
      original_date: null,
      source_file: sourceFile,
      source_section: headingPath.filter(Boolean).join(' > ') || null,
      source_reference: `paragraph:${ordinal}`,
      parent_id: currentAuditId,
      related_ids: [],
      tags: [],
      citation: null,
      attribution_confidence: attribution.attribution_confidence,
      attribution_evidence: attribution.attribution_evidence,
      review_required: attribution.review_required,
      parser_version: PARSER_VERSION,
    };

    if (recordType === 'AUDIT_STATUS') record.status = text.replace(/^status\s*:\s*/i, '').trim();
    if (recordType === 'QUESTION') record.status = 'OPEN';
    records.push(record);
  };

  for (const line of lines) {
    const heading = line.match(/^(#{1,6})\s+(.+?)\s*$/);
    if (heading) {
      flush();
      const level = heading[1].length;
      const title = cleanInlineMarkdown(heading[2]);
      headingPath.splice(level - 1);
      headingPath[level - 1] = title;

      const auditMatch = title.match(/^⚑\s*AUDIT\s*[—-]\s*(.+)$/i);
      if (auditMatch) {
        currentAuditId = `audit_${crypto.createHash('sha256').update(`${sourceFile}\u0000${headingPath.filter(Boolean).join(' > ')}`).digest('hex').slice(0, 20)}`;
        auditTitles.set(currentAuditId, auditMatch[1].trim());
      } else if (level <= 3) {
        currentAuditId = null;
      }
      continue;
    }

    if (!line.trim()) {
      flush();
      continue;
    }

    paragraph.push(line);
  }
  flush();

  const auditGroups = new Map();
  for (const record of records) {
    if (!record.parent_id) continue;
    if (!auditGroups.has(record.parent_id)) auditGroups.set(record.parent_id, []);
    auditGroups.get(record.parent_id).push(record);
  }

  for (const [auditId, group] of auditGroups) {
    const original = group.find((r) => r.record_type === 'CLAIM');
    const correction = group.find((r) => r.record_type === 'CORRECTION');
    const status = group.find((r) => r.record_type === 'AUDIT_STATUS');
    if (original && correction) {
      original.related_ids.push(correction.id);
      correction.related_ids.push(original.id);
    }
    if (status && correction) {
      status.related_ids.push(correction.id);
      correction.related_ids.push(status.id);
    }
    const deliberateNewEntry = original
      && /^as recorded\s*:\s*not previously\b/i.test(original.text)
      && status
      && /^new entry\b/i.test(status.status || '');
    if ((!original || !correction) && !deliberateNewEntry) {
      warnings.push({
        code: 'INCOMPLETE_AUDIT_CHAIN',
        audit_id: auditId,
        title: auditTitles.get(auditId) ?? null,
        message: 'Audit block does not contain both AS RECORDED and CORRECTED records.',
      });
    }
  }

  return { sourceFile, parserVersion: PARSER_VERSION, records, warnings };
}
