// @ts-check
import { readdirSync, readFileSync } from 'node:fs';

import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import sitemap from '@astrojs/sitemap';

// Fecha de modificación de cada nota y ficha del Observatorio, para <lastmod>. Las demás páginas no tienen una fecha
// confiable, y Google ignora lastmod en todo el sitio si no corresponde a cambios reales.
const DIR_BLOG = new URL('./src/content/blog/', import.meta.url);
const DIR_OBSERVATORIO = new URL('./src/data/observatorio/', import.meta.url);
const leerJson = (/** @type {string} */ archivo) => JSON.parse(readFileSync(new URL(archivo, DIR_OBSERVATORIO), 'utf8'));
/** @type {{ slug: string, actualizado: string }[]} */
const fichas = leerJson('municipios.json');
/** @type {string} */
const fechaNacional = leerJson('coordinaciones.json').actualizado;
/** @type {{ actualizado: string, perfiles: { slug: string, trayecto: unknown[] }[] }} */
const aprobados = leerJson('aprobados-hidalgo.json');
const fechaAprobados = aprobados.actualizado;
const RUTA_APROBADOS = '/observatorio/registros-aprobados-hidalgo-2027/';
// Sin trayectoria documentada, la página lleva noindex y queda fuera del sitemap.
const sinDocumentar = aprobados.perfiles.filter((p) => p.trayecto.length === 0).map((p) => `${RUTA_APROBADOS}${p.slug}/`);
const fechaObservatorio = [fechaNacional, fechaAprobados, ...fichas.map((m) => m.actualizado)].sort().at(-1);

/** @type {Map<string, string | undefined>} */
const fechasPaginas = new Map([
  ['/observatorio/', fechaObservatorio],
  ['/observatorio/coordinaciones-municipales-2027/', fechaNacional],
  [RUTA_APROBADOS, fechaAprobados],
  ...aprobados.perfiles.map((p) => /** @type {[string, string]} */ ([`${RUTA_APROBADOS}${p.slug}/`, fechaAprobados])),
  ...fichas.map((m) => /** @type {[string, string]} */ ([`/observatorio/${m.slug}/`, m.actualizado])),
  ...readdirSync(DIR_BLOG).filter((archivo) => archivo.endsWith('.md')).map((archivo) => {
    const texto = readFileSync(new URL(archivo, DIR_BLOG), 'utf8');
    const fecha = (/** @type {string} */ campo) => texto.match(new RegExp(`^${campo}:\\s*(\\S+)`, 'm'))?.[1];
    return /** @type {[string, string | undefined]} */ ([`/publicaciones/${archivo.replace(/\.md$/, '')}/`, fecha('updatedDate') ?? fecha('pubDate')]);
  }),
]);

// https://astro.build/config
// "site" es el dominio de producción. También está en src/utils/seo.ts y public/robots.txt.
export default defineConfig({
  site: 'https://consultorayaocalli.com',
  trailingSlash: 'always',
  vite: {
    plugins: [tailwindcss()]
  },

  integrations: [
    sitemap({
      // Páginas de prospección privada para un cliente específico: no se listan.
      filter: (page) => !page.includes('/propuestas/') && !sinDocumentar.some((ruta) => page.endsWith(ruta)),
      serialize(item) {
        const fecha = fechasPaginas.get(new URL(item.url).pathname);
        return fecha ? { ...item, lastmod: new Date(fecha).toISOString() } : item;
      },
    })
  ]
});