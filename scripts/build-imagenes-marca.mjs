// Genera los PNG e ICO de marca a partir de los SVG fuente. Correr solo si cambia el diseño:
//   node scripts/build-imagenes-marca.mjs
// Redes sociales, iOS y algunos buscadores no aceptan SVG. Los archivos generados se versionan.
// El texto de la imagen OG usa Georgia y Arial: correrlo en un equipo que las tenga instaladas.
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const PUBLICO = new URL('../public/', import.meta.url);
const OBSIDIANA = '#14110F';
const ruta = (nombre) => new URL(nombre, PUBLICO);

const favicon = await readFile(ruta('favicon.svg'), 'utf8');
// Fondo a sangre: iOS y Android aplican su propia máscara y dejarían ver el margen transparente.
const iconoLleno = favicon.replace(/<rect[^>]*\/>/, `<rect width="120" height="120" fill="${OBSIDIANA}"/>`);

const png = (svg, lado) =>
  sharp(Buffer.from(svg), { density: 600 }).resize(lado, lado).png({ compressionLevel: 9 }).toBuffer();

/** ICO con imágenes PNG embebidas. */
function ico(imagenes) {
  const cabecera = Buffer.alloc(6 + 16 * imagenes.length);
  cabecera.writeUInt16LE(1, 2);
  cabecera.writeUInt16LE(imagenes.length, 4);
  let desplazamiento = cabecera.length;
  imagenes.forEach(({ lado, datos }, i) => {
    const o = 6 + 16 * i;
    cabecera.writeUInt8(lado, o);
    cabecera.writeUInt8(lado, o + 1);
    cabecera.writeUInt16LE(1, o + 4);
    cabecera.writeUInt16LE(32, o + 6);
    cabecera.writeUInt32LE(datos.length, o + 8);
    cabecera.writeUInt32LE(desplazamiento, o + 12);
    desplazamiento += datos.length;
  });
  return Buffer.concat([cabecera, ...imagenes.map((i) => i.datos)]);
}

await writeFile(
  ruta('favicon.ico'),
  ico(await Promise.all([16, 32, 48].map(async (lado) => ({ lado, datos: await png(favicon, lado) })))),
);
await writeFile(ruta('apple-touch-icon.png'), await png(iconoLleno, 180));
await writeFile(ruta('icon-192.png'), await png(iconoLleno, 192));
await writeFile(ruta('icon-512.png'), await png(iconoLleno, 512));
await sharp(await readFile(ruta('images/marca/yaocalli-og.svg')), { density: 144 })
  .resize(1200, 630)
  .png({ compressionLevel: 9 })
  .toFile(fileURLToPath(ruta('images/marca/yaocalli-og.png')));
