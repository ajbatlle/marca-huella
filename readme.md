# Sistema de diseño Huella Local

**Fundación Huella Local** (FHL) es una fundación chilena que articula a empresas, municipios y comunidades para desarrollar proyectos de infraestructura y equipamiento de alto impacto social. Con el aporte privado, los municipios acceden a financiamiento público que de otro modo no alcanzarían, y se acorta la brecha entre territorios con más y menos recursos.

> "Gracias al aporte de empresas, desarrollamos iniciativas de infraestructura y equipamiento, permitiendo que los municipios accedan a financiamiento público para ejecutar obras de alto impacto social."

El caso de estudio (`caso-de-estudio/index.html`) es la biblia de la marca: ahí está todo lo nuevo, y de ahí nacen los productos y el skill.

Este sistema es la fuente de reglas de todos los productos de comunicación. Cada producto (PPT institucional, boletín, web, brochure, dípticos, posts, documentos) hereda de aquí. Si una regla falta o choca con una pieza, se corrige primero el sistema y después la pieza.

Última revisión: 2 de diciembre de 2026, con las piezas de noviembre y diciembre.

---

## Cifras de impacto

El sistema no guarda cifras. Las cifras de impacto (beneficiarios, iniciativas, inversión pública, veces aporte privado) salen de una sola fuente con fecha de corte, que alimenta la PPT, la web, el brochure y el boletín. La fuente es el **Visor Huella Local** (Power BI). Cada cifra se toma con los filtros que corresponden a la pieza (zona, comuna, estado u otro) y se cita con sus filtros y la fecha de corte.

---

## Mapa de productos

Cada producto tiene su plantilla y una periodicidad de revisión. En cada revisión se decide si se mantiene lo que hay o se actualiza.

| Producto | Revisión | Plantilla |
| --- | --- | --- |
| PPT institucional (español, después inglés) | Trimestral | Caso de estudio, capítulo Presentaciones (grilla y láminas modelo) |
| Boletín | Trimestral y anual | — |
| Web | Trimestral, junto con la PPT | — |
| Brochure y dípticos | Semestral | — |
| Mapas | Semestral o cuando entra una comuna | — |
| Carpeta, pendón y manual de identidad | Anual | — |
| Posts, carruseles e historias de redes | Según grilla mensual | Ver "Piezas de redes y documentos" |
| Convocatorias de cargo ("Buscamos…") | Por convocatoria | `2026\12_DICIEMBRE\Post Encargado DT Zona Norte` (mesh y trama) |
| Fichas y propuestas en carta | Por documento | `2026\12_DICIEMBRE\Propuesta Localab` y `Ficha Podcast` |
| Afiches de seminario | Por evento | — |
| Comunicación interna (saludo de cumpleaños, nuevos ingresos, credenciales) | Por persona | `Proyectos\cumpleanos`, `nuevo-ingreso` y `credenciales` |
| Invitación con mapa de recorrido | Por evento | `2026\11_NOVIEMBRE\Invitación IP3 Punitaqui` |
| Firma de correo | Cuando hay cambios | `templates/firma` |
| Documentos formales (invitaciones, cartas, convenios) | Por documento | `guidelines/brand-documents.card.html` |
| Pliego de firmas (inauguraciones, convenios) | Por proyecto | `templates/pliego-firmas` (formato fijado en el .ai de Arica, 2026-11-17; se genera, no se rediseña) |

Las versiones vigentes de cada producto viven en Drive, en `1. Diseño FHL › 00 Editables vigentes`.

---

## Voz y contenido

- **Español de Chile.** Presentaciones internacionales bilingües: español primero, inglés debajo.
- **Tono:** institucional pero cercano; seguro y basado en datos, nunca frío ni burocrático.
- **Persona:** tercera persona para la marca ("En Huella Local trabajamos…"); tuteo para el público ("Revisa nuestras propuestas, danos tu opinión").
- **Negrita** en la frase clave de cada párrafo, para guiar la lectura.
- **Sin emoji.** Exclamaciones solo en redes, nunca en presentaciones formales.
- **Cifras en formato chileno:** punto de miles y coma decimal (1.350; 153,4). Siempre con contexto ("25 veces el aporte privado").
- **Llamados a la acción** con verbo primero ("Conoce el plan", "Postula aquí").

---

## Color

### Paleta

| Color | Hex | Uso |
| --- | --- | --- |
| Azul | `#7A80A3` | Color principal: franja superior, fondos de color, lámina frase, cifras secundarias |
| Naranja | `#E28757` | Acento: cifras protagonistas, barra de realce, franja inferior |
| Amarillo | `#FECC52` | Séptimo color de la paleta; su uso se define al pulir el sistema |
| Verde | `#8DC899` | El de la huella del logo; tercer color del mesh |
| Carbón | `#4D4E56` | Texto y títulos; también en el mesh y en el duotono carbón sobre azul |
| Gris de fondo | `#F7F8F9` | El único gris de fondo, para láminas, posts y web |
| Blanco | `#FFFFFF` | Superficie de láminas y documentos |

- Solo se usan colores de la paleta.
- El carbón es color de texto, nunca fondo plano de una lámina, bloque o pieza. Las excepciones son el mesh, donde el carbón puede ser una de sus manchas o su base, y el duotono carbón sobre azul en fotos. En ningún otro recurso se usa gris.
- Sobre azul (fondo plano o foto con velo azul) los textos, cifras y líneas van en blanco. El naranja como texto o línea va sobre blanco o gris claro; sobre azul solo como bloque (barra de realce, cuadro de compañía).
- Los degradés sobre foto son azules (azul de opaco a transparente). Nunca en gris ni en carbón.
- Si un color no da contraste, se cambia el tamaño o el fondo, nunca el color.
- La escala de grises de `tokens/colors.css` es para bordes, líneas y textos secundarios, no para fondos.

---

## Logo

Tres versiones; en pantalla va siempre a color o en blanco.

- **Color** (`assets/brand/logo-color-v2.svg`): sobre blanco y fondos claros. Es la versión por defecto.
- **Blanco** (`assets/brand/logo-blanco-v2.svg`): sobre cualquier fondo de color, oscuro o foto.
- **Negro** (`assets/brand/logo-negro-v2.svg`): solo para impresión en una tinta, grabado o bordado.
- No se recolorea, no se deforma y el ícono no se usa solo, salvo a tamaños muy pequeños.

---

## Tipografía

- **Montserrat** es la única familia, en pesos 300, 400, 500, 600 y 700.
  - **300 light** solo en titulares y frases grandes, mezclado con semibold. Nunca en texto corrido.
  - **800 extrabold y 900 black están prohibidos.** El token `--font-black` queda limitado a 700.
- **Siempre Montserrat, sin excepciones** (decidido el 2026-11-19; se quitó la excepción de Roboto Serif en afiches).
- **Capitalización normal siempre.** Nada de mayúsculas sostenidas en títulos, etiquetas, botones ni lemas; solo siglas (FHL, ODS, APR). La jerarquía se hace con peso, tamaño o color.
- **Sin tracking expandido.** Interletraje normal; en titulares grandes, como mucho un leve ajuste negativo (`--tracking-tight`).
- **Mezcla de pesos en una misma frase:** titular en light con las palabras clave en semibold ("Por el desarrollo **equitativo** de los territorios").
- **Texto corrido:** regular 400. Títulos de lámina: carbón, semibold.
- **Escala de tamaños (razón 1,25), obligatoria en láminas, posts y brochure.** Ningún texto lleva un tamaño fuera de la escala (salvo el folio de 12 px y los íconos). Cada formato se ancla en su título:

  | Formato | Peldaños (px) |
  | --- | --- |
  | Láminas 1280 × 720 y posts 1080 × 1350 | 13 · 16 · 20 · 26 · 32 · **40** · 50 · 62 · 78 · 98 · 122 · 152 · 190 · 238 · 298 (el 298 solo en posts) |
  | Brochure A4 (794 px) | 11 · 14 · 17 · 22 · 27 · **34** · 42 · 53 · 66 · 83 · 104 · 130 · 162 · 203 · 253 |

  Usos: 13 folio, pies y fuentes · 16 texto corrido y etiquetas · 20 texto de apoyo y bajadas · 26 subtítulos y destacados · 32 títulos secundarios · 40 título de lámina (fijo) · 50 y 62 frases · 78 portadas · 98 y más, cifras. El título de lámina es siempre 40: si no cabe, se parte en dos líneas, no se achica.
