#!/usr/bin/env python3
"""Repeatable public-build editorial and source-link inventory. No claim verification."""
import argparse
import concurrent.futures
import hashlib
import http.client
import ipaddress
import json
import os
import re
import socket
import ssl
import sys
from collections import defaultdict
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin, urlsplit, urldefrag
from citation_markup import check as check_citation_markup

RULES = {
    "formulaic-contrast": re.compile(r"\b(?:it|this|that|the point|the claim|the issue)\s+(?:is|was)\s+not\s+[^.!?;]{1,160}(?:[.!?;—–,]\s*(?:(?:it|this|that)\s+(?:is|was)\b|but\b)|\s+but\s+(?:it|this|that)\s+(?:is|was)\b)", re.I),
    "not-only-but-also": re.compile(r"\bnot\s+(?:only|merely|just)\b.{1,180}\bbut\s+(?:also\b|rather\b)", re.I),
    "literal-markdown-label": re.compile(r"^\s*\*\*[^*\n]{1,100}:\s+\*\*"),
}
BLOCKS = {"p", "li", "dd", "td", "h1", "h2", "h3", "h4"}
VOID = {"area","base","br","col","embed","hr","img","input","link","meta","param","source","track","wbr"}
NO_COPY = {"script","style","template","noscript","blockquote","pre","code","nav","q"}
ARCHIVE_CLASSES = {"audit","superseded-history"}
URL_RE = re.compile(r"https?://[^\s<>\"'\x60]+", re.I)


def clean_url(raw):
    raw=raw.strip().rstrip(".,;:!?")
    # Markdown link closures can be followed by emphasis delimiters.
    # Strip them only when the trailing parenthesis is unmatched.
    if re.search(r"\)\*{1,3}$", raw) and raw.count(")")>raw.count("("):
        raw=raw.rstrip("*")
    while raw.endswith(")") and raw.count(")")>raw.count("("):
        raw=raw[:-1]
    while raw.endswith("]") and raw.count("]")>raw.count("["):
        raw=raw[:-1]
    return raw


def fingerprint(page, rule, value):
    return hashlib.sha256((page+"\n"+rule+"\n"+value).encode()).hexdigest()[:20]


class Page(HTMLParser):
    def __init__(self, file, add_link, findings):
        super().__init__(convert_charrefs=True)
        self.file, self.add_link, self.findings = file, add_link, findings
        self.stack=[]
        self.blocks=[]

    def handle_starttag(self, tag, attrs):
        attrs=dict(attrs)
        classes=set((attrs.get("class") or "").split())
        parent_skip=self.stack[-1][1] if self.stack else False
        skip=parent_skip or tag in NO_COPY or bool(classes & ARCHIVE_CLASSES) or "hidden" in attrs
        inert=any(t in {"script","style","template","noscript"} for t,_,_ in self.stack)
        href=attrs.get("href") or ""
        if tag=="a" and not inert and re.match(r"^(?:https?:)?//",href,re.I):
            self.add_link("https:"+href if href.startswith("//") else href,self.file,self.getpos()[0],"html-anchor")
        if tag in VOID:
            if tag=="br" and not skip:
                self.handle_data(" ")
            return
        block={"line":self.getpos()[0],"text":[]} if tag in BLOCKS and not skip else None
        self.stack.append((tag,skip,block))

    def handle_startendtag(self, tag, attrs):
        self.handle_starttag(tag,attrs)
        if tag not in VOID:
            self.handle_endtag(tag)

    def handle_data(self, data):
        if self.stack and not self.stack[-1][1]:
            for _,_,block in reversed(self.stack):
                if block is not None:
                    block["text"].append(data)
                    break

    def handle_endtag(self, tag):
        i=next((i for i in range(len(self.stack)-1,-1,-1) if self.stack[i][0]==tag),None)
        if i is None:
            return
        for _,_,block in self.stack[i:]:
            if block:
                self.emit(block)
        del self.stack[i:]

    def emit(self, block):
        value=" ".join("".join(block["text"]).split())
        for rule, regex in RULES.items():
            if regex.search(value):
                self.findings.append({"id":fingerprint(self.file,rule,value),"file":self.file,"line":block["line"],"rule":rule,"text":value[:420]})

    def finish(self):
        self.close()
        for _,_,block in self.stack:
            if block:
                self.emit(block)
        self.stack.clear()


