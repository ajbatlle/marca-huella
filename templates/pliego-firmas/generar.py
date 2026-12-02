#!/usr/bin/env python
"""Pliego de firmas de Huella Local (A1 apaisado, 841 x 594 mm) en SVG.

Uso:   python generar.py ejemplos/arica/datos.json   (o ejemplos/arica-compromiso/datos.json)
Deja:  salida/<id>.svg  (texto vivo en Montserrat; sus fuentes deben estar instaladas)

Todas las medidas están en puntos sobre un lienzo de 2383,94 x 1683,78 y salen del
.ai de Antonio (Escritorio, 2026-11-17). No se cambian sin que Antonio cambie el .ai.
Requiere: Pillow. Las fuentes Montserrat se buscan en la carpeta de fuentes de Windows
o en la variable de entorno MONTSERRAT_DIR.
"""
import base64, io, json, os, re, sys
from PIL import Image, ImageFont

AQUI = os.path.dirname(os.path.abspath(__file__))

# ---------- medidas del .ai ----------
W, H = 2383.94, 1683.78
AZUL, NARANJA, CARBON, GRIS = "#7A80A3", "#E28757", "#4D4E56", "#F7F8F9"
BANDA = 26.6                       # franja azul arriba y naranja abajo
MARGEN = 83.53                     # margen izquierdo y derecho de textos y logos
ANCHO_TEXTO = 2150.0               # caja de texto: de 83,53 a 2233,53
TITULO_TAM = 72.36                 # Montserrat Bold, una sola línea
TITULO_BASE = 350.96               # línea base del título
CUADRO = 52.9                      # cuadrado naranja del título (su borde inferior = línea base)
CUADRO_RADIO = 3.89                # esquinas redondeadas, como en el .ai
CUADRO_X, CUADRO_AIRE = MARGEN, 19.8
CUERPO_TAM, CUERPO_INTERLINEA = 32.0, 55.39
CUERPO_PRIMERA_BASE = 446.59       # primera línea base del cuerpo
ENC_CY, ENC_GAP, ENC_X0 = 139.9, 96.17, 83.53     # logos de arriba a la izquierda
MESA_DER, MESA_ALTO, MESA_CY = 2295.38, 122.33, 150.4   # logo de la mesa o alianza, arriba a la derecha
FRANJA_Y0, FRANJA_Y1 = 1485.5, 1671.5             # franja gris de los logos
PIE_CY = 1578.5
ILU_ANCHO, ILU_X, ILU_BASE = 2412.0, -13.32, 1512.33   # ilustración: a sangre, su borde inferior queda bajo la franja
SOMBRA = (-42.52, 1437.26, 2469.0, 272.0)
# firmas (pliego de compromiso): cuadrícula de 4 columnas sobre los márgenes del pliego (83,53 a cada lado)
FIRMA_GAP, FIRMA_RAYA = 90.0, 2.0              # entre columnas; raya azul de 2 pt
FIRMA_ESPACIO, FIRMA_ETIQUETA, FIRMA_PASO = 150.0, 52.0, 300.0   # espacio para firmar sobre la raya; alto de la etiqueta; paso entre filas
FIRMA_TAM, FIRMA_BASE, FIRMA_INTERLINEA = 26.0, 41.2, 38.5       # etiqueta Regular 26 carbón, centrada; su línea base a 41,2 bajo la raya


# ---------- utilidades ----------
def fuente(peso):
    nombre = {400: "Regular", 700: "Bold", 600: "SemiBold"}[peso]
    for d in (os.environ.get("MONTSERRAT_DIR"),
              os.path.expandvars(r"%LOCALAPPDATA%\Microsoft\Windows\Fonts"), r"C:\Windows\Fonts"):
        if d and os.path.exists(os.path.join(d, f"Montserrat-{nombre}.ttf")):
            return os.path.join(d, f"Montserrat-{nombre}.ttf")
    sys.exit(f"No encuentro Montserrat-{nombre}.ttf (define MONTSERRAT_DIR)")

_fc = {}
def medir(txt, peso, tam):
    k = (peso, tam)
    if k not in _fc:
        _fc[k] = ImageFont.truetype(fuente(peso), int(tam * 10))
    return _fc[k].getlength(txt) / 10

def esc(s):
    return s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")

