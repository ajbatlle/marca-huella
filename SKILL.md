---
name: huella-local-design
description: Usar este skill para diseñar piezas, láminas, documentos e interfaces con la marca de Fundación Huella Local, fundación chilena que articula empresas, municipios y comunidades para proyectos de infraestructura de alto impacto social. Trae las reglas de diseño, la paleta, la tipografía, los tokens, los recursos gráficos, los assets y los componentes web.
user-invocable: true
---

Lee `readme.md` completo antes de diseñar y revisa los demás archivos que necesites. La biblia de la marca es el caso de estudio (`caso-de-estudio/index.html`): ahí está todo lo nuevo y de ahí nacen los productos. Si algo choca con el caso de estudio, manda el caso; `templates/` y `slides/` son anteriores y quedan de archivo.

Para piezas visuales (láminas, posts, documentos, maquetas), copia los assets desde `assets/` y carga `styles.css` para tener todos los tokens. Para código de producción, lee los archivos de `tokens/`. Los componentes de `components/core/` son para la web.

Si te invocan sin más contexto, pregunta qué producto se va a hacer, para quién y en qué formato, y trabaja como diseñador de la marca.

Lo esencial:
- Paleta, siete colores: azul `#7A80A3`, naranja `#E28757`, amarillo `#FECC52`, verde `#8DC899`, carbón `#4D4E56`, gris de fondo `#F7F8F9` y blanco. Solo colores de la paleta.
- Montserrat de 300 a 700; 300 solo en titulares mezclado con semibold; 800 prohibido.
- Escala tipográfica de razón 1,25, obligatoria: láminas y posts 13 · 16 · 20 · 26 · 32 · 40 · 50 · 62 · 78 · 98 · 122 · 152 · 190 · 238 (298 en posts); brochure 11 · 14 · 17 · 22 · 27 · 34 · 42 · 53 · 66 · 83 · 104 · 130 · 162. El título de lámina es siempre 40 (si no cabe, dos líneas). Interlineado: texto de láminas y brochure 1,5, de posts 1,3, titulares 1,2, cifras 0,9 a 1; el mismo en todos los párrafos de una pieza. Antes de dar una pieza por buena, correr `herramientas/auditoria`.
- Capitalización normal siempre (solo siglas en mayúsculas) y sin tracking expandido. Jerarquía con peso, tamaño o color.
- Lámina 1280 × 720 sobre grilla de 12 columnas, margen 72 px, título carbón semibold 40 px siempre arriba a la izquierda, folio al pie (logo, capítulo, número).
- Franjas por defecto: azul arriba, naranja abajo. Se pueden omitir cuando la pieza lo pide.
- En láminas y piezas no hay tarjetas con sombra, recuadros redondeados ni paneles de vidrio: se agrupa con línea fina o bloque plano de la paleta.
- Recursos: mesh con grano, lámina frase, barra naranja de realce alineada al texto, mezcla de pesos, cifras protagonistas, fotos a sangre en serie, cuadro de compañía y separador de capítulo en duotono.
- Fotos documentales: duotono en portadas y separadores, azul sobre blanco o carbón sobre azul; color natural en obras y personas.
- El carbón es solo para texto y títulos, el mesh y el duotono carbón sobre azul: nunca fondo plano, bloque ni degradé. Los degradés sobre foto son azules.
- Las cifras salen del Visor Huella Local, con los filtros de cada pieza y la fecha de corte al pie.
- Íconos Material Symbols, siempre con función.
- Ilustración opcional, de tres tipos (panorámica azul paisaje, panorámica a color de Chile, isométricas). No se dibujan ilustraciones propias. La panorámica azul de un lugar nuevo se hace desde una foto con el skill `paisaje-grabado` (`skills/paisaje-grabado/`).
- Pliego de firmas (A1 apaisado, inauguraciones y convenios): no se rediseña. Se genera con `templates/pliego-firmas` (`python generar.py ejemplos/<proyecto>/datos.json`; leer su `LEEME.md`). Las medidas salen del .ai de Arica y la caja de texto, el título en una línea con su cuadrado naranja de esquinas redondeadas, la franja gris de logos al pie y la panorámica a sangre no cambian. Las firmas son opcionales: si hay, van al medio de la hoja y el generador achica el cuerpo (el título no); la ilustración nunca se corta ni se funde: va entera y a sangre.
- El sistema no guarda cifras de impacto: se toman de la fuente única vigente.
