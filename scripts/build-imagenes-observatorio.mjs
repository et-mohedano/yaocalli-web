// Genera las imágenes para compartir (1200×630) del Observatorio. Correr al agregar un municipio
// o cuando cambie su número de perfiles o su fecha de corte:
//   node scripts/build-imagenes-observatorio.mjs
// El texto usa Georgia y Arial: correrlo en un equipo que las tenga instaladas.
import { mkdir, readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const RAIZ = new URL('../', import.meta.url);
const SALIDA = new URL('public/images/observatorio/', RAIZ);
const leer = async (ruta) => JSON.parse(await readFile(new URL(ruta, RAIZ), 'utf8'));

const municipios = await leer('src/data/observatorio/municipios.json');
const coordinaciones = await leer('src/data/observatorio/coordinaciones.json');
const aprobados = await leer('src/data/observatorio/aprobados-hidalgo.json');
const mapa = await leer('src/data/hidalgo-municipios.json');

const fecha = (iso) => new Date(iso).toLocaleDateString('es-MX', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

/** Coloca el trazo de un municipio centrado en un cuadro. */
function silueta(path, { x, y, lado }) {
  const puntos = path.match(/-?[\d.]+,-?[\d.]+/g).map((p) => p.split(',').map(Number));
  const [xs, ys] = [puntos.map((p) => p[0]), puntos.map((p) => p[1])];
  const [x0, y0] = [Math.min(...xs), Math.min(...ys)];
  const [ancho, alto] = [Math.max(...xs) - x0, Math.max(...ys) - y0];
  const s = lado / Math.max(ancho, alto);
  return `<path transform="translate(${x + (lado - ancho * s) / 2},${y + (lado - alto * s) / 2}) scale(${s}) translate(${-x0},${-y0})" d="${path}" fill="#8C4A2F" stroke="#C98F72" stroke-width="${3 / s}"/>`;
}

const reticula = Array.from({ length: 36 }, (_, i) => `M${i * 34} 0V630M0 ${i * 34}H1200`).join('');

function lienzo({ titulo, cifra, detalle, corte, dibujo }) {
  const tamano = titulo.length > 14 ? 74 : 88;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#14110F"/>
  <path d="${reticula}" stroke="#EFE9DE" stroke-opacity="0.07"/>
  ${dibujo}
  <g transform="translate(70,56) scale(0.6)" fill="none" stroke-linejoin="round">
    <path d="M70 106 H106 V14 H14 V106 H50" stroke="#EFE9DE" stroke-width="11"/>
    <path d="M36 86 V70 H60 V54 H84" stroke="#C98F72" stroke-width="10"/>
  </g>
  <text x="156" y="104" font-family="Georgia, serif" font-size="38" fill="#EFE9DE">Yaocalli</text>
  <text x="78" y="222" font-family="Arial, sans-serif" font-size="24" letter-spacing="2" fill="#C98F72">OBSERVATORIO ELECTORAL HIDALGO 2027</text>
  <text x="76" y="318" font-family="Georgia, serif" font-weight="bold" font-size="${tamano}" fill="#EFE9DE">${titulo}</text>
  <text x="78" y="448" font-family="Georgia, serif" font-weight="bold" font-size="96" fill="#C98F72">${cifra}</text>
  <text x="${78 + String(cifra).length * 68 + 20}" y="444" font-family="Arial, sans-serif" font-size="32" fill="#EFE9DE">${detalle}</text>
  <text x="78" y="560" font-family="Arial, sans-serif" font-size="24" fill="#B0A99B">Corte: ${fecha(corte)}</text>
</svg>`;
}

const guardar = (svg, nombre) =>
  sharp(Buffer.from(svg)).png({ compressionLevel: 9, palette: true }).toFile(fileURLToPath(new URL(`${nombre}.png`, SALIDA)));

await mkdir(SALIDA, { recursive: true });

await Promise.all(
  municipios.map((m) => {
    const territorio = mapa.municipios.find((t) => t.nombre === m.nombre);
    return guardar(
      lienzo({ titulo: m.nombre, cifra: m.perfiles.length, detalle: 'aspirantes en Morena', corte: m.corte, dibujo: silueta(territorio.path, { x: 780, y: 145, lado: 350 }) }),
      `${m.slug}-2027`,
    );
  }),
);

const conRegistro = new Set(aprobados.perfiles.map((p) => p.municipio));
const estado = mapa.municipios
  .map((t) => `<path d="${t.path}" fill="${conRegistro.has(t.nombre) ? '#8C4A2F' : '#1E1A17'}" stroke="#C98F72" stroke-width="1.5"/>`)
  .join('');
await guardar(
  lienzo({
    titulo: 'Primera lista',
    cifra: aprobados.perfiles.length,
    detalle: 'registros aprobados',
    corte: aprobados.corte,
    dibujo: `<g transform="translate(740,95) scale(0.43)">${estado}</g>`,
  }),
  'registros-aprobados-hidalgo-2027',
);

// Una imagen por persona con registro aprobado: retrato a la derecha, nombre en dos líneas a la izquierda.
await mkdir(new URL('perfiles/', SALIDA), { recursive: true });
await Promise.all(
  aprobados.perfiles.map(async (p) => {
    const palabras = p.nombre.split(' ');
    const corte = palabras.length - 2;
    const lineas = [palabras.slice(0, corte).join(' '), palabras.slice(corte).join(' ')];
    const retrato = await sharp(fileURLToPath(new URL(`src/assets/observatorio/retratos/${p.slug}.jpg`, RAIZ)))
      .resize(380, 380, { fit: 'cover', position: 'top' })
      .png()
      .toBuffer();
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#14110F"/>
  <path d="${reticula}" stroke="#EFE9DE" stroke-opacity="0.07"/>
  <g transform="translate(70,56) scale(0.6)" fill="none" stroke-linejoin="round">
    <path d="M70 106 H106 V14 H14 V106 H50" stroke="#EFE9DE" stroke-width="11"/>
    <path d="M36 86 V70 H60 V54 H84" stroke="#C98F72" stroke-width="10"/>
  </g>
  <text x="156" y="104" font-family="Georgia, serif" font-size="38" fill="#EFE9DE">Yaocalli</text>
  <text x="78" y="222" font-family="Arial, sans-serif" font-size="24" fill="#C98F72">Observatorio electoral Hidalgo 2027</text>
  ${lineas.map((l, i) => `<text x="76" y="${300 + i * 68}" font-family="Georgia, serif" font-weight="bold" font-size="56" fill="#EFE9DE">${l}</text>`).join('')}
  <text x="78" y="440" font-family="Arial, sans-serif" font-size="34" fill="#C98F72">${p.municipioCorto}</text>
  <text x="78" y="492" font-family="Arial, sans-serif" font-size="26" fill="#EFE9DE">Registro aprobado de Morena</text>
  <text x="78" y="560" font-family="Arial, sans-serif" font-size="24" fill="#B0A99B">Corte: ${fecha(aprobados.corte)}</text>
</svg>`;
    await sharp(Buffer.from(svg))
      .composite([{ input: retrato, left: 750, top: 125 }])
      .png({ compressionLevel: 9, palette: true })
      .toFile(fileURLToPath(new URL(`perfiles/${p.slug}.png`, SALIDA)));
  }),
);

const { entidades } = coordinaciones;
const barras = [...entidades]
  .sort((a, b) => b.registros / b.universo - a.registros / a.universo)
  .map((e, i) => `<rect x="860" y="${120 + i * 18}" width="${(270 * e.registros) / e.universo}" height="11" rx="5" fill="#8C4A2F"/>`)
  .join('');
await guardar(
  lienzo({
    titulo: 'Avance nacional',
    cifra: entidades.reduce((n, e) => n + e.registros, 0),
    detalle: `registros en ${entidades.length} entidades`,
    corte: coordinaciones.corte,
    dibujo: barras,
  }),
  'coordinaciones-municipales-2027',
);
