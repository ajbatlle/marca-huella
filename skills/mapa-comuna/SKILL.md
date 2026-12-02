---
name: mapa-comuna
description: Arma la lámina A1 de una comuna de Huella Local (mapa de localidades con achurado de puntos, etiquetas con guías, íconos de APR y plantas, escala y leyenda) bajando las localidades del INE. Usar siempre que Antonio pida "el mapa de [comuna]", "la lámina de localidades", "lo mismo que Freirina pero para X", o un mapa de localidades para otra comuna, aunque no nombre el skill.
---

# Lámina de comuna (formato Freirina)

Formato aprobado por Antonio el 2026-10-26 con la comuna de Freirina. Referencia viva: `ejemplo-freirina\` (fuente, config y resultado). Lámina final de Freirina: `Documents\Diseño FHL\2026\10_OCTUBRE\lamina-freirina-A1-puntos.svg`.

## Reglas del formato (no se negocian sin preguntar)
- **Un solo achurado: puntitos.** Todas las localidades llevan el mismo patrón (`patron-puntos.svg`), ninguna lisa y sin rayas. No se distinguen localidades por trama ni por color.
- **Sin naranja en el mapa.** El naranja queda solo en la franja inferior y en el ícono de planta de tratamiento.
- **La zona urbana va unida a su localidad** (Freirina urbano a Freirina, Vicuña Mackenna urbano a Vicuña Mackenna): una sola forma, sin borde propio, sin etiqueta aparte.
- **No hay "Indeterminada".** Las localidades son las del INE; no se inventan zonas.
- Límites entre localidades en blanco (3 px); contorno comunal azul `#7A80A3` calculado como unión de las localidades, para que siempre coincida con el relleno.
- Etiquetas: Montserrat Bold 30 px, carbón. Las localidades grandes llevan el nombre adentro; las chicas, en columna izquierda o derecha con una línea fina hasta un punto dentro de su polígono; si no hay espacio a los lados (franja costera angosta), el nombre va bajo el mapa con línea vertical.
- Marco, franjas (azul arriba, naranja abajo), título "Comuna de [Nombre]", leyenda, barra de escala de 10 km, fuente y logo vienen de `plantilla-lamina-A1.svg`.

## Cómo se arma
1. **Bajar las localidades del INE** (Censo 2017, servicios ArcGIS públicos; el mismo procedimiento con que se hizo Freirina el 2026-10-22):
   ```
   node descargar-ine.mjs "NOMBRE DE LA COMUNA" ruta\carpeta
   ```
   El nombre va en mayúsculas, con tildes como lo escribe el INE. Baja localidades rurales, zonas urbanas y límite comunal; deja los GeoJSON y el SVG `localidades-<comuna>.svg` (un `<path id data-nombre data-distrito>` por localidad y las zonas urbanas en `limite-urbano`), e imprime el `unidadesPorKm` para el config. Revisar los nombres que lista. Omite las zonas "Indeterminada" del INE y avisa si un nombre se repite (el segundo queda con sufijo `-2`). Si la comuna no tiene localidades rurales en el INE, el SVG sale vacío y este formato no aplica. Probado con Freirina y con Caldera (descarga bien; en Caldera las 4 zonas urbanas se llaman "Caldera" y no hay localidad rural con ese nombre, así que no se unen solas: preguntarle a Antonio cómo quiere el casco urbano).
2. Copiar `ejemplo-freirina\freirina.config.json` y ajustar: `mapa`, `salida`, `titulo`, `unidadesPorKm` (el del paso 1), `interior`, `guias` (izq, der, abajo) e `iconos`. Las zonas urbanas se unen solas a la localidad del mismo nombre (el INE las nombra igual: zona urbana "Freirina" va con la localidad Freirina); si alguna no coincide, el script avisa y se declara a mano en `fusionar`.
3. Correr, desde esta carpeta:
   ```
   node armar-lamina.mjs ruta\al\config.json
   ```
   (usa `polygon-clipping`; si falta, `npm i polygon-clipping` en esta carpeta). Escribe el SVG y avisa de lo que no calza ("no cabe dentro", "sin punto para la guía").
4. Renderizar a PNG y mirar la lámina completa y un recorte de la zona urbana antes de entregar (sharp está en `Proyectos\energia-que-deja-huella\node_modules`).
5. Entregar con ruta absoluta del SVG y su vista PNG; dejar las láminas del encargo en una sola carpeta del mes (`2026\NN_MES\`). No sobrescribir versiones anteriores: nombre nuevo.

## Íconos
Marca de Huella: círculo azul `#7A80A3` con gota blanca para APR; círculo naranja `#E28757` con planta blanca para planta de tratamiento. Son los de la leyenda de la plantilla (el script los copia de ahí); nunca íconos propios ni de stock. Solo hace falta saber dónde van (`iconos`: tipo y x, y en coordenadas del SVG de entrada). Si no hay posiciones, la lista va vacía y se avisa.

## Escala
La barra de 10 km se calcula con `unidadesPorKm` (1° de latitud = 111,32 km). La lámina de Freirina salió primero con una barra de 283 unidades que no correspondía a 10 km; lo correcto es 212,5 (corregido el 2026-10-26 en `lamina-freirina-A1-puntos.svg`). Nunca copiar la barra de otra lámina.

## Revisar siempre
- **Título largo:** la plantilla está dimensionada para "Freirina" (131 px). Los nombres largos hay que achicarlos a mano en el `<text class="cls-11">`.
- **Etiquetas:** el script ordena y separa las guías (49 px); si dos localidades quedan pegadas, fijar `y` a mano. Una localidad cuyo nombre no cabe dentro pasa a `guias`.
- **Pie de la lámina:** "límite comunal, INE (cartografía censal 2017). Localidades, APR y plantas de tratamiento: Fundación Huella Local." Revisarlo si cambia la fuente.
- **Texto primero:** los nombres de localidades y el título se confirman con Antonio si hay dudas de escritura.
- Cuando la lámina quede vigente, recordarle en una línea anotarlo en Tareas.
