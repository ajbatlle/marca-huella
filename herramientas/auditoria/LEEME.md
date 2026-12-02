# Auditoría de piezas

Mide cada texto de las fuentes HTML del caso de estudio y avisa de lo que se sale del sistema. Se corre antes de dar una pieza por buena.

```bash
python run_audit.py          # deja audit.json con, por lámina o post: tamaños fuera de escala, pesos, tracking, mayúsculas, colores, márgenes, solapes e interlineado
python snap_sizes.py --dry   # muestra qué tamaños moverá a la escala (sin --dry, los cambia)
python slides.py layouts/layouts.html .s 1280 720 lay_ 4   # renderiza la lámina 4 a PNG (SCALE=1.25 para 1600 × 900)
```

Requiere Python con Pillow y Google Chrome (variable `CHROME` si no está en la ruta por defecto). Usa `chrome --headless=new`; Edge headless no es confiable.

La escala está en `readme.md` (Tipografía) y en `tokens/typography.css`. Un tamaño fuera de la escala, un peso 800 o 900, un tracking abierto, un texto fuera de márgenes o un solape son errores, no detalles.
