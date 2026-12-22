import { ORGANIZACION } from '../data/organizacion';
import { CORREO_CONTACTO, LINKEDIN_URL } from './contacto';

const SITIO = 'https://www.yaocalli.mx';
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
    email: CORREO_CONTACTO,
    areaServed: ORGANIZACION.areaServida.map((nombre) => ({
      '@type': nombre === ORGANIZACION.estado ? 'State' : 'Country',
      name: nombre,
    })),
    knowsAbout: ORGANIZACION.knowsAbout,
    ...(LINKEDIN_URL !== 'PENDIENTE' ? { sameAs: [LINKEDIN_URL] } : {}),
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

/** JSON-LD de nota metodológica — bloque 3, "en cada publicación". */
export function jsonLdArticulo(opts: {
  titulo: string;
  descripcion: string;
  fechaPublicacion: string;
  fechaModificacion: string;
  autor: string;
  slug: string;
  imagen?: string;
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
    mainEntityOfPage: `${SITIO}/publicaciones/${opts.slug}/`,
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
