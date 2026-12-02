"""Ajusta los font-size de las fuentes HTML del caso al peldaño más cercano de la escala.
Los px de line-height dentro de la misma declaración se escalan en la misma proporción. No toca íconos (.ms)."""
import math, os, re, sys
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "caso-de-estudio")
SC = {
    "slides": [13, 16, 20, 26, 32, 40, 50, 62, 78, 98, 122, 152, 190, 238],
    "posts": [13, 16, 20, 26, 32, 40, 50, 62, 78, 98, 122, 152, 190, 238, 298],
    "brochure": [11, 14, 17, 22, 27, 34, 42, 53, 66, 83, 104, 130, 162, 203, 253],
}
MIN = {"slides": 12.5, "posts": 12.5, "brochure": 10.5}
FILES = {
    "layouts/layouts.html": "slides", "real/real.html": "slides", "brochure/brochure.html": "brochure",
    "posts/posts.html": "posts", "posts/carruseles.html": "posts",
}
FS = re.compile(r"font-size:\s*([0-9.]+)px")
LH = re.compile(r"line-height:\s*([0-9.]+)px")


def snap(v, scale):
    return min(scale, key=lambda s: abs(math.log(s / v)))


def fmt(x):
    return ("%.3f" % x).rstrip("0").rstrip(".")


def block(text, kind, log):
    m = FS.search(text)
    if not m or "Material" in text:
        return text
    v = float(m.group(1))
    if v <= MIN[kind]:
        return text
    n = snap(v, SC[kind])
    if abs(n - v) < 0.05:
        return text
    r = n / v
    log.append((v, n))
    text = FS.sub(lambda mm: "font-size:%spx" % fmt(snap(float(mm.group(1)), SC[kind])) if float(mm.group(1)) > MIN[kind] else mm.group(0), text)
    return LH.sub(lambda mm: "line-height:%spx" % fmt(float(mm.group(1)) * r), text)


def run(f, kind, dry=False):
    p = os.path.join(ROOT, f)
    s = open(p, encoding="utf8").read()
    log = []
    # 1) atributos style="..."; los de íconos (class="ms") se saltan
    def attr(m):
        pre = s[max(0, m.start() - 40):m.start()]
        if 'class="ms"' in pre or "ms " in pre[-12:]:
            return m.group(0)
        return 'style="' + block(m.group(1), kind, log) + '"'
    s2 = re.sub(r'style="([^"]*)"', attr, s)
    # 2) reglas CSS dentro de <style>
    def css(m):
        body = m.group(1)
        def rule(mm):
            sel = mm.group(1)
            if re.search(r"\.ms\b|\.tag\b|\.fol", sel) and ".ms" in sel:
                return mm.group(0)
            return sel + "{" + block(mm.group(2), kind, log) + "}"
        return "<style>" + re.sub(r"([^{}]+)\{([^{}]*)\}", rule, body) + "</style>"
    s2 = re.sub(r"<style>(.*?)</style>", css, s2, flags=re.S)
    if not dry:
        open(p, "w", encoding="utf8").write(s2)
    return log


if __name__ == "__main__":
    dry = "--dry" in sys.argv
    for f, k in FILES.items():
        ch = run(f, k, dry)
        print(f, len(ch), "cambios", sorted(set(ch))[:30])