def uri(ruta):
    ext = os.path.splitext(ruta)[1].lower()
    mime = {".png": "image/png", ".svg": "image/svg+xml", ".jpg": "image/jpeg"}[ext]
    return f"data:{mime};base64," + base64.b64encode(open(ruta, "rb").read()).decode()

def tam_img(ruta):
    if ruta.lower().endswith(".svg"):
        m = re.search(r'viewBox="([\d.\s-]+)"', open(ruta, encoding="utf8").read())
        _, _, w, h = [float(v) for v in m.group(1).split()]
        return w, h
    return Image.open(ruta).size

def imagen(ruta, x, y, w, h, meet=True):
    par = "xMidYMid meet" if meet else "none"
    return (f'<image x="{x:.2f}" y="{y:.2f}" width="{w:.2f}" height="{h:.2f}" '
            f'preserveAspectRatio="{par}" xlink:href="{uri(ruta)}"/>')

def a_alfa(ruta_ilu, dest):
    """Si la ilustración no trae transparencia (línea azul sobre blanco), la pasa a azul institucional con alfa."""
    im = Image.open(ruta_ilu)
    if im.mode == "RGBA":
        return ruta_ilu
    import numpy as np
    g = np.asarray(im.convert("L")).astype(float)
    al = np.clip((255 - g) / (255 - np.percentile(g, 0.5)), 0, 1)
    rgba = np.zeros(g.shape + (4,), np.uint8)
    rgba[..., 0], rgba[..., 1], rgba[..., 2], rgba[..., 3] = 0x7A, 0x80, 0xA3, (al * 255).astype(np.uint8)
    Image.fromarray(rgba, "RGBA").save(dest)
    return dest


# ---------- texto ----------
def palabras(texto, destacado):
    """**negrita** dentro del texto -> negrita carbón. Devuelve [(palabra, bold)]."""
    out, bold = [], False
    for trozo in re.split(r"(\*\*)", texto):
        if trozo == "**":
            bold = not bold
            continue
        for w in re.findall(r"\S+", trozo):
            out.append((w, bold or destacado))
    return out

def partir(texto, destacado):
    """Parte el párrafo en líneas de la caja de texto, sin dejar una palabra sola en la última línea."""
    ancho = ANCHO_TEXTO
    while True:
        lineas = _partir(texto, destacado, ancho)
        if len(lineas) < 2 or len(lineas[-1]) > 1 or ancho < ANCHO_TEXTO * 0.8:
            return lineas
        ancho -= ANCHO_TEXTO * 0.01

def _partir(texto, destacado, ancho_max):
    lineas, actual, x = [], [], 0.0
    for w, bold in palabras(texto, destacado):
        peso = 700 if bold else 400
        ancho = medir(w, peso, CUERPO_TAM)
        esp = medir(" ", 700 if actual[-1][1] else 400, CUERPO_TAM) if actual else 0
        if actual and x + esp + ancho > ancho_max:
            lineas.append(actual); actual, x, esp = [], 0.0, 0
        actual.append((((" " if esp else "") + w), bold))
        x += esp + ancho
    lineas.append(actual)
    return lineas

def tspans(linea, destacado):
    """Agrupa corridas consecutivas con el mismo estilo."""
    runs = []
    for t, b in linea:
        if runs and t.startswith(" ") and runs[-1][1] != b:
            runs[-1][0] += " "             # el espacio queda con la palabra anterior
            t = t[1:]
        if runs and runs[-1][1] == b:
            runs[-1][0] += t
        else:
            runs.append([t, b])
    out = []
    for i, (t, b) in enumerate(runs):
        col = (CARBON if b else AZUL) if not destacado else AZUL
        out.append(f'<tspan font-weight="{700 if b else 400}" fill="{col}">{esc(t)}</tspan>')
    return "".join(out)