- **Interlineado:** texto corrido de láminas y brochure 1,5; texto de posts y frases grandes 1,3; titulares de varias líneas 1,2; cifras 0,9 a 1. **Todos los párrafos de una misma pieza llevan el mismo interlineado**; nunca por debajo de 1,05.
- **Chequeo:** `herramientas/auditoria` mide cada texto de una fuente HTML (tamaño en escala, pesos, tracking, mayúsculas, márgenes, solapes, interlineado). Se corre antes de dar una pieza por buena.

---

## Márgenes, espaciado y grilla

- **Nada pegado al borde.** Márgenes exteriores (`tokens/spacing.css`):
  - `--margin-xs: 16px`: pantallas móviles
  - `--margin-sm: 24px`: web, tablet
  - `--margin-md: 40px`: secciones web, documentos densos
  - `--margin-lg: 64px`: páginas de documento, afiches
  - `--margin-xl: 80px`: páginas editoriales holgadas
  - `--slide-margin-x: 72px` / `--slide-margin-y: 52px`: zona segura de lámina 1280 × 720
- **Espaciado** en múltiplos de 4 px (`--space-1` a `--space-32`).
- **Grilla de lámina:** 12 columnas, margen lateral de 72 px y medianil de 24 px. El título va siempre arriba a la izquierda, dentro del margen.
- **Folio de lámina:** al pie, logo a color a la izquierda y capítulo con número de lámina a la derecha, en 12 px gris. Reemplaza la franja verde.

---

## Franjas

- Por defecto, franja **azul arriba** y **naranja abajo**, en posts, documentos y láminas.
- No es una regla absoluta: se usa en la mayoría de las piezas, pero se puede omitir cuando la pieza lo pide (por ejemplo, una portada con foto a sangre o un mesh).
- La franja verde con lema queda fuera del sistema.

---

## Recursos gráficos

### Mesh con grano
Para portadas, cierres y piezas de convocatoria.
- Siempre azul y carbón, más como mucho un tercer color: naranja o verde, nunca los dos juntos. El último hace de fondo.
- 6 a 9 manchas circulares sólidas, difuminadas con un desenfoque de unas 0,1 veces el lado corto de la pieza (`--mesh-blur`), con grano encima.
- Lo fijo es el efecto. Los colores (dentro de la regla) y las formas, posiciones y tamaños de las manchas varían en cada pieza: se aleatorizan, no se copia un fondo.
- El texto blanco va sobre la zona azul o carbón; el verde queda lejos del texto. Vale igual para la trama.
- Receta de referencia: `editor-huella`, función `drawMeshFondo`.

### Trama de puntos
Fondo de puntos de medio tono en azul y carbón, con una mancha verde y grano encima. Se usa en los posts de convocatoria de cargo ("Buscamos…") y en portadas, igual que el mesh con grano. Es un recurso gráfico de Huella Local, no un efecto suelto.
- Se genera con `Proyectos\trama-huella\index.html` (formato, tamaño y ángulo del punto, colores y grano).
- Valores del post de Zona Norte (diciembre de 2026): punto de 8 px, ángulo de 71° y grano de 0,13 (`2026\12_DICIEMBRE\Post Encargado DT Zona Norte\fondo-trama.js`).

### Grano
Ruido fractal en blanco y negro, en modo overlay, con opacidad entre 0,08 y 0,16 (`--grano-opacidad`, `--grano-blend`). Va sobre el mesh y sobre el color plano.

### Lámina frase
Un color plano de la paleta con grano y una sola frase grande, en light con las palabras clave en semibold. Para la idea fuerza de cada capítulo.

### Barra naranja de realce
Una palabra o frase corta en blanco sobre un bloque naranja, una vez por pieza.
- El bloque se ajusta al texto, nunca a un ancho fijo: alto de unas 1,05 veces el cuerpo de la letra (no todo el interlineado), relleno derecho de 0,15 em y esquinas levemente redondeadas. Medido en los posts de Cisnes y Freirina de Antonio.
- Al inicio de una línea, el relleno izquierdo es de 0,03 em: el borde del bloque queda en la columna del texto de arriba y la primera letra casi pegada a él. En medio de una línea, el relleno es de 0,15 em a cada lado.
- No hay barras de ancho fijo ni bloques que pasen más allá del texto, ni bloque blanco con letras azules: siempre naranja (o azul sobre fondo oscuro) con letras blancas.
- El bloque nunca se corre fuera de la columna ni queda descuadrado respecto del resto del titular.

