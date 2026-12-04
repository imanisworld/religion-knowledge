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
    def test_markdown_url_delimiter(self):
        self.assertEqual(audit.clean_url("https://example.org/work_(edition))."),"https://example.org/work_(edition)")

if __name__=="__main__":
    unittest.main()
