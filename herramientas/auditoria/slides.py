"""Renderiza cada lámina de una fuente HTML del caso con Chrome headless.
uso: python slides.py <archivo.html relativo al caso> <selector> <ancho> <alto> <prefijo salida> [indices]"""
import os, subprocess, sys
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "caso-de-estudio")
CH = os.environ.get("CHROME", r"C:\Program Files\Google\Chrome\Application\chrome.exe")
AQUI = os.path.dirname(os.path.abspath(__file__))
SALIDA = os.path.join(AQUI, "slides")
os.makedirs(SALIDA, exist_ok=True)



SNAP_JS = """
var SC={slides:[13,16,20,26,32,40,50,62,78,98,122,152,190,238],brochure:[11,14,17,22,27,34,42,53,66,83,104,130,162],posts:[13,16,20,26,32,40,50,62,78,98,122,152,190,238,298]}[%r];
document.querySelectorAll('%s *').forEach(function(E){
  var has=[].some.call(E.childNodes,function(n){return n.nodeType===3&&n.textContent.trim()});
  if(!has)return; var cs=getComputedStyle(E); if(/Material/.test(cs.fontFamily))return;
  var fs=parseFloat(cs.fontSize); if(fs<=12.5)return; var best=SC.reduce(function(a,b){return Math.abs(b-fs)<Math.abs(a-fs)?b:a});
  var lh=cs.lineHeight, ratio=lh==='normal'?1.2:parseFloat(lh)/fs;
  E.style.fontSize=best+'px'; E.style.lineHeight=(ratio.toFixed(3));
});
"""


def render(f, sel, w, h, pref, idxs):
    src = os.path.join(ROOT, f)
    html = open(src, encoding="utf8").read()
    for i in idxs:
        tmp = os.path.join(os.path.dirname(src), "_slide_tmp.html")
        inj = ('<style>html,body{margin:0!important;padding:0!important;background:#fff!important}</style><script>window.addEventListener("load",function(){'
               '(document.fonts?document.fonts.ready:Promise.resolve()).then(function(){setTimeout(function(){'
               '%s var L=[].slice.call(document.querySelectorAll(%r));L.forEach(function(e,k){if(k!==%d)e.style.display="none"});'
               'var s=L[%d];if(s){s.style.margin="0";document.body.style.margin="0";}document.title="listo"},1200)})})</script>' % ((SNAP_JS % (os.environ["SNAP"], sel)) if os.environ.get("SNAP") else "", sel, i, i))
        h2 = html.replace("</body>", inj + "</body>") if "</body>" in html else html + inj
        open(tmp, "w", encoding="utf8").write(h2)
        out = os.path.join(SALIDA, f"{pref}{i + 1:02d}.png")
        if os.path.exists(out):
            os.remove(out)
        ud = os.path.join(AQUI, "ud_slide")
        subprocess.run([CH, "--headless=new", "--disable-gpu", "--hide-scrollbars", "--force-device-scale-factor="+os.environ.get("SCALE","1"), f"--user-data-dir={ud}",
                        f"--window-size={w},{h}", f"--screenshot={out}", "--virtual-time-budget=15000", "file:///" + tmp.replace("\\", "/")],
                       capture_output=True, text=True)
        os.remove(tmp)
        print(out, os.path.exists(out))


if __name__ == "__main__":
    f, sel, w, h, pref = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4]), sys.argv[5]
    n = {"layouts/layouts.html": 12, "real/real.html": 7, "brochure/brochure.html": 12}[f]
    idxs = [int(x) - 1 for x in sys.argv[6:]] if len(sys.argv) > 6 else range(n)
    render(f, sel, w, h, pref, idxs)
