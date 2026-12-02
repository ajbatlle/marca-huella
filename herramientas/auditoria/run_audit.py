import json, os, re, subprocess, html
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "caso-de-estudio")
CH = os.environ.get("CHROME", r"C:\Program Files\Google\Chrome\Application\chrome.exe")
AQUI = os.path.dirname(os.path.abspath(__file__))
js = open(os.path.join(AQUI, "audit.js"), encoding="utf8").read()
SCALES = {"slides": ([13,16,20,26,32,40,50,62,78,98,122,152,190,238], 12.5), "posts": ([13,16,20,26,32,40,50,62,78,98,122,152,190,238,298], 12.5),
          "brochure": ([11,14,17,22,27,34,42,53,66,83,104,130,162,203,253], 10.5)}
JOBS = [("layouts/layouts.html", ".s", 72, True), ("real/real.html", ".s", 72, True), ("brochure/brochure.html", ".p", 56, False),
        ("posts/posts.html", ".po", 43.2, False), ("posts/carruseles.html", ".po", 43.2, False)]
res = {}
for f, sel, m, cols in JOBS:
    kind = 'brochure' if 'brochure' in f else 'posts' if f.startswith('posts') else 'slides'
    sc, mn = SCALES[kind]
    src = os.path.join(ROOT, f)
    if not os.path.exists(src):
        print("falta", f); continue
    tmp = os.path.join(os.path.dirname(src), "_audit_tmp.html")
    h = open(src, encoding="utf8").read()
    inj = ('<script>window.__CFG={sel:%s,m:%s,cols:%s,my:%d,scale:%s,min:%s};</script><script>window.addEventListener("load",function(){'
           '(document.fonts?document.fonts.ready:Promise.resolve()).then(function(){setTimeout(function(){%s},1500)})})</script>'
           % (json.dumps(sel), m, "true" if cols else "false", 40 if cols else 28, json.dumps(sc), mn, js))
    h = h.replace("</body>", inj + "</body>") if "</body>" in h else h + inj
    open(tmp, "w", encoding="utf8").write(h)
    ud = os.path.join(AQUI, "ud_" + re.sub(r"\W", "", f))
    r = subprocess.run([CH, "--headless=new", "--disable-gpu", "--dump-dom", "--virtual-time-budget=15000",
                        f"--user-data-dir={ud}", "--window-size=1500,2000", "file:///" + tmp.replace("\\", "/")],
                       capture_output=True, text=True, encoding="utf8", errors="replace")
    os.remove(tmp)
    m2 = re.search(r'<pre id="__audit">(.*?)</pre>', r.stdout, re.S)
    if not m2:
        print("sin resultado", f, r.stderr[-200:]); continue
    res[f] = json.loads(html.unescape(m2.group(1)))
json.dump(res, open(os.path.join(AQUI, "audit.json"), "w", encoding="utf8"), ensure_ascii=False, indent=1)
print({k: len(v) for k, v in res.items()})