# ---------- armado ----------
def main(ruta_datos):
    global CUERPO_TAM, CUERPO_INTERLINEA, CUERPO_PRIMERA_BASE
    d = json.load(open(ruta_datos, encoding="utf8"))
    medio = bool(d.get("firmas")) and d.get("firmas_modo") == "medio"   # variante del convenio: firmas al medio, cuerpo de 30 pt, con ilustración
    if medio:
        e = 0.9375
        CUERPO_PRIMERA_BASE = TITULO_BASE + (CUERPO_PRIMERA_BASE - TITULO_BASE) * e
        CUERPO_TAM, CUERPO_INTERLINEA = CUERPO_TAM * e, CUERPO_INTERLINEA * e
    base = os.path.dirname(os.path.abspath(ruta_datos))
    P = lambda r: r if os.path.isabs(r) else (os.path.join(base, r) if os.path.exists(os.path.join(base, r)) else os.path.join(AQUI, r))
    capas = []

    # fondo blanco, ilustración, sombra, franja gris, franjas de color
    capas.append(f'<rect width="{W}" height="{H}" fill="#FFFFFF"/>')
    if d.get("ilustracion"):               # sin ilustración (pliego con firmas) la hoja queda en blanco entre el texto y la franja
        ilu = a_alfa(P(d["ilustracion"]), os.path.join(AQUI, "salida", "_ilustracion.png"))
        iw, ih = tam_img(ilu)
        alto_ilu = ILU_ANCHO * ih / iw
        capas.append(imagen(ilu, ILU_X, ILU_BASE - alto_ilu, ILU_ANCHO, alto_ilu, meet=False))
    if d.get("ilustracion"):               # la sombra de la franja solo se usa con ilustración: sin ella no hace falta
        sx, sy, sw, sh = SOMBRA
        capas.append(imagen(os.path.join(AQUI, "assets", "sombra-franja.png"), sx, sy, sw, sh, meet=False)
                     .replace("<image ", '<image opacity="0.2" style="mix-blend-mode:multiply" '))   # sombra de la franja: multiplicar al 20 %
    capas.append(f'<rect y="{FRANJA_Y0}" width="{W}" height="{FRANJA_Y1 - FRANJA_Y0}" fill="{GRIS}"/>')
    capas.append(f'<rect width="{W}" height="{BANDA}" fill="{AZUL}"/>')
    capas.append(f'<rect y="{H - BANDA:.2f}" width="{W}" height="{BANDA}" fill="{NARANJA}"/>')

    # logos de arriba: a la izquierda en fila, a la derecha el de la mesa o alianza
    x = d.get("encabezado_x", ENC_X0)
    for lg in d["encabezado"]:
        r = P(lg["archivo"]); w0, h0 = tam_img(r); h = lg["alto"]; w = h * w0 / h0
        capas.append(imagen(r, x, ENC_CY - h / 2, w, h)); x += w + ENC_GAP
    if d.get("mesa"):
        r = P(d["mesa"]); w0, h0 = tam_img(r); w = MESA_ALTO * w0 / h0
        capas.append(imagen(r, MESA_DER - w, MESA_CY - MESA_ALTO / 2, w, MESA_ALTO))

    # título, cuadrado y cuerpo
    k = 1.0
    ancho_max = ANCHO_TEXTO - (CUADRO + CUADRO_AIRE)
    ancho_t = medir(d["titulo"], 700, TITULO_TAM)
    if ancho_t > ancho_max * 1.01:
        k = ancho_max / ancho_t
    tam = d.get("titulo_tam", round(TITULO_TAM * k, 2))
    k = tam / TITULO_TAM
    cuadro = CUADRO * k
    capas.append(f'<rect x="{CUADRO_X}" y="{TITULO_BASE - cuadro:.2f}" width="{cuadro:.2f}" height="{cuadro:.2f}" rx="{CUADRO_RADIO * k:.2f}" fill="{NARANJA}"/>')
    capas.append(f'<text x="{CUADRO_X + cuadro + CUADRO_AIRE * k:.2f}" y="{TITULO_BASE}" font-family="Montserrat" font-weight="700" '
                 f'font-size="{tam}" fill="{CARBON}">{esc(d["titulo"])}</text>')

    y = CUERPO_PRIMERA_BASE
    primero = True
    ultima_base = y
    for par in d["parrafos"]:
        if not primero:
            y += CUERPO_INTERLINEA          # una línea en blanco entre párrafos
        destacado = par.get("estilo") == "destacado"
        for linea in partir(par["texto"], destacado):
            capas.append(f'<text xml:space="preserve" x="{MARGEN}" y="{y:.2f}" font-family="Montserrat" font-size="{CUERPO_TAM}">{tspans(linea, destacado)}</text>')
            ultima_base = y
            y += CUERPO_INTERLINEA
        primero = False                      # y ya quedó una línea más abajo: el siguiente párrafo deja una en blanco

    # firmas (opcional): cuadrícula de 4 columnas; la última fila queda a y 1377 y las demás suben 309,8
    firmas = d.get("firmas") or []
    if medio:                                # convenio: una raya carbón por firmante, al medio de la hoja, con nombre, cargo y entidad
        n = len(firmas)
        ancho = (W - 2 * MARGEN - (n - 1) * 54.2) / n
        for i2, f in enumerate(firmas):
            x0 = MARGEN + i2 * (ancho + 54.2); cx = x0 + ancho / 2
            capas.append(f'<line x1="{x0:.2f}" x2="{x0 + ancho:.2f}" y1="790" y2="790" stroke="{CARBON}" stroke-width="2"/>')
            for dy, txt, peso, col in ((57.5, f["nombre"], 400, CARBON), (96.3, f["cargo"], 700, AZUL), (135.2, f["entidad"], 700, CARBON)):
                capas.append(f'<text x="{cx:.2f}" y="{790 + dy}" text-anchor="middle" font-family="Montserrat" font-weight="{peso}" font-size="27" fill="{col}">{esc(txt)}</text>')
        firmas = []
    filas = [firmas[k:k + 4] for k in range(0, len(firmas), 4)]
    # el bloque de firmas se centra entre el final del texto y la franja gris: mismo aire arriba y abajo
    libre = FRANJA_Y0 - (ultima_base + 12)
    total = (len(filas) - 1) * FIRMA_PASO + FIRMA_ESPACIO + FIRMA_ETIQUETA
    y0 = ultima_base + 12 + (libre - total) / 2 + FIRMA_ESPACIO            # y de la raya de la primera fila
    col_w = (W - 2 * MARGEN - 3 * FIRMA_GAP) / 4
    for r, fila in enumerate(filas):
        ry = d.get("firmas_y", y0) + r * FIRMA_PASO if not d.get("firmas_y") else d["firmas_y"] + r * FIRMA_PASO
        ancho_fila = len(fila) * col_w + (len(fila) - 1) * FIRMA_GAP
        x_ini = (W - ancho_fila) / 2
        for c, f in enumerate(fila):
            x0 = x_ini + c * (col_w + FIRMA_GAP); cx = x0 + col_w / 2
            capas.append(f'<line x1="{x0:.2f}" x2="{x0 + col_w:.2f}" y1="{ry:.2f}" y2="{ry:.2f}" stroke="{AZUL}" stroke-width="{FIRMA_RAYA}"/>')
            lineas = [(f["entidad"], 400, CARBON)] if not (f.get("nombre") or f.get("cargo")) else                 [(t, p_, col) for t, p_, col in ((f.get("nombre"), 400, CARBON), (f.get("cargo"), 700, AZUL), (f["entidad"], 700, CARBON)) if t]
            for k, (txt, peso, col) in enumerate(lineas):
                capas.append(f'<text x="{cx:.2f}" y="{ry + FIRMA_BASE + k * FIRMA_INTERLINEA:.2f}" text-anchor="middle" font-family="Montserrat" '
                             f'font-weight="{peso}" font-size="{FIRMA_TAM}" fill="{col}">{esc(txt)}</text>')

    # logos de abajo: sobre la franja gris
    pie = d["pie"]
    medidas = []
    for lg in pie:
        r = P(lg["archivo"]); w0, h0 = tam_img(r); h = lg["alto"] * d.get("pie_escala", 1.0); medidas.append((r, h * w0 / h0, h, lg))
    if all("x" in lg for lg in pie):
        xs = [lg["x"] for lg in pie]
    else:                                   # reparto parejo de margen a margen
        total = sum(m[1] for m in medidas)
        gap = (W - 2 * MARGEN - total) / (len(medidas) - 1)
        xs, x = [], MARGEN
        for m in medidas:
            xs.append(x); x += m[1] + gap
    for (r, w, h, lg), x in zip(medidas, xs):
        capas.append(imagen(r, x, lg.get("cy", PIE_CY) - h / 2, w, h))

    svg = (f'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="841mm" height="594mm" '
           f'viewBox="0 0 {W} {H}">\n<title>{esc(d["titulo"])}</title>\n' + "\n".join(capas) + "\n</svg>\n")
    os.makedirs(os.path.join(AQUI, "salida"), exist_ok=True)
    out = os.path.join(AQUI, "salida", f'{d["id"]}.svg')
    open(out, "w", encoding="utf8").write(svg)
    print(out)


if __name__ == "__main__":
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    main(sys.argv[1])
