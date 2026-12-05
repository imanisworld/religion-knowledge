import importlib.util
import pathlib
import tempfile
import unittest
from unittest.mock import patch
spec=importlib.util.spec_from_file_location("audit",pathlib.Path(__file__).with_name("audit-site-quality.py"))
audit=importlib.util.module_from_spec(spec)
spec.loader.exec_module(audit)

class QualityTest(unittest.TestCase):
    def test_visible_copy_and_archives(self):
        findings=[]; links=[]
        page=audit.Page("reader.html",lambda *args:links.append(args),findings)
        page.feed('<p>This is not a rule. It is an inference.</p><details class="audit"><p>This is not X. It is Y.</p><a href="https://example.org/a?x=1&amp;y=2">archive source</a></details><blockquote><p>This is not X. It is Y.</p></blockquote><p>**Reference: ** text</p><script>const x=\'<a href="https://example.org/fake">\';</script>')
        page.finish()
        self.assertEqual([x["rule"] for x in findings],["formulaic-contrast","literal-markdown-label"])
        self.assertEqual(links[0][0],"https://example.org/a?x=1&y=2")
        self.assertEqual(len(links),1)
    def test_block_nonpublic_dns_and_credentials(self):
        with patch.object(audit.socket,"getaddrinfo",return_value=[(2,1,6,"",("127.0.0.1",80))]):
            with self.assertRaises(ValueError):
                audit.safe_target("http://example.org/")
        with self.assertRaises(ValueError):
            audit.safe_target("https://user:pass@example.org/")
    def test_redirects_and_missing_status(self):
        with patch.object(audit,"request_once",side_effect=[(302,"/next"),(404,None),(404,None)]) as req:
            result=audit.verify("https://example.org/start#section")
            self.assertEqual(result["result"],"missing-candidate")
            self.assertEqual(req.call_args_list[-1].args,("https://example.org/next","GET"))
        with patch.object(audit,"request_once",return_value=(403,None)):
            self.assertEqual(audit.verify("https://example.org")["result"],"restricted-or-rate-limited")
    def test_review_register_retains_results_and_rechecks_changed_findings(self):
        import json
        with tempfile.TemporaryDirectory() as tmp:
            file=pathlib.Path(tmp)/"review.json"
            file.write_text(json.dumps({"schemaVersion":1,"editorial":[{"id":"known","status":"retain-quotation","reason":"quote","reviewedOn":"2026-12-04"}],"links":[{"url":"https://example.org/a","status":"independent-access","reason":"prior access","reviewedOn":"2026-12-04"}]}))
            report={"editorial":[{"id":"known"},{"id":"changed"}],"network":[{"url":"https://example.org/a","result":"missing-candidate"}]}
            audit.attach_review_register(report,file)
            self.assertEqual(report["editorialReviewCounts"],{"retain-quotation":1,"unreviewed":1})
            self.assertEqual(report["network"][0]["result"],"missing-candidate")
            self.assertEqual(report["network"][0]["priorReview"]["status"],"independent-access")
    def test_markdown_url_delimiter(self):
        self.assertEqual(audit.clean_url("https://example.org/work_(edition))."),"https://example.org/work_(edition)")
        self.assertEqual(audit.clean_url("https://bible.usccb.org/bible/1corinthians/15)**"),"https://bible.usccb.org/bible/1corinthians/15")
        self.assertEqual(audit.clean_url("https://example.org/work_(edition))**"),"https://example.org/work_(edition)")

    def test_citation_tool_markup_and_valid_cite(self):
        from citation_markup import inspect
        for value in ['<cite index="9-1">copied text</cite>',
                      '&lt;cite index=&quot;9-1&quot;&gt;copy&lt;/cite&gt;',
                      '(cite index="9-1">unfinished',
                      '<CITE\n INDEX="9-1">copy</CITE>',
                      r'<cite index=\"9-1\">serialized</cite>']:
            self.assertEqual(len(inspect(value,"page.html")),1,value)
        self.assertEqual(inspect('<cite>Book</cite><cite data-index="1">Source</cite><cite title="index=1">Title</cite>',"page.html"),[])
        self.assertEqual(len(inspect('<cite index="1-1">x<cite index="2-1">y</cite>',"page.html")),2)

    def test_citation_markup_baseline_and_release_gate(self):
        from citation_markup import inspect, evaluate
        original = '<cite index="1-1">legacy</cite>'
        findings=inspect(original,"legacy.html")
        allowance=[{"file":"legacy.html","fingerprint":findings[0]["fingerprint"],"count":1}]
        self.assertTrue(evaluate(findings,allowance)["passed"])
        self.assertFalse(evaluate(findings,allowance,strict=True)["passed"])
        self.assertFalse(evaluate(inspect(original*2,"legacy.html"),allowance)["passed"])
        self.assertFalse(evaluate(inspect(original.replace("legacy","changed"),"legacy.html"),allowance)["passed"])
        self.assertFalse(evaluate(inspect(original,"new.html"),allowance)["passed"])
        self.assertFalse(evaluate([],allowance)["passed"]) # Remove stale allowance with correction.
        self.assertTrue(evaluate([],[],strict=True)["passed"])
        with self.assertRaises(ValueError):
            evaluate(findings,allowance*2)

    def test_citation_markup_public_files(self):
        from citation_markup import scan_public
        with tempfile.TemporaryDirectory() as tmp:
            root=pathlib.Path(tmp)
            for name in ["page.html","source.md","search-index.json","records.js"]:
                (root/name).write_text('<cite index="1-1">leak</cite>',encoding="utf-8")
            (root/"private.txt").write_text('<cite index="1-1">not scanned</cite>',encoding="utf-8")
            self.assertEqual({x["file"] for x in scan_public(root)},{"page.html","source.md","search-index.json","records.js"})

if __name__=="__main__":
    unittest.main()
