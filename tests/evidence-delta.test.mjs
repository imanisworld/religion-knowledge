import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {validateEvidenceDelta,hasPublicLocation} from '../scripts/validate-evidence-delta.mjs';
const cases=[
  [
    "valid new",
    [],
    [
      {
        "claim_id": "TR-TEST-001",
        "claim_text": "The publisher announced a revision.",
        "claim_type": "historical_date_event",
        "status": "verified",
        "confidence": "high",
        "last_verified": "2026-12-04",
        "primary_sources": [
          {
            "source": "Publisher announcement",
            "locator": "Section 2"
          }
        ],
        "public_locations": [
          {
            "file": "translations.html",
            "anchor": "#s4"
          }
        ],
        "evidence_review": {
          "attribution": "source_report",
          "scope": "Only the publisher announcement",
          "limitations": "No print-edition inventory",
          "competing_views": "Editorial motivation is not established",
          "reviewer": "bounded source review",
          "sources": [
            {
              "kind": "primary",
              "index": 0,
              "access": "passage",
              "supports_claim": true,
              "checked_scope": "Section 2 of statement"
            }
          ]
        }
      }
    ],
    true,
    0
  ],
  [
    "unchanged legacy",
    [
      {
        "claim_id": "TR-TEST-001",
        "claim_text": "The publisher announced a revision.",
        "claim_type": "historical_date_event",
        "status": "verified",
        "confidence": "high",
        "last_verified": "2026-12-04",
        "primary_sources": [
          {
            "source": "Publisher announcement",
            "locator": "Section 2"
          }
        ],
        "public_locations": [
          {
            "file": "translations.html",
            "anchor": "#s4"
          }
        ]
      }
    ],
    [
      {
        "claim_id": "TR-TEST-001",
        "claim_text": "The publisher announced a revision.",
        "claim_type": "historical_date_event",
        "status": "verified",
        "confidence": "high",
        "last_verified": "2026-12-04",
        "primary_sources": [
          {
            "source": "Publisher announcement",
            "locator": "Section 2"
          }
        ],
        "public_locations": [
          {
            "file": "translations.html",
            "anchor": "#s4"
          }
        ]
      }
    ],
    true,
    0
  ],
  [
    "changed legacy missing review",
    [
      {
        "claim_id": "TR-TEST-001",
        "claim_text": "The publisher announced a revision.",
        "claim_type": "historical_date_event",
        "status": "verified",
        "confidence": "high",
        "last_verified": "2026-12-04",
        "primary_sources": [
          {
            "source": "Publisher announcement",
            "locator": "Section 2"
          }
        ],
        "public_locations": [
          {
            "file": "translations.html",
            "anchor": "#s4"
          }
        ]
      }
    ],
    [
      {
        "claim_id": "TR-TEST-001",
        "claim_text": "A different assertion",
        "claim_type": "historical_date_event",
        "status": "verified",
        "confidence": "high",
        "last_verified": "2026-12-04",
        "primary_sources": [
          {
            "source": "Publisher announcement",
            "locator": "Section 2"
          }
        ],
        "public_locations": [
          {
            "file": "translations.html",
            "anchor": "#s4"
          }
        ]
      }
    ],
    true,
    1
  ],
  [
    "search-only support",
    [],
    [
      {
        "claim_id": "TR-TEST-001",
        "claim_text": "The publisher announced a revision.",
        "claim_type": "historical_date_event",
        "status": "verified",
        "confidence": "high",
        "last_verified": "2026-12-04",
        "primary_sources": [
          {
            "source": "Publisher announcement",
            "locator": "Section 2"
          }
        ],
        "public_locations": [
          {
            "file": "translations.html",
            "anchor": "#s4"
          }
        ],
        "evidence_review": {
          "attribution": "source_report",
          "scope": "Only the publisher announcement",
          "limitations": "No print-edition inventory",
          "competing_views": "Editorial motivation is not established",
          "reviewer": "bounded source review",
          "sources": [
            {
              "kind": "primary",
              "index": 0,
              "access": "search_excerpt",
              "supports_claim": true,
              "checked_scope": "Section 2 of statement"
            }
          ]
        }
      }
    ],
    true,
    1
  ],
  [
    "bad date",
    [],
    [
      {
        "claim_id": "TR-TEST-001",
        "claim_text": "The publisher announced a revision.",
        "claim_type": "historical_date_event",
        "status": "verified",
        "confidence": "high",
        "last_verified": "2026-02-30",
        "primary_sources": [
          {
            "source": "Publisher announcement",
            "locator": "Section 2"
          }
        ],
        "public_locations": [
          {
            "file": "translations.html",
            "anchor": "#s4"
          }
        ],
        "evidence_review": {
          "attribution": "source_report",
          "scope": "Only the publisher announcement",
          "limitations": "No print-edition inventory",
          "competing_views": "Editorial motivation is not established",
          "reviewer": "bounded source review",
          "sources": [
            {
              "kind": "primary",
              "index": 0,
              "access": "passage",
              "supports_claim": true,
              "checked_scope": "Section 2 of statement"
            }
          ]
        }
      }
    ],
    true,
    1
  ],
  [
    "missing anchor",
    [],
    [
      {
        "claim_id": "TR-TEST-001",
        "claim_text": "The publisher announced a revision.",
        "claim_type": "historical_date_event",
        "status": "verified",
        "confidence": "high",
        "last_verified": "2026-12-04",
        "primary_sources": [
          {
            "source": "Publisher announcement",
            "locator": "Section 2"
          }
        ],
        "public_locations": [
          {
            "file": "translations.html",
            "anchor": "#s4"
          }
        ],
        "evidence_review": {
          "attribution": "source_report",
          "scope": "Only the publisher announcement",
          "limitations": "No print-edition inventory",
          "competing_views": "Editorial motivation is not established",
          "reviewer": "bounded source review",
          "sources": [
            {
              "kind": "primary",
              "index": 0,
              "access": "passage",
              "supports_claim": true,
              "checked_scope": "Section 2 of statement"
            }
          ]
        }
      }
    ],
    false,
    1
  ],
  [
    "removed legacy",
    [
      {
        "claim_id": "TR-TEST-001",
        "claim_text": "The publisher announced a revision.",
        "claim_type": "historical_date_event",
        "status": "verified",
        "confidence": "high",
        "last_verified": "2026-12-04",
        "primary_sources": [
          {
            "source": "Publisher announcement",
            "locator": "Section 2"
          }
        ],
        "public_locations": [
          {
            "file": "translations.html",
            "anchor": "#s4"
          }
        ],
        "evidence_review": {
          "attribution": "source_report",
          "scope": "Only the publisher announcement",
          "limitations": "No print-edition inventory",
          "competing_views": "Editorial motivation is not established",
          "reviewer": "bounded source review",
          "sources": [
            {
              "kind": "primary",
              "index": 0,
              "access": "passage",
              "supports_claim": true,
              "checked_scope": "Section 2 of statement"
            }
          ]
        }
      }
    ],
    [],
    true,
    1
  ],
  [
    "duplicate",
    [],
    [
      {
        "claim_id": "TR-TEST-001",
        "claim_text": "The publisher announced a revision.",
        "claim_type": "historical_date_event",
        "status": "verified",
        "confidence": "high",
        "last_verified": "2026-12-04",
        "primary_sources": [
          {
            "source": "Publisher announcement",
            "locator": "Section 2"
          }
        ],
        "public_locations": [
          {
            "file": "translations.html",
            "anchor": "#s4"
          }
        ],
        "evidence_review": {
          "attribution": "source_report",
          "scope": "Only the publisher announcement",
          "limitations": "No print-edition inventory",
          "competing_views": "Editorial motivation is not established",
          "reviewer": "bounded source review",
          "sources": [
            {
              "kind": "primary",
              "index": 0,
              "access": "passage",
              "supports_claim": true,
              "checked_scope": "Section 2 of statement"
            }
          ]
        }
      },
      {
        "claim_id": "TR-TEST-001",
        "claim_text": "The publisher announced a revision.",
        "claim_type": "historical_date_event",
        "status": "verified",
        "confidence": "high",
        "last_verified": "2026-12-04",
        "primary_sources": [
          {
            "source": "Publisher announcement",
            "locator": "Section 2"
          }
        ],
        "public_locations": [
          {
            "file": "translations.html",
            "anchor": "#s4"
          }
        ],
        "evidence_review": {
          "attribution": "source_report",
          "scope": "Only the publisher announcement",
          "limitations": "No print-edition inventory",
          "competing_views": "Editorial motivation is not established",
          "reviewer": "bounded source review",
          "sources": [
            {
              "kind": "primary",
              "index": 0,
              "access": "passage",
              "supports_claim": true,
              "checked_scope": "Section 2 of statement"
            }
          ]
        }
      }
    ],
    true,
    1
  ],
  [
    "abstract-only verified",
    [],
    [
      {
        "claim_id": "TR-TEST-001",
        "claim_text": "The publisher announced a revision.",
        "claim_type": "historical_date_event",
        "status": "verified",
        "confidence": "high",
        "last_verified": "2026-12-04",
        "primary_sources": [
          {
            "source": "Publisher announcement",
            "locator": "Section 2"
          }
        ],
        "public_locations": [
          {
            "file": "translations.html",
            "anchor": "#s4"
          }
        ],
        "evidence_review": {
          "attribution": "source_report",
          "scope": "Only the publisher announcement",
          "limitations": "No print-edition inventory",
          "competing_views": "Editorial motivation is not established",
          "reviewer": "bounded source review",
          "sources": [
            {
              "kind": "primary",
              "index": 0,
              "access": "abstract",
              "supports_claim": true,
              "checked_scope": "Section 2 of statement"
            }
          ]
        }
      }
    ],
    true,
    1
  ],
  [
    "bounded abstract report",
    [],
    [
      {
        "claim_id": "TR-TEST-001",
        "claim_text": "The publisher announced a revision.",
        "claim_type": "historical_date_event",
        "status": "verified_with_qualification",
        "confidence": "high",
        "last_verified": "2026-12-04",
        "primary_sources": [
          {
            "source": "Publisher announcement",
            "locator": "Section 2"
          }
        ],
        "public_locations": [
          {
            "file": "translations.html",
            "anchor": "#s4"
          }
        ],
        "evidence_review": {
          "attribution": "source_report",
          "scope": "Only the publisher announcement",
          "limitations": "No print-edition inventory",
          "competing_views": "Editorial motivation is not established",
          "reviewer": "bounded source review",
          "sources": [
            {
              "kind": "primary",
              "index": 0,
              "access": "abstract",
              "supports_claim": true,
              "checked_scope": "Section 2 of statement"
            }
          ]
        }
      }
    ],
    true,
    0
  ],
  [
    "missing source access",
    [],
    [
      {
        "claim_id": "TR-TEST-001",
        "claim_text": "The publisher announced a revision.",
        "claim_type": "historical_date_event",
        "status": "verified",
        "confidence": "high",
        "last_verified": "2026-12-04",
        "primary_sources": [
          {
            "source": "Publisher announcement",
            "locator": "Section 2"
          }
        ],
        "public_locations": [
          {
            "file": "translations.html",
            "anchor": "#s4"
          }
        ],
        "evidence_review": {
          "attribution": "source_report",
          "scope": "Only the publisher announcement",
          "limitations": "No print-edition inventory",
          "competing_views": "Editorial motivation is not established",
          "reviewer": "bounded source review",
          "sources": []
        }
      }
    ],
    true,
    1
  ],
  [
    "reflection falsely verified",
    [],
    [
      {
        "claim_id": "TR-TEST-001",
        "claim_text": "The publisher announced a revision.",
        "claim_type": "historical_date_event",
        "status": "verified",
        "confidence": "high",
        "last_verified": "2026-12-04",
        "primary_sources": [
          {
            "source": "Publisher announcement",
            "locator": "Section 2"
          }
        ],
        "public_locations": [
          {
            "file": "translations.html",
            "anchor": "#s4"
          }
        ],
        "evidence_review": {
          "attribution": "owner_reflection",
          "scope": "Only the publisher announcement",
          "limitations": "No print-edition inventory",
          "competing_views": "Editorial motivation is not established",
          "reviewer": "bounded source review",
          "sources": [
            {
              "kind": "primary",
              "index": 0,
              "access": "passage",
              "supports_claim": true,
              "checked_scope": "Section 2 of statement"
            }
          ]
        }
      }
    ],
    true,
    1
  ],
  [
    "missing competing view",
    [],
    [
      {
        "claim_id": "TR-TEST-001",
        "claim_text": "The publisher announced a revision.",
        "claim_type": "historical_date_event",
        "status": "verified",
        "confidence": "high",
        "last_verified": "2026-12-04",
        "primary_sources": [
          {
            "source": "Publisher announcement",
            "locator": "Section 2"
          }
        ],
        "public_locations": [
          {
            "file": "translations.html",
            "anchor": "#s4"
          }
        ],
        "evidence_review": {
          "attribution": "source_report",
          "scope": "Only the publisher announcement",
          "limitations": "No print-edition inventory",
          "competing_views": "",
          "reviewer": "bounded source review",
          "sources": [
            {
              "kind": "primary",
              "index": 0,
              "access": "passage",
              "supports_claim": true,
              "checked_scope": "Section 2 of statement"
            }
          ]
        }
      }
    ],
    true,
    1
  ],
  [
    "duplicate source access",
    [],
    [
      {
        "claim_id": "TR-TEST-001",
        "claim_text": "The publisher announced a revision.",
        "claim_type": "historical_date_event",
        "status": "verified",
        "confidence": "high",
        "last_verified": "2026-12-04",
        "primary_sources": [
          {
            "source": "Publisher announcement",
            "locator": "Section 2"
          }
        ],
        "public_locations": [
          {
            "file": "translations.html",
            "anchor": "#s4"
          }
        ],
        "evidence_review": {
          "attribution": "source_report",
          "scope": "Only the publisher announcement",
          "limitations": "No print-edition inventory",
          "competing_views": "Editorial motivation is not established",
          "reviewer": "bounded source review",
          "sources": [
            {
              "kind": "primary",
              "index": 0,
              "access": "passage",
              "supports_claim": true,
              "checked_scope": "Section 2 of statement"
            },
            {
              "kind": "primary",
              "index": 0,
              "access": "passage",
              "supports_claim": true,
              "checked_scope": "Section 2 of statement"
            }
          ]
        }
      }
    ],
    true,
    1
  ]
];
for(const [name,b,c,ok,fail] of cases)test(name,()=>assert.equal(Boolean(validateEvidenceDelta(b,c,()=>ok).errors.length),Boolean(fail)));
test('real location checks: html id, Markdown heading, JSON record, missing anchor and traversal',()=>{const root=mkdtempSync(path.join(os.tmpdir(),'claim-locations-'));try{writeFileSync(path.join(root,'page.html'),'<h2 id="s4">Example</h2>');writeFileSync(path.join(root,'page.md'),'## 4. Claim — Evidence\n## Same\n## Same\n');writeFileSync(path.join(root,'records.json'),JSON.stringify([{id:'TEST-001'}]));assert.equal(hasPublicLocation({file:'page.html',anchor:'#s4'},root),true);assert.equal(hasPublicLocation({file:'page.md',anchor:'#4-claim--evidence'},root),true);assert.equal(hasPublicLocation({file:'page.md',anchor:'#same-1'},root),true);assert.equal(hasPublicLocation({file:'records.json',anchor:'TEST-001'},root),true);assert.equal(hasPublicLocation({file:'page.html',anchor:'#missing'},root),false);assert.equal(hasPublicLocation({file:'../page.html',anchor:'#s4'},root),false)}finally{rmSync(root,{recursive:true,force:true})}});