def inventory(root):
    links=defaultdict(set)
    findings=[]
    scanned=defaultdict(int)
    def add(raw,file,line,kind):
        url=raw.strip()
        if re.match(r"^https?://",url,re.I):
            links[url].add((file,line,kind))
    def scan_text(text,file,line,kind):
        for m in URL_RE.finditer(text):
            add(clean_url(m.group()),file,line,kind)
    def scan_json(value,file,where="$"):
        if isinstance(value,str):
            scan_text(value,file,where,"json-reference")
        elif isinstance(value,list):
            for i,v in enumerate(value):
                scan_json(v,file,f"{where}[{i}]")
        elif isinstance(value,dict):
            for k,v in value.items():
                scan_json(v,file,where+"."+k)
    for p in sorted(root.rglob("*")):
        if not p.is_file():
            continue
        name=p.relative_to(root).as_posix()
        suffix=p.suffix.lower()
        if suffix not in {".html",".md",".json"} or name in {"search-index.json","release.json"}:
            continue
        scanned[suffix]+=1
        text=p.read_text(encoding="utf-8")
        if suffix==".html":
            parser=Page(name,add,findings)
            parser.feed(text)
            parser.finish()
        elif suffix==".md":
            for i,line in enumerate(text.splitlines(),1):
                scan_text(line,name,i,"markdown-reference")
        else:
            scan_json(json.loads(text),name)
    result=[{"url":url,"locations":[{"file":f,"line":l,"kind":k} for f,l,k in sorted(loc,key=lambda x:(x[0],str(x[1]),x[2]))]} for url,loc in sorted(links.items())]
    if scanned[".html"]<17 or not result:
        raise ValueError("Incomplete site inventory: build reader site first")
    return {"schemaVersion":1,"files":dict(scanned),"editorial":findings,"links":result}


def safe_target(url):
    parsed=urlsplit(url)
    if parsed.scheme not in ("https","http") or not parsed.hostname or parsed.username or parsed.password:
        raise ValueError("unsupported URL")
    port=parsed.port or (443 if parsed.scheme=="https" else 80)
    if port!=(443 if parsed.scheme=="https" else 80):
        raise ValueError("nonstandard port")
    host=parsed.hostname.encode("idna").decode("ascii")
    answers=socket.getaddrinfo(host,port,type=socket.SOCK_STREAM)
    addresses=list(dict.fromkeys(x[4][0] for x in answers))
    if not addresses:
        raise ValueError("no address")
    for address in addresses:
        ip=ipaddress.ip_address(address)
        if not ip.is_global or ip.is_multicast:
            raise ValueError("nonpublic address")
    # Prefer IPv4; all answers were checked. Connect only to the resolved IP.
    address=next((a for a in addresses if ipaddress.ip_address(a).version==4),addresses[0])
    return parsed,host,port,address


def request_once(url, method):
    parsed,host,port,address=safe_target(url)
    target=(parsed.path or "/")+("?" + parsed.query if parsed.query else "")
    # Pin connection to the checked public IP, retain TLS hostname verification.
    conn=http.client.HTTPConnection(host,port,timeout=6)
    try:
        sock=socket.create_connection((address,port),timeout=6)
        conn.sock=sock
        if parsed.scheme=="https":
            conn.sock=ssl.create_default_context().wrap_socket(sock,server_hostname=host)
        conn.request(method,target,headers={"User-Agent":"ReligionKnowledge-link-audit/1.0","Accept":"*/*",**({"Range":"bytes=0-1023"} if method=="GET" else {})})
        response=conn.getresponse()
        return response.status,response.getheader("Location")
    finally:
        conn.close()


def verify(url):
    current=urldefrag(url)[0]
    chain=[]
    try:
        for _ in range(5):
            status,location=request_once(current,"HEAD")
            if status in (404,405,410,501):
                status,location=request_once(current,"GET")
            chain.append({"url":current,"status":status})
            if status in (301,302,303,307,308) and location:
                current=urldefrag(urljoin(current,location))[0]
                continue
            if 200<=status<300:
                result="reachable"
            elif status in (404,410):
                result="missing-candidate"
            elif status in (401,403,429,451):
                result="restricted-or-rate-limited"
            else:
                result="inconclusive-http"
            return {"result":result,"chain":chain}
        return {"result":"redirect-limit","chain":chain}
    except Exception as exc:
        return {"result":"unverified","chain":chain,"reason":type(exc).__name__+": "+str(exc)[:180]}


def attach_review_register(report, filename):
    """Keep historical dispositions visible; new or changed findings are unreviewed."""
    data=json.loads(filename.read_text(encoding="utf-8"))
    if data.get("schemaVersion")!=1:
        raise ValueError("Unsupported QA review register")
    def keyed(rows,key):
        result={}
        for row in rows:
            if row[key] in result or not row.get("reason") or not row.get("reviewedOn"):
                raise ValueError("Invalid or duplicate QA disposition: "+str(row.get(key)))
            result[row[key]]=row
        return result
    editorial=keyed(data["editorial"],"id")
    links=keyed(data["links"],"url")
    for finding in report["editorial"]:
        finding["review"]=editorial.get(finding["id"],{"status":"unreviewed"})
    for result in report.get("network",[]):
        if result["url"] in links:
            result["priorReview"]=links[result["url"]]
    report["editorialReviewCounts"]={status:sum(f["review"]["status"]==status for f in report["editorial"]) for status in sorted({f["review"]["status"] for f in report["editorial"]})}
    # Keep prior link review informational: a later network failure is still reported.
    return report


