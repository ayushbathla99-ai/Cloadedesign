"""Copy exported HTML pages and make every internal URL relative (used by preview-export.sh).

Each page gets a <base href> pointing at the preview root, so the same root-relative paths
("nx/...", "about.html") work from any depth, including chunk URLs built at runtime.
"""
import os
import re
import sys

src, dst = sys.argv[1], sys.argv[2]

SCRIPT = """<script>(function(){function map(h){var m=h.match(/^([^#?]*)(.*)$/),p=m[1].replace(/\\/$/,"");return (p===""?"index":p.slice(1))+".html"+m[2];}
window.addEventListener("click",function(e){if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey)return;var a=e.target.closest&&e.target.closest("a[href]");if(!a)return;var h=a.getAttribute("href");if(/^[a-z]+:/i.test(h))return;e.preventDefault();e.stopPropagation();
if(h.charAt(0)==="#"){var t=document.getElementById(h.slice(1));if(t){t.scrollIntoView({behavior:"smooth"});history.replaceState(null,"",location.pathname+h);}return;}
location.href=new URL(h.charAt(0)==="/"?map(h):h,document.baseURI).href;},true);})();</script>"""

# runtime chunk paths inside JS/CSS → relative to <base>
for root, _, files in os.walk(os.path.join(dst, "nx")):
    for f in files:
        if f.endswith((".js", ".css")):
            p = os.path.join(root, f)
            s = open(p, encoding="utf-8").read()
            if "/_next/" in s:
                open(p, "w", encoding="utf-8").write(s.replace("/_next/", "nx/"))

for root, _, files in os.walk(src):
    for f in files:
        if not f.endswith(".html") or f in ("404.html", "_not-found.html"):
            continue
        rel = os.path.relpath(os.path.join(root, f), src)
        prefix = "../" * rel.count(os.sep) or "./"
        html = open(os.path.join(root, f), encoding="utf-8").read()
        html = html.replace("/_next/", "nx/")

        def fix(m):
            path, rest = m.group(1), m.group(2) or ""
            return f'href="{"index" if path == "" else path}.html{rest}"'

        html = re.sub(r'href="/((?!nx/)[a-z0-9\-/]*?)/?(#[^"]*)?"', fix, html)
        html = html.replace('href="/favicon.ico', 'href="favicon.ico')
        html = html.replace("<head>", f'<head><base href="{prefix}">' + SCRIPT, 1)
        out = os.path.join(dst, rel)
        os.makedirs(os.path.dirname(out), exist_ok=True)
        open(out, "w", encoding="utf-8").write(html)
