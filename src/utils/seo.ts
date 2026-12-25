import { ORGANIZACION } from '../data/organizacion';
import { REDES_SOCIALES } from './contacto';

const SITIO = 'https://consultorayaocalli.com';
const LOGO = `${SITIO}/icon-512.png`;

/** Imagen destacada de toda página que no define la suya. Se genera con scripts/build-imagenes-marca.mjs. */
export const IMAGEN_POR_DEFECTO = {
  src: '/images/marca/yaocalli-og.png',
  alt: 'Yaocalli Consultoría y Estrategia: la casa donde el dato se vuelve decisión',
  ancho: 1200,
  alto: 630,
} as const;

/** JSON-LD de sitio, solo en el inicio: indica a Google el nombre que debe mostrar. */
export function jsonLdSitio() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: ORGANIZACION.nombreCorto,
    alternateName: ORGANIZACION.nombre,
    url: `${SITIO}/`,
    inLanguage: 'es-MX',
  };
}

/** JSON-LD de ruta de navegación, en páginas de detalle. */
export function jsonLdMigas(migas: { nombre: string; ruta: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [{ nombre: 'Inicio', ruta: '/' }, ...migas].map((miga, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: miga.nombre,
      item: `${SITIO}${miga.ruta}`,
    })),
  };
}

/** JSON-LD de organización — 4_Guia_SEO_y_Medicion_Yaocalli.html, bloque 1, "en todas las páginas". */
export function jsonLdOrganizacion() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: ORGANIZACION.nombre,
    description: ORGANIZACION.descripcion,
    url: `${SITIO}/`,
    logo: LOGO,
    image: `${SITIO}${IMAGEN_POR_DEFECTO.src}`,
    areaServed: ORGANIZACION.areaServida.map((nombre) => ({
      '@type': nombre === ORGANIZACION.estado ? 'State' : 'Country',
      name: nombre,
    })),
    knowsAbout: ORGANIZACION.knowsAbout,
    sameAs: REDES_SOCIALES.map((red) => red.url),
  };
}

/** JSON-LD de servicio — bloque 2, "en cada ficha". */
export function jsonLdServicio(serviceType: string, description: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType,
    provider: { '@type': 'ProfessionalService', name: ORGANIZACION.nombre },
    areaServed: { '@type': 'State', name: ORGANIZACION.estado },
    audience: { '@type': 'Audience', audienceType: 'Gobiernos municipales y estatales, campañas políticas' },
    description,
  };
}

/** JSON-LD de artículo: publicaciones y fichas del Observatorio. `ruta` es la ruta de la página, con diagonales. */
export function jsonLdArticulo(opts: {
  titulo: string;
  descripcion: string;
  fechaPublicacion: string;
  fechaModificacion: string;
  autor: string;
  ruta: string;
  imagen?: string;
  /** Persona de la que trata la página. */
  sobre?: { nombre: string; cargo: string };
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: opts.titulo,
    image: new URL(opts.imagen ?? IMAGEN_POR_DEFECTO.src, SITIO).href,
    description: opts.descripcion,
    datePublished: opts.fechaPublicacion,
    dateModified: opts.fechaModificacion,
    author: { '@type': opts.autor === ORGANIZACION.nombre ? 'Organization' : 'Person', name: opts.autor },
    publisher: {
      '@type': 'Organization',
      name: ORGANIZACION.nombre,
      logo: { '@type': 'ImageObject', url: LOGO },
    },
    mainEntityOfPage: `${SITIO}${opts.ruta}`,
    ...(opts.sobre && { about: { '@type': 'Person', name: opts.sobre.nombre, jobTitle: opts.sobre.cargo } }),
  };
}

/** JSON-LD de video de YouTube, en la página donde se reproduce. */
export function jsonLdVideo(opts: { titulo: string; descripcion: string; youtube: string; publicado: string; segundos: number }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: opts.titulo,
    description: opts.descripcion,
    thumbnailUrl: `https://i.ytimg.com/vi/${opts.youtube}/hqdefault.jpg`,
    uploadDate: opts.publicado,
    duration: `PT${opts.segundos}S`,
    embedUrl: `https://www.youtube-nocookie.com/embed/${opts.youtube}`,
    inLanguage: 'es-MX',
  };
}

/** JSON-LD de conjunto de datos, en páginas con una tabla propia. */
export function jsonLdConjuntoDatos(opts: {
  nombre: string;
  descripcion: string;
  ruta: string;
  corte: string;
  modificado: string;
  variables: string[];
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Dataset',
    name: opts.nombre,
    description: opts.descripcion,
    url: `${SITIO}${opts.ruta}`,
    creator: { '@type': 'Organization', name: ORGANIZACION.nombre, url: `${SITIO}/` },
    dateModified: opts.modificado,
    temporalCoverage: opts.corte,
    spatialCoverage: ORGANIZACION.pais,
    variableMeasured: opts.variables,
    inLanguage: 'es-MX',
    isAccessibleForFree: true,
  };
}

/** JSON-LD de preguntas frecuentes — bloque 4, "en fichas de servicio". Solo describe lo visible en pantalla. */
export function jsonLdFaq(items: { pregunta: string; respuesta: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.pregunta,
      acceptedAnswer: { '@type': 'Answer', text: item.respuesta },
    })),
  };
}