### Cifras protagonistas
Cifra grande en naranja o carbón con su bajada corta debajo, ordenadas en grilla y separadas por una línea fina superior. Sin cajas.

### Fotos a sangre en serie
Dos o tres fotos lado a lado, sin marco ni radio, separadas por una línea blanca fina, con el pie sobre la foto. Para obras y proyectos.

### Cuadro de compañía
Un cuadrado naranja antes del título, de unos dos tercios del cuerpo del título (68 px junto a un título de 96 px), con esquinas levemente redondeadas (radio 4 px), centrado en la primera línea. Los demás cuadrados de marca (marcadores, unidades de un gráfico) llevan el mismo radio leve. Es opcional: acompaña el título de separadores, portadas internas o piezas sueltas.

### Separador de capítulo
Foto en duotono a sangre con el nombre del capítulo en grande, en blanco. Puede llevar el cuadro de compañía antes del nombre. Sin número de capítulo.

---

## Fotografía

- **Documental, nunca de banco de imágenes.** Personas, obras, instancias participativas, territorios.
- **Dos tratamientos:**
  - **Duotono** para portadas y separadores, en dos versiones: azul sobre blanco (sombras azul, luces blanco) y **carbón sobre azul** (sombras carbón, luces azul), que funciona muy bien. Procedimiento de Antonio en Photoshop:
    1. Abrir la foto y, en Canales, quedarse con el **verde**.
    2. **Niveles** sobre el verde: negro 0, medios 0,81, blanco 224. El blanco se ajusta por foto para que el cielo y los grises claros queden lo más blancos posible.
    3. Cargar el canal como selección e **invertirla**.
    4. Apagar la capa de la foto, crear una capa blanca debajo y una capa de **color sólido azul** (`#7A80A3`) con la selección como máscara. Para el duotono carbón sobre azul, la capa de abajo es azul en vez de blanca y la de color sólido es carbón (`#4D4E56`).
    - Resultado: color pleno en las sombras, blanco en las luces, sin grises. No se imita con filtros CSS (escala de grises + aclarar da un gris plano).
    - Receta en código: `Proyectos/energia-que-deja-huella/duotono.mjs` (mismos pasos y valores, con sharp).
  - **Color natural** para obras, personas e instancias.
- Sobre foto, el texto va directo, con un degradé azul si hace falta para que se lea.

---

## Agrupar sin cajas

- En láminas y piezas gráficas no hay tarjetas con sombra ni recuadros redondeados. Se agrupa con una línea fina superior o, si hace falta, con un bloque plano de un color de la paleta.
- Las sombras y la elevación al pasar el mouse (`--shadow-*`, componente `Card`) quedan solo para la web.
- No hay paneles de vidrio difuminado.

---

## Etiquetas y antetítulos

- Las láminas no llevan antetítulo: el capítulo vive en el folio.
- No hay pastilla sobre el título, ni sobre la foto, ni en posts de redes. Las pastillas y etiquetas tipo "Polpaico se Cuadra" están erradicadas.
- En redes la jerarquía se hace con peso, tamaño y color dentro del título (primera línea en naranja bold, resto en azul light, lo clave en bold), como en los posts de Sierra Gorda y Colombia Malambo (`2026\10_OCTUBRE`).

---

## Íconos

- **Google Material Symbols (Outlined)** es el sistema de íconos, cargado desde Google Fonts y disponible con la clase `.icon` (`tokens/icons.css`).
- Se usan en piezas, láminas y web. Su uso está por perfeccionar (ver Pendientes); mientras tanto, cada ícono debe cumplir una función y no ir de adorno junto a un título.

```html
<span class="icon">water_drop</span>
<span class="icon icon-lg">foundation</span>
<span class="icon icon-filled" style="color:var(--color-accent)">eco</span>
```

Íconos por tema:
- **Agua:** `water_drop`, `flood`, `waves`
- **Infraestructura:** `foundation`, `construction`, `location_city`, `account_balance`
- **Comunidad:** `groups`, `handshake`, `volunteer_activism`
- **Medioambiente:** `park`, `eco`, `forest`, `storm`, `thermostat`
- **Energía:** `solar_power`, `bolt`, `energy_savings_leaf`
- **Salud:** `local_hospital`, `health_and_safety`
- **Educación:** `school`, `menu_book`
- **Navegación:** `arrow_forward`, `open_in_new`, `expand_more`

