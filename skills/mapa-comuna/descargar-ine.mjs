// Baja del INE (Censo 2017, servicios ArcGIS públicos) las localidades rurales, las zonas urbanas
// y el límite de una comuna, y deja el SVG de localidades que usa armar-lamina.mjs.
// Uso: node descargar-ine.mjs "FREIRINA" <carpeta-de-salida>
// Es el mismo procedimiento con el que se hizo la de Freirina (2026-10-22).
import fs from 'node:fs';
import path from 'node:path';

const comuna = (process.argv[2] || '').toUpperCase();
const outDir = path.resolve(process.argv[3] || '.');
if (!comuna) { console.error('Uso: node descargar-ine.mjs "COMUNA" <carpeta>'); process.exit(1); }
fs.mkdirSync(outDir, { recursive: true });

const SERVICIOS = {
  localidades: 'https://services3.arcgis.com/Dhl01RVOOnbjTdY7/arcgis/rest/services/LOCALIDADES_RURALES_C17_AREA/FeatureServer/0',
  urbano: 'https://services3.arcgis.com/Dhl01RVOOnbjTdY7/arcgis/rest/services/ZONAS_URBANAS_Censo2017/FeatureServer/0',
  comuna: 'https://services.arcgis.com/r7t1P5pnkoOLRdhr/arcgis/rest/services/División_Político_Administrativa_y_Censal/FeatureServer/2',
};
const consulta = async url => {
  const q = new URLSearchParams({ where: `NOM_COMUNA LIKE '${comuna}%'`, outFields: '*', outSR: '4326', f: 'geojson' });
  const r = await fetch(url + '/query?' + q);
  if (!r.ok) throw new Error('HTTP ' + r.status + ' en ' + url);
  const j = await r.json(); if (j.error) throw new Error(JSON.stringify(j.error));
  return j.features || [];
};
const [locTodas, urb, com] = await Promise.all(['localidades', 'urbano', 'comuna'].map(k => consulta(SERVICIOS[k])));
const loc = locTodas.filter(f => !/^INDETERMINAD/i.test(f.properties.NOM_LOCALI || ''));
if (locTodas.length !== loc.length) console.log(`Se omiten ${locTodas.length - loc.length} zonas "Indeterminada" (este formato no las dibuja).`);
if (!loc.length) { console.error('Sin localidades para "' + comuna + '". Revisa el nombre (mayúsculas, con tildes como en el INE).'); process.exit(2); }
console.log(`${comuna}: ${loc.length} localidades rurales, ${urb.length} zonas urbanas, ${com.length} límite comunal`);
for (const f of loc) console.log('  localidad:', f.properties.NOM_LOCALI, '| distrito', f.properties.DISTRITO);
for (const f of urb) console.log('  zona urbana:', f.properties.URBANO, '| distrito', f.properties.DISTRITO);
fs.writeFileSync(path.join(outDir, 'ine-localidades.geojson'), JSON.stringify(loc));
fs.writeFileSync(path.join(outDir, 'ine-urbano.geojson'), JSON.stringify(urb));
fs.writeFileSync(path.join(outDir, 'ine-comuna.geojson'), JSON.stringify(com));

// ---------- a SVG (proyección plana con el coseno de la latitud media) ----------
const poligonos = g => g.type === 'Polygon' ? [g.coordinates] : g.coordinates;
const todos = [...loc, ...urb];
let lat = 0, n = 0, minX = 1e9, minY = 1e9, maxX = -1e9, maxY = -1e9;
for (const f of todos) for (const p of poligonos(f.geometry)) for (const r of p) for (const c of r) { lat += c[1]; n++; }
const k = Math.cos((lat / n) * Math.PI / 180);
const proj = ([lon, la]) => [lon * k, -la];
for (const f of todos) for (const p of poligonos(f.geometry)) for (const r of p) for (const c of r) {
  const [x, y] = proj(c); minX = Math.min(minX, x); maxX = Math.max(maxX, x); minY = Math.min(minY, y); maxY = Math.max(maxY, y); }
const W = 1600, M = 60, s = (W - 2 * M) / (maxX - minX), H = Math.round((maxY - minY) * s + 2 * M);
const P = c => { const [x, y] = proj(c); return [(x - minX) * s + M, (y - minY) * s + M]; };
const r1 = v => Math.round(v * 10) / 10;
const d = g => { let o = ''; for (const poly of poligonos(g)) for (const ring of poly) {
  const pts = []; for (const c of ring) { const [x, y] = P(c).map(r1); const l = pts[pts.length - 1]; if (!l || l[0] !== x || l[1] !== y) pts.push([x, y]); }
  if (pts.length >= 3) o += 'M' + pts.map(p => p[0] + ' ' + p[1]).join('L') + 'Z'; } return o; };
const menores = new Set(['de', 'del', 'la', 'las', 'los', 'el', 'y']);
const nombre = t => t.toLowerCase().split(' ').map((w, i) => i && menores.has(w) ? w : w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
const slug = t => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const orden = [...loc].sort((a, b) => a.properties.NOM_LOCALI.localeCompare(b.properties.NOM_LOCALI));
let svg = `<?xml version="1.0" encoding="UTF-8"?>
<!-- Comuna de ${nombre(comuna)}: localidades rurales y zonas urbanas, Censo 2017. Fuente: INE (Cartografía censal 2017). -->
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<g id="localidades">
`;
const usados = {};
for (const f of orden) { const b = slug(f.properties.NOM_LOCALI); usados[b] = (usados[b] || 0) + 1; f.id = usados[b] > 1 ? b + '-' + usados[b] : b; if (usados[b] > 1) console.log('AVISO: nombre repetido "' + f.properties.NOM_LOCALI + '"; el segundo queda con id ' + f.id + ' (revisa si es la misma localidad en dos trozos).'); }
for (const f of orden) svg += `  <path id="${f.id}" data-nombre="${nombre(f.properties.NOM_LOCALI)}" data-distrito="${f.properties.DISTRITO}" fill="#E3E5ED" fill-rule="evenodd" d="${d(f.geometry)}"/>\n`;
svg += '</g>\n<g id="limite-urbano">\n';
// id "urbano-<nombre de la zona urbana>"; armar-lamina la une a la localidad de ese nombre
urb.forEach((f, i) => { svg += `  <path id="urbano-${slug(f.properties.URBANO || 'zona')}-${i + 1}" data-nombre="${nombre(f.properties.URBANO || 'Zona urbana')}" fill="#E3E5ED" fill-rule="evenodd" d="${d(f.geometry)}"/>\n`; });
svg += '</g>\n</svg>\n';
// unidades del SVG por km (para la barra de escala): 1 grado de latitud = 111,32 km
const unidadesPorKm = s / 111.32;
const salida = path.join(outDir, 'localidades-' + slug(comuna) + '.svg');
fs.writeFileSync(salida, svg);
console.log('SVG:', salida);
console.log('unidadesPorKm (para el config):', +unidadesPorKm.toFixed(2));
