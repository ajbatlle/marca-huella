// Arma la lámina A1 de una comuna (localidades con achurado de puntos) a partir de
// un SVG de localidades y un config JSON. Uso: node armar-lamina.mjs <config.json>
// Dependencia: npm i polygon-clipping (en esta carpeta). Detalle en SKILL.md.
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
const require = createRequire(import.meta.url);
const pc = require('polygon-clipping');

const aqui = path.dirname(fileURLToPath(import.meta.url));
const cfgPath = path.resolve(process.argv[2] || '');
if (!process.argv[2]) { console.error('Uso: node armar-lamina.mjs <config.json>'); process.exit(1); }
const cfg = JSON.parse(fs.readFileSync(cfgPath, 'utf8'));
const base = path.dirname(cfgPath);
const rel = p => path.resolve(base, p);

// Marco del mapa en la lámina A1 (viewBox 1683.8 x 2383.9) y columnas de etiquetas
const MARCO = { x0: 102, y0: 113.4, x1: 1581.7, y1: 2263.2 };
const COL_IZQ = 841.9, COL_DER = 1450.6, SEP_ETIQ = 49;
const aviso = [];
const must = (c, m) => { if (!c) throw new Error(m); };

// ---------- lectura de la fuente ----------
const src = fs.readFileSync(rel(cfg.mapa), 'utf8');
const anillos = d => d.split(/(?=M)/).filter(x => x.trim()).map(p => {
  const n = p.match(/-?\d+\.?\d*/g).map(Number); const r = [];
  for (let i = 0; i < n.length; i += 2) r.push([n[i], n[i + 1]]); return r;
});
const aPoligono = d => { let acc = null; for (const r of anillos(d)) { const q = [[r]]; acc = acc ? pc.xor(acc, q) : q; } return acc; };
const leer = grupo => {
  const g = src.match(new RegExp('<g id="' + grupo + '"[\\s\\S]*?</g>'));
  const o = {};
  if (g) for (const m of g[0].matchAll(/<path id="([^"]*)"[^>]*? d="([^"]*)"/g)) o[m[1]] = aPoligono(m[2]);
  return o;
};
const loc = leer('localidades');
const urb = leer('limite-urbano');
// zonas urbanas: se unen a la localidad del mismo nombre (id "urbano-<nombre>-N"); "fusionar" fuerza pares a mano
const pares = cfg.fusionar || Object.keys(urb).map(u => {
  const nom = (u.match(/^urbano-(.*)-\d+$/) || u.match(/^(.*)-urbano(?:-\d+)?$/) || [])[1];
  if (!nom || !loc[nom]) { aviso.push('La zona urbana "' + u + '" no coincide con ninguna localidad: dile a mano en "fusionar".'); return null; }
  return [nom, u];
}).filter(Boolean);
for (const [b, c] of pares) {
  const fuente = loc[c] || urb[c];
  must(loc[b] && fuente, 'fusionar: no encuentro ' + b + ' o ' + c);
  loc[b] = pc.union(loc[b], fuente);
}
const ids = Object.keys(loc);
const nombres = {};
for (const m of src.matchAll(/<path id="([^"]*)" data-nombre="([^"]*)"/g)) nombres[m[1]] = m[2];

// ---------- transformación al marco ----------
let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
for (const id of ids) for (const poly of loc[id]) for (const r of poly) for (const [x, y] of r) {
  x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
}
const esc = Math.min((MARCO.x1 - MARCO.x0) / (x1 - x0), (MARCO.y1 - MARCO.y0) / (y1 - y0));
const tx = MARCO.x0 + ((MARCO.x1 - MARCO.x0) - (x1 - x0) * esc) / 2 - x0 * esc;
const ty = MARCO.y0 + ((MARCO.y1 - MARCO.y0) - (y1 - y0) * esc) / 2 - y0 * esc;
const T = ([x, y]) => [x * esc + tx, y * esc + ty];
const f = n => +n.toFixed(2);
const dePoly = g => g.map(poly => poly.map(r => 'M' + r.slice(0, -1).map(p => { const q = T(p); return f(q[0]) + ' ' + f(q[1]); }).join('L') + 'Z').join('')).join('');

// ---------- geometría auxiliar (en coordenadas de lámina) ----------
const anillosL = id => loc[id].flatMap(poly => poly.map(r => r.map(T)));
const dentro = (id, x, y) => { let c = false; for (const r of anillosL(id)) for (let i = 0; i < r.length; i++) {
  const p = r[i], q = r[(i + 1) % r.length];
  if ((p[1] > y) !== (q[1] > y) && x < p[0] + (y - p[1]) * (q[0] - p[0]) / (q[1] - p[1])) c = !c; } return c; };
const distBorde = (id, x, y) => { let m = 1e9; for (const r of anillosL(id)) for (let i = 0; i < r.length; i++) {
  const p = r[i], q = r[(i + 1) % r.length]; const dx = q[0] - p[0], dy = q[1] - p[1];
  const t = Math.max(0, Math.min(1, ((x - p[0]) * dx + (y - p[1]) * dy) / (dx * dx + dy * dy || 1)));
  m = Math.min(m, Math.hypot(x - (p[0] + t * dx), y - (p[1] + t * dy))); } return m; };
const polo = id => { // punto interior más alejado del borde
  const rs = anillosL(id); let bx = 1e9, by = 1e9, ex = -1e9, ey = -1e9;
  for (const r of rs) for (const [x, y] of r) { bx = Math.min(bx, x); ex = Math.max(ex, x); by = Math.min(by, y); ey = Math.max(ey, y); }
  let mejor = { d: -1, x: 0, y: 0 };
  const paso = Math.max(3, Math.max(ex - bx, ey - by) / 60);
  for (let y = by; y <= ey; y += paso) for (let x = bx; x <= ex; x += paso) if (dentro(id, x, y)) {
    const d = distBorde(id, x, y); if (d > mejor.d) mejor = { d, x, y }; }
  return mejor;
};
const intervalos = (id, y) => { const xs = []; for (const r of anillosL(id)) for (let i = 0; i < r.length; i++) {
  const p = r[i], q = r[(i + 1) % r.length];
  if ((p[1] <= y) !== (q[1] <= y)) xs.push(p[0] + (y - p[1]) * (q[0] - p[0]) / (q[1] - p[1])); }
  xs.sort((a, b) => a - b); const o = []; for (let i = 0; i + 1 < xs.length; i += 2) o.push([xs[i], xs[i + 1]]); return o; };
const puntoEnY = (id, y) => { // centro del tramo más ancho de la localidad a esa altura
  for (const dy of [0, 4, -4, 8, -8, 14, -14, 22, -22, 34, -34]) {
    const iv = intervalos(id, y + dy); if (iv.length) { const m = iv.sort((a, b) => (b[1] - b[0]) - (a[1] - a[0]))[0]; return { x: (m[0] + m[1]) / 2, y: y + dy }; } }
  return null;
};

// ---------- plantilla y piezas ----------
let s = fs.readFileSync(path.join(aqui, 'plantilla-lamina-A1.svg'), 'utf8');
const patron = fs.readFileSync(path.join(aqui, 'patron-puntos.svg'), 'utf8').trim();
const glifo = tipo => { // círculo + glifo de la leyenda (APR o planta)
  const cy = tipo === 'planta' ? 1982 : 1936;
  const m = s.match(new RegExp('<g>\\s*<circle class="cls-\\d+" cx="1315.3" cy="' + cy + '" r="17"/>[\\s\\S]*?</g>'));
  must(m, 'no encuentro el ícono ' + tipo + ' en la leyenda'); return m[0];
};

let mapa = '<g id="localidades" fill-rule="evenodd" stroke="#fff" stroke-width="3" stroke-linejoin="round">\n';
for (const id of ids) mapa += `    <path id="${id}" fill="url(#trama-c)" d="${dePoly(loc[id])}"/>\n`;
mapa += '  </g>\n';
let U = null; for (const id of ids) U = U ? pc.union(U, loc[id]) : loc[id];
mapa += `  <g id="contorno-comunal">\n    <path class="cls-4" d="${U.map(p => p[0]).map(r => 'M' + r.slice(0, -1).map(q => { const t = T(q); return f(t[0]) + ' ' + f(t[1]); }).join('L') + 'Z').join('')}"/>\n  </g>\n`;

// etiquetas dentro del polígono
for (const e of cfg.interior || []) {
  const id = e.id || e; const p = polo(id); const nom = (nombres[id] || id);
  const ancho = nom.length * 0.6 * (e.tam || 30);
  if (p.d * 2 < ancho) aviso.push(`"${nom}" no cabe dentro (${f(p.d * 2)} de ancho libre, necesita ~${f(ancho)}): pásala a guías.`);
  const lineas = e.lineas || [nom];
  mapa += `  <g id="nombre-${id}">\n` + lineas.map((t, i) =>
    `    <text class="cls-17" text-anchor="middle" transform="translate(${f(p.x + (e.dx || 0))} ${f(p.y + 10 + (e.dy || 0) + i * 42)})"><tspan x="0" y="0">${t}</tspan></text>`).join('\n') + '\n  </g>\n';
}