def main():
    p=argparse.ArgumentParser()
    p.add_argument("--root",default="dist/reader-site",type=Path)
    p.add_argument("--output",default="dist/site-quality.json",type=Path)
    p.add_argument("--baseline",type=Path,help="optional previous inventory for new editorial IDs")
    p.add_argument("--review-register",type=Path,default=Path("docs/ui/site-quality-review.json"))
    p.add_argument("--network",action="store_true",help="trusted dev checkout only; no claim verification")
    p.add_argument("--start",type=int,default=0)
    p.add_argument("--limit",type=int,default=300,help="0 means all remaining URLs")
    p.add_argument("--citation-baseline",type=Path,default=Path("docs/ui/citation-markup-baseline.json"))
    p.add_argument("--strict-citation-markup",action="store_true",help="require zero known or new citation-tool markup")
    args=p.parse_args()
    if args.start<0 or args.limit<0:
        p.error("start and limit must be nonnegative")
    report=inventory(args.root)
    strict_citations=(args.strict_citation_markup or os.environ.get("GITHUB_BASE_REF")=="main" or os.environ.get("GITHUB_REF")=="refs/heads/main")
    report["citationMarkup"]=check_citation_markup(args.root,args.citation_baseline,strict_citations)
    if not report["citationMarkup"]["passed"]:
        args.output.parent.mkdir(parents=True,exist_ok=True)
        args.output.write_text(json.dumps(report,indent=2,ensure_ascii=False)+"\n",encoding="utf-8")
        print("CITATION_MARKUP_FAILED="+json.dumps(report["citationMarkup"]),file=sys.stderr)
        raise SystemExit("Unexpected citation-tool markup or stale allowance; correct source and regenerate, prune only verified resolved allowances.")
    print("CITATION_MARKUP_CHECK="+json.dumps({"total":report["citationMarkup"]["total"],"strict":strict_citations,"passed":True}))
    if args.baseline:
        old=json.loads(args.baseline.read_text())
        ids={f["id"] for f in old["editorial"]}
        report["newEditorial"]=[f for f in report["editorial"] if f["id"] not in ids]
    if args.network:
        # Deduplicate URL fragments for HTTP checks; retain exact citation URLs in inventory.
        unique=sorted({urldefrag(row["url"])[0] for row in report["links"]})
        batch=unique[args.start:args.start+args.limit] if args.limit else unique[args.start:]
        results={}
        # A bounded worker pool prevents unbounded parallel requests; record completion
        # incrementally so an interrupted full audit cannot masquerade as coverage.
        args.output.parent.mkdir(parents=True,exist_ok=True)
        def save_progress():
            report["network"]=[{"url":u,**results[u]} for u in batch if u in results]
            report["networkCoverage"]={"distinctHttpTargets":len(unique),"start":args.start,"checked":len(results),"unchecked":len(unique)-len(results),"nextStart":args.start+len(results) if len(results)==len(batch) and args.start+len(results)<len(unique) else None}
            args.output.write_text(json.dumps(report,indent=2,ensure_ascii=False)+"\n",encoding="utf-8")
        save_progress()
        with concurrent.futures.ThreadPoolExecutor(max_workers=8) as pool:
            futures={pool.submit(verify,u):u for u in batch}
            for f in concurrent.futures.as_completed(futures):
                results[futures[f]]=f.result()
                if len(results)%50==0:
                    save_progress()
        save_progress()
    if args.review_register.exists():
        attach_review_register(report,args.review_register)
    args.output.parent.mkdir(parents=True,exist_ok=True)
    args.output.write_text(json.dumps(report,indent=2,ensure_ascii=False)+"\n",encoding="utf-8")
    print("SITE_QUALITY_SUMMARY="+json.dumps({"files":report["files"],"editorialCandidates":len(report["editorial"]),"externalCitationURLs":len(report["links"]),"networkCoverage":report.get("networkCoverage"),"networkResults":{v:sum(x["result"]==v for x in report.get("network",[])) for v in sorted({x["result"] for x in report.get("network",[])})}}))
    for finding in report["editorial"]:
        print("EDITORIAL_CANDIDATE="+json.dumps(finding,ensure_ascii=False))
    if args.network:
        for entry in report["network"]:
            if entry["result"]=="missing-candidate":
                print("MISSING_LINK_CANDIDATE="+json.dumps(entry,ensure_ascii=False))
    # Candidate language and transient HTTP outcomes require review, not automatic rewriting.
    # Reachability proves neither source identity, passage support, nor permission to publish.

if __name__=="__main__":
    main()
