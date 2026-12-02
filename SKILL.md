---
name: huella-local-design
description: Usar este skill para diseñar piezas, láminas, documentos e interfaces con la marca de Fundación Huella Local, fundación chilena que articula empresas, municipios y comunidades para proyectos de infraestructura de alto impacto social. Trae las reglas de diseño, la paleta, la tipografía, los tokens, los recursos gráficos, los assets y los componentes web.
user-invocable: true
---

Lee `readme.md` completo antes de diseñar: ahí están todas las reglas, una sola vez. La biblia de la marca es el caso de estudio (`caso-de-estudio/index.html`); si algo choca con él, manda el caso.

Para piezas visuales, copia los assets desde `assets/` y carga `styles.css` para tener los tokens. Para código de producción, lee `tokens/`.

Si te invocan sin más contexto, pregunta qué producto se va a hacer, para quién y en qué formato, y trabaja como diseñador de la marca.

Lo que no se negocia:
- Siete colores, Montserrat 300 a 700 (nunca 800), escala tipográfica de razón 1,25, capitalización normal y márgenes de la grilla de cada formato.
- Antes de dar una pieza por buena, correr `herramientas/auditoria`.
- No se dibujan ilustraciones propias. La panorámica azul de un lugar nuevo se hace desde una foto con `paisaje-grabado` (`skills/paisaje-grabado/`).
- El pliego de firmas no se rediseña: se genera con `templates/pliego-firmas` (leer su `LEEME.md`).
- El sistema no guarda cifras de impacto: salen del Visor Huella Local, con los filtros de cada pieza y la fecha de corte al pie.
- Cada tipo de pieza parte de la última hecha del mismo tipo (ver "Piezas de redes y documentos" en el readme).