// guías: etiquetas en columnas con línea horizontal hasta un punto dentro de la localidad
const columna = (lista, lado) => {
  const filas = lista.map(e => { const id = e.id || e; const p = polo(id); return { id, e, y: e.y ?? p.y }; }).sort((a, b) => a.y - b.y);
  for (let i = 1; i < filas.length; i++) if (filas[i].y - filas[i - 1].y < SEP_ETIQ && filas[i].e.y == null) filas[i].y = filas[i - 1].y + SEP_ETIQ;
  let out = '';
  for (const r of filas) {
    const pt = puntoEnY(r.id, r.y);
    if (!pt) { aviso.push(`Sin punto para la guía de "${nombres[r.id] || r.id}" a y=${f(r.y)}: dale otro "y".`); continue; }
    const nom = nombres[r.id] || r.id;
    const xl = r.e.xcol ?? (lado === 'izq' ? COL_IZQ : COL_DER);
    out += `  <line class="cls-7" x1="${f(pt.x)}" y1="${f(r.y)}" x2="${xl}" y2="${f(r.y)}"/>\n  <circle class="cls-9" cx="${f(pt.x)}" cy="${f(r.y)}" r="6.3"/>\n`;
    out += `  <g id="nombre-${r.id}"><text class="cls-17" text-anchor="${lado === 'izq' ? 'end' : 'start'}" transform="translate(${lado === 'izq' ? xl - 6 : xl + 8} ${f(r.y + 8)})"><tspan x="0" y="0">${nom}</tspan></text></g>\n`;
  }
  return out;
};
mapa += columna(cfg.guias?.izq || [], 'izq') + columna(cfg.guias?.der || [], 'der');
// etiquetas bajo el mapa (localidades angostas sin espacio a los lados): línea vertical hasta el texto
for (const e of cfg.guias?.abajo || []) {
  const pt = puntoEnY(e.id, e.y); if (!pt) { aviso.push('Sin punto para la guía inferior de ' + e.id); continue; }
  const nom = nombres[e.id] || e.id, yt = e.yTexto ?? 2326;
  const cx = Math.max(pt.x, nom.length * 0.6 * 30 / 2 + 40);
  mapa += `  <line class="cls-7" x1="${f(pt.x)}" y1="${f(pt.y)}" x2="${f(pt.x)}" y2="${f(yt - 30)}"/>
  <circle class="cls-9" cx="${f(pt.x)}" cy="${f(pt.y)}" r="6.3"/>
`;
  mapa += `  <g id="nombre-${e.id}"><text class="cls-17" text-anchor="middle" transform="translate(${f(cx)} ${yt})"><tspan x="0" y="0">${nom}</tspan></text></g>
`;
}

// íconos (APR / planta) en coordenadas de la fuente
if ((cfg.iconos || []).length) {
  mapa += '  <g id="iconos">\n';
  for (const ic of cfg.iconos) { const [x, y] = T([ic.x, ic.y]);
    mapa += `    <g transform="translate(${f(x - 1315.3)} ${f(y - (ic.tipo === 'planta' ? 1982 : 1936))})">${glifo(ic.tipo).replace(/^<g>|<\/g>$/g, '')}</g>\n`; }
  mapa += '  </g>\n';
}

// ---------- escala ----------
if (cfg.unidadesPorKm) {
  const L = 10 * cfg.unidadesPorKm * esc, xi = 1581.7 - L;
  s = s.replace(/(<rect class="cls-19" )x="[\d.]+" y="([\d.]+)" width="[\d.]+"/, `$1x="${f(xi)}" y="$2" width="${f(L / 2)}"`);
  s = s.replace(/(<rect class="cls-24" )x="[\d.]+" y="([\d.]+)" width="[\d.]+"/, `$1x="${f(xi + L / 2)}" y="$2" width="${f(L / 2)}"`);
  s = s.replace(/translate\(1298\.3 2032\.8\)/, `translate(${f(xi)} 2032.8)`);
  s = s.replace(/translate\(1556\.4 2032\.8\)/, `translate(${f(1581.7 - 50)} 2032.8)`);
} else aviso.push('Falta "unidadesPorKm": la barra de escala queda con el valor de Freirina (10 km).');

// ---------- ensamblar ----------
s = s.replace('<!--PATRON-->', patron).replace('<!--MAPA-->', mapa);
s = s.replace('{{PRETITULO}}', cfg.pretitulo || 'Comuna de').replace('{{TITULO}}', cfg.titulo);
const salida = rel(cfg.salida);
fs.writeFileSync(salida, s);
console.log('Lámina escrita en', salida, '| escala', f(esc), '| localidades', ids.length);
for (const a of aviso) console.log('AVISO:', a);
