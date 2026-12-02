# Pliego de firmas

Pliego A1 apaisado (841 × 594 mm) para inauguraciones y convenios. El formato lo fijó Antonio en el `.ai` del 2026-11-17 (`referencia/pliego-firmas-arica.ai`, proyecto Luminarias Santiago Arata, Arica). **Desde ahora todos los pliegos salen así.** Las medidas no se rediseñan: se generan con `generar.py`.

## Cómo se arma

```bash
python generar.py ejemplos/arica/datos.json
```

Deja `salida/<id>.svg`. Para un pliego nuevo: copiar `ejemplos/arica/` a `ejemplos/<proyecto>/`, cambiar `datos.json` y poner los logos y la ilustración en esa carpeta. Requiere Python con Pillow y Montserrat instalada.

`datos.json`:
- `titulo`: una línea. Si no cabe, el generador reduce el tamaño.
- `parrafos`: lista de `{texto, estilo}`. Dentro del texto, `**así**` deja negrita carbón (nombres de la mesa, del gobierno regional). `estilo: "destacado"` deja el párrafo completo en negrita azul (el de cierre). El generador parte las líneas solo.
- `ilustracion`: PNG con transparencia (línea azul `#7A80A3`). Si llega azul sobre blanco, el generador la convierte. La panorámica de un lugar nuevo se hace con el skill `paisaje-grabado`.
- `encabezado`: logos de arriba a la izquierda (gobierno regional, municipalidad), con su `alto`. `mesa`: logo de la mesa o alianza, arriba a la derecha.
- `pie`: logos de abajo (empresas y Huella Local), con `alto`. Sin `x` los reparte de margen a margen; con `x` y `cy` quedan donde se pongan (así está Arica, calcado del `.ai`).
- `firmas` (opcional): lista de `{entidad}`, o con `nombre` y `cargo` si firman personas. Sin `ilustracion`.

## Medidas (puntos, lienzo de 2383,94 × 1683,78)

| Elemento | Medida |
| --- | --- |
| Fondo | Blanco |
| Franja azul `#7A80A3` arriba | y 0, alto 26,6 |
| Franja naranja `#E28757` abajo | y 1657,2, alto 26,6 |
| Margen de textos y logos | 83,53 a cada lado; caja de texto de 2150 de ancho |
| Logos de arriba, a la izquierda | altura 80 a 82, centrados en y 139,9, 96,2 entre uno y otro |
| Logo de la mesa o alianza | alto 122,3, borde derecho en x 2295,4, centrado en y 150,4 |
| Cuadrado naranja del título | 52,9 × 52,9 en x 83,53, **esquinas redondeadas (radio 3,9)**; su borde inferior es la línea base del título |
| Título | Montserrat Bold 72,36, carbón, una línea, línea base y 350,96, desde x 156,2 |
| Cuerpo | Montserrat Regular 32, azul, interlineado 55,39, primera línea base y 446,59 |
| Negritas dentro del cuerpo | Montserrat Bold, carbón |
| Párrafo de cierre | Montserrat Bold 32, azul, una línea en blanco antes |
| Ilustración | ancho 2412 desde x −13,3 (a sangre), su borde inferior en y 1512,3 (queda bajo la franja gris) |
| Sombra de la franja | imagen `assets/sombra-franja.png`, multiplicar al 20 % |
| Franja gris de logos | y 1485,5 a 1671,5, gris de fondo `#F7F8F9` |
| Logos de abajo | centrados en y ~1578,5, alturas de 40 a 70 (Mallplaza vertical, 113), de margen a margen |

## Pliego de compromiso (aparte): firmas por entidad
Es un pliego distinto del de inauguración. Formato de `ejemplos/arica-compromiso` (PDF de Antonio, 2026-11-17). Va **sin ilustración y sin la sombra de la franja gris** (la sombra solo se usa cuando hay ilustración); todo lo demás queda como el pliego sin firmas: mismo título, mismo cuerpo de 32 pt, mismas franjas y logos arriba. Cambia el cierre y se agregan las rayas:
- El último párrafo, en negrita azul, pasa a ser el del compromiso: «Hoy celebramos… Quienes firmamos este pliego nos comprometemos…».
- **Firmas en cuadrícula de 4 columnas sobre los mismos márgenes del texto** (83,53 a cada lado): columnas de 486,7 con 90 entre ellas. Rayas azules de 2 pt, con 150 pt de espacio para firmar sobre cada raya. El bloque de firmas queda centrado entre el final del texto y la franja gris, con el mismo aire arriba y abajo (con 8 firmas, rayas en y 1009,5 y 1309,5; cada fila baja 300). El nombre de cada entidad va centrado bajo su raya, en Regular 26 carbón, con su línea base a 41,2 bajo la raya. Una fila incompleta se centra.
- Si hay nombre y cargo (`nombre`, `cargo` en `firmas`), se apilan bajo la raya: nombre Regular, cargo Bold azul, entidad Bold carbón, todos a 26.
- En la franja gris van los logos de **todas** las partes que firman (8 en Arica, con Colbún con sus 40 años), con los logos del pliego de inauguración al 88 % de su tamaño (`pie_escala`) para que con 8 no queden apretados, a su misma altura y repartidos de margen a margen con el mismo espacio entre ellos (unos 94 pt).

## Convenio con firmas al medio (`firmas_modo: "medio"`)
Variante anterior, para convenios con firma de personas (`ejemplos/san-esteban`): la ilustración queda entera, las rayas carbón van al medio de la hoja (y 790), el cuerpo baja a 30 pt y cada firma lleva nombre, cargo y entidad. Ver el caso de estudio.

## Reglas que no cambian
- Sin letter-spacing abierto ni mayúsculas sostenidas, salvo las que traen los logos.
- Los logos van en color. Se piden vectoriales o con la mayor resolución (el de la Municipalidad de Arica del ejemplo salió del `.ai`, sin vector).
- Texto vivo en Montserrat: para imprenta, convertirlo a curvas o entregar con las fuentes.
- Cada texto con su fuente: el del proyecto lo entrega quien encarga el pliego.

## Archivos
```
generar.py                 Generador (todas las medidas están arriba del archivo)
assets/                    Sombra de la franja; logos vectoriales de Mallplaza y Huella Local
ejemplos/arica/            Pliego sin firmas (calcado del .ai): datos, ilustración y logos
ejemplos/arica-compromiso/ Pliego con firmas por entidad, sin ilustración (calcado del PDF)
referencia/                .ai de Arica (vigente), PDF del compromiso y .ai del convenio San Esteban (anterior)
salida/                    SVG generados
```