Flechas: `→` en texto, en naranja, o el ícono `arrow_forward`.

---

## Ilustración

La ilustración no es obligatoria en ninguna pieza. Hay dos tipos:

- **Panorámica azul paisaje:** paisaje en línea azul sobre fondo blanco, a sangre al pie de invitaciones y de las láminas de firmas. Archivos: `assets/illustrations/vallenar.png`, `assets/illustrations/mejillones/Mejillones.png`, `assets/illustrations/san-esteban.png`.
  - **Se puede hacer a partir de cualquier foto** con el skill `paisaje-grabado` (`skills/paisaje-grabado/`). Es un tratamiento de la foto, no un dibujo: parte del contorno azul `#7A80A3` del PSD de Antonio (que conserva la imagen), con un grabado suave curvado por la propia foto, línea nítida en los bordes y cielo blanco. Nada se mueve de lugar.
  - Foto ideal: vista ancha y frontal, horizonte a media altura, cerros al fondo, plano abierto al medio, textura adelante, cielo azul despejado y luz pareja. Con cielo nublado se pasa la máscara del cielo de Photoshop (Select › Sky).
  - El skill también trae la réplica exacta del PSD de Antonio (`--modo psd`: contorno suave azul con velo lila `#D0D1E0`). El PSD está en `uploads/ilustración FHL.psd`.
  - Para el editor de gráficas del kit, `--transparente` entrega solo el azul sobre fondo transparente, que es como el editor usa las panorámicas.
- **Isométricas de usos de espacios:** para mostrar plazas o territorios en uso. Por hacer.

Reglas: la ilustración no se recorta ni lleva texto encima. Claude no dibuja ilustraciones propias; se encargan o se toman de una serie de un mismo autor, recoloreada a la paleta. La panorámica azul hecha desde una foto con `paisaje-grabado` sí vale, porque sale de la foto.

---

## Piezas de redes y documentos

Lo que cada pieza tiene de propio. Todo lo demás (escala, grilla, color, recursos) sale de las secciones de arriba. Cada pieza parte de la última hecha del mismo tipo.

- **Posts, carruseles e historias:** post de 1080 × 1350 px (grilla de 6 columnas × 10 filas, margen 43,2 px) e historia de 1080 × 1920. Carrusel con portada de foto en duotono carbón sobre azul (Encuesta Bicentenario UC, 9 láminas, `2026\11_NOVIEMBRE\Post Encuesta Bicentenario`). Inauguraciones con fotos a sangre en serie (Arica, 4 láminas). Curso o webinar con portada, "qué aprenderás" y "a quién" más una historia (Localizando la Resiliencia). El enlace de postulación va en el texto para pegar, no en la imagen.
- **Convocatoria de cargo ("Buscamos…"):** va sobre mesh o sobre trama, no sobre fondo claro. Se entrega con una versión de cada fondo (Encargado/a de Diálogo Territorial, Zona Norte, 1 de diciembre).
- **Fichas y propuestas en carta:** hoja de 816 × 1056 px (8,5 × 11 in) con la escala del brochure y margen de 56 px. Franja azul de 8 px arriba y naranja abajo, portada de foto de 436 px con velo azul desde abajo, bajada en light de 27 px, cifras y listas separadas por una línea fina naranja arriba. Se exporta a PDF desde el HTML (Propuesta Localab y Ficha Podcast, `2026\12_DICIEMBRE`).
- **Invitación con mapa de recorrido:** 768 × 1024 px; mapa en el tercio superior (412 px), bloque verde con la palabra "Invitación", título, bajada y cuerpo justificado, y los tres logos al pie sobre una línea. Se arma en Canva; las medidas están en `medidas-originales.md` (IP3 Punitaqui, `2026\11_NOVIEMBRE`).
- **Boletín LinkedIn:** portada, una imagen por zona y una de destacado; el texto va en LinkedIn y no lleva color. Lo arma el skill `boletin-linkedin`.
- **Comunicación interna:** cada pieza tiene su generador en `Proyectos\` y se regenera por persona.
  - *Saludo de cumpleaños* (`cumpleanos`): lienzo de 2000 × 571, salida de 8042 × 2296; foto en duotono carbón sobre blanco. **Excepción pedida por Antonio:** replica la plantilla de Illustrator y conserva el título en mayúsculas y la pastilla carbón; no se corrige con las reglas del sistema.
  - *Nuevo ingreso* (`nuevo-ingreso`): 7577 × 3250 px; el texto se propone antes de generar y no se reemplaza `assets\fondo.jpg`.
  - *Credencial* (`credenciales`): 53 × 85 mm con 2 mm de sangrado (57 × 89 mm). Fondo mesh, foto en círculo, logo y QR dentro de la zona de información (2,5 mm del corte), y la foto bajo la ranura del cordón. Se imprime en hojas de 500 × 330 mm según la matriz de la imprenta.

---

## Web: interacción y botones

Interacción en la web:
- Tarjetas: al pasar el mouse sube la sombra, sin mover ni cambiar color.
- Botones: al pasar el mouse suben 1 px y cambian de relleno dentro de la paleta, sin oscurecer (tabla de abajo).
- Enlaces de acción: de azul a naranja.
- Transiciones de 0,25 s (`--transition-base`); sin animaciones decorativas.

### Botones

La referencia es el botón del Hero de huellalocal.cl (decidido el 2026-11-25): radio 5 px (`--radius-button`), Montserrat 600, borde de 1,5 px y sin sombra. Alto 48 px con texto de 16 px; tamaño chico (`sm`), 44 px con texto de 14 px. Las variantes `dark` y el tamaño `lg` quedan retirados.

| Variante | Dónde | En reposo | Al pasar el mouse y con foco |
| --- | --- | --- | --- |
| `primary` | Acción principal | Relleno naranja, texto blanco | Relleno blanco, borde naranja, texto carbón |
| `secondary` | Sobre blanco o gris claro | Borde azul, texto carbón | Relleno azul, texto blanco |
| `inverse` | Sobre azul o foto | Borde y texto blancos | Relleno blanco, texto azul |

El foco de teclado lleva además un contorno de 3 px, azul (blanco sobre azul o foto), separado 3 px.

Radios: botones 5 px; tarjetas web 10 px; paneles grandes 16 px.

---

## Índice de archivos

```
styles.css                         Punto de entrada (solo importa los tokens)
readme.md                          Este documento
SKILL.md                           Instrucciones para agentes

tokens/
  colors.css                       Paleta y alias semánticos
  typography.css                   Montserrat, escala, pesos, interlineado
  spacing.css                      Espaciado, márgenes, radios, sombras (web)
  effects.css                      Transiciones, grano, mesh, velos de foto
  icons.css                        Material Symbols y clase .icon

assets/
  brand/                           Logos color, blanco y negro; firma; sello FECU Social
  illustrations/                   Panorámicas azules de territorios
  textures/                        Degradé azul y textura de papel
  partners/                        Logos de aliados (Ministerio de Desarrollo Social)

skills/
  paisaje-grabado/                 Foto de paisaje -> panorámica azul tipo grabado (script, instrucciones y ejemplo)

guidelines/brand-documents.card.html   Documentos formales (invitaciones, cartas, convenios)
templates/                         Firma de correo y pliego de firmas (generar.py + LEEME con las medidas)
caso-de-estudio/                   La biblia de la marca: identidad, presentaciones, otras piezas y mantención
herramientas/auditoria/            Revisa tamaños, márgenes, solapes y colores de una pieza
uploads/                           Solo el PSD base de paisaje-grabado
```

---

## Pendientes

- **Cifras:** definir con qué filtros del Visor se toma cada cifra de cada producto, y dejarlo escrito junto a la cifra.
- **Colores extra en los tokens:** la paleta definitiva son los 7 colores del caso de estudio (decidido el 2026-11-19). En `tokens/colors.css` aún quedan el periwinkle `#8488BC` (marcos de posts) y el verde musgo `#78AA6D`; salen de los tokens, y hay que revisar qué piezas los usan antes de quitarlos.
- **Pastillas:** erradicadas también en la web. Queda por retirar el radio de 9999 px de los tokens.
- **Uso del amarillo:** definir dónde y cuánto.
- **Íconos, tipografía y márgenes:** pulirlos (tamaños y trazo de los íconos, escala tipográfica, márgenes).
- **Ilustraciones isométricas** de usos de espacios.
- **Láminas por iniciativa** (Punitaqui, Taltal, Freirina): sumar sus reglas al caso de estudio.
- **Caso de estudio:** agregar los módulos de posts y de comunicación interna con las piezas nuevas.
