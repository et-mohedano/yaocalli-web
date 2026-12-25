// Observatorio Político-Electoral, Hidalgo 2027. Los datos viven en JSON porque también los leen
// astro.config.mjs (lastmod del sitemap) y scripts/build-imagenes-observatorio.mjs.
// Cómo agregar o actualizar un municipio: ver README.md.
import datosMunicipios from './observatorio/municipios.json';
import datosCoordinaciones from './observatorio/coordinaciones.json';
import datosAprobados from './observatorio/aprobados-hidalgo.json';
import mapa from './hidalgo-municipios.json';

/** `aprobado`: está en la lista oficial del partido. `registro`: la persona o la prensa difundió su solicitud. `aspiracion`: se reporta el interés, sin solicitud difundida. */
export type EstadoPerfil = 'aprobado' | 'registro' | 'aspiracion';

export interface Perfil {
  nombre: string;
  /** Clasificación descriptiva de la actividad. Nunca un juicio sobre la persona. */
  trayectoria: string;
  texto: string;
  estado: EstadoPerfil;
  fecha?: string;
  /** Claves de FUENTES. Vacío: el dato viene de la lámina y falta enlazar la nota original. */
  fuentes: string[];
  /** true si no aparece en la lámina y se sumó en la versión web. */
  agregado?: boolean;
}

export interface MunicipioObservatorio {
  slug: string;
  nombre: string;
  nombreCorto: string;
  corte: string;
  /** Corte impreso en la lámina, si la ficha se actualizó después. */
  corteLamina?: string;
  publicado: string;
  actualizado: string;
  /** Nombre de archivo en src/assets/observatorio/, sin extensión. */
  lamina: string;
  /** Segunda lámina, cuando los perfiles no caben en una. */
  lamina2?: string;
  /** Claves de FUENTES que respaldan la lectura y no están en ningún perfil. */
  fuentesLectura?: string[];
  resumen: string;
  lectura: string;
  /** En orden alfabético por apellido. */
  perfiles: Perfil[];
  /** Aspiraciones reportadas en otros partidos. */
  otros: { texto: string; fuente: string }[];
  fuentesLamina: string;
  /** Encuesta publicada por un tercero. Siempre con población, fechas y fuente. */
  medicion?: {
    pregunta: string;
    poblacion: string;
    levantamiento: string;
    datos: { etiqueta: string; valor: number }[];
    nota: string;
    fuente: string;
  };
}

export interface EntidadCoordinaciones {
  nombre: string;
  registros: number;
  universo: number;
  patron: string;
  detalle: string;
  mujeres?: number;
  hombres?: number;
  otras?: number;
  /** Cómo nombrar a `otras`, en singular. */
  otrasEtiqueta?: string;
}

export const FUENTES: Record<string, { medio: string; titulo: string; url: string }> = {
  'zunoticia-mandujano': {
    medio: 'Zunoticia, 17 de octubre de 2026',
    titulo: 'Toño Mandujano se registra para coordinador y toma delantera en redes',
    url: 'https://www.zunoticia.com/noticias-de-hidalgo/2026/10/17/tono-mandujano-se-registra-para-coordinador-y-toma-delantera-en-redes/',
  },
  'zunoticia-moguel': {
    medio: 'Zunoticia, 22 de octubre de 2026',
    titulo: 'Gabi Moguel se registra para la coordinación municipal de Morena',
    url: 'https://www.zunoticia.com/noticias-de-hidalgo/2026/10/22/gabi-moguel-se-registra-para-la-coordinacion-municipal-de-morena/',
  },
  'jornada-moguel': {
    medio: 'La Jornada Hidalgo, 22 de octubre de 2026',
    titulo: 'Gaby Moguel anuncia su registro en Morena Huejutla',
    url: 'https://lajornadahidalgo.com/gaby-moguel-registro-coordinacion-municipal-morena-huejutla/',
  },
  'criterio-quien': {
    medio: 'Criterio Hidalgo, 19 de noviembre de 2026',
    titulo: '¿Quién es quién entre los aspirantes de Morena para las elecciones de 2027?',
    url: 'https://criteriohidalgo.com/noticias/hidalgo/quien-es-quien-entre-los-aspirantes-de-morena-para-las-elecciones-de-2027',
  },
  'milenio-promedio': {
    medio: 'Milenio, 4 de noviembre de 2026',
    titulo: 'Coordinaciones Municipales de Morena tienen 4 aspirantes en promedio',
    url: 'https://www.milenio.com/politica/coordinaciones-municipales-morena-4-aspirantes-promedio',
  },
  'universal-badillo': {
    medio: 'El Universal Hidalgo, 17 de diciembre de 2026',
    titulo: 'Raúl Badillo buscará nuevamente la alcaldía de Huejutla en 2027',
    url: 'https://www.eluniversalhidalgo.com.mx/municipios/raul-badillo-buscara-nuevamente-la-alcaldia-de-huejutla-en-2027/',
  },
  'zunoticia-benito': {
    medio: 'Zunoticia, 13 de octubre de 2026',
    titulo: 'No basta levantar la mano, hay que conocer el territorio: Benito Ángeles',
    url: 'https://www.zunoticia.com/noticias-de-hidalgo/2026/10/13/no-basta-levantar-la-mano-hay-que-conocer-el-territorio-benito-angeles/',
  },
  'zunoticia-huazalingo': {
    medio: 'Zunoticia, 30 de octubre de 2026',
    titulo: 'Delegado de Huazalingo se registró por Morena a la Coordinación Municipal',
    url: 'https://www.zunoticia.com/noticias-de-hidalgo/2026/10/30/delegado-de-huazalingo-se-registro-por-morena-a-la-coordinacion-municipal/',
  },
  'silla-huazalingo': {
    medio: 'La Silla Rota Hidalgo, columna El Centinela, 12 de noviembre de 2026',
    titulo: 'Alcaldesa quiere reelección',
    url: 'https://lasillarota.com/hidalgo/el-centinela/2026/11/12/el-centinela-537237.html',
  },
  'zunoticia-xochiatipan': {
    medio: 'Zunoticia, 6 de octubre de 2026',
    titulo: 'Morenistas en Xochiatipan organizan trabajo político para el 2027',
    url: 'https://www.zunoticia.com/noticias-de-hidalgo/2026/10/06/morenistas-en-xochiatipan-organizan-trabajo-politico-para-el-2027/',
  },
  'jornada-xochiatipan': {
    medio: 'La Jornada Hidalgo, 18 de octubre de 2026',
    titulo: 'Exalcalde panista busca candidatura de Morena en Xochiatipan',
    url: 'https://lajornadahidalgo.com/exalcalde-panista-busca-candidatura-de-morena-en-xochiatipan/',
  },
  'universal-xochiatipan': {
    medio: 'El Universal Hidalgo, 8 de diciembre de 2026',
    titulo: 'Regidores de Morena denuncian a exalcalde de Xochiatipan ante dirigencia nacional',
    url: 'https://www.eluniversalhidalgo.com.mx/municipios/regidores-de-morena-denuncian-a-exalcalde-de-xochiatipan-ante-dirigencia-nacional/',
  },
  'jornada-encuesta-pachuca': {
    medio: 'La Jornada Hidalgo, 7 de diciembre de 2026',
    titulo: 'Morena y Jorge Reyes encabezan las preferencias rumbo a la elección de Pachuca en 2027',
    url: 'https://lajornadahidalgo.com/morena-y-jorge-reyes-encabezan-las-preferencias-rumbo-a-la-eleccion-de-pachuca-en-2027/',
  },
  'universal-reyes': {
    medio: 'El Universal Hidalgo, 22 de octubre de 2026',
    titulo: 'Jorge Reyes se registra en Morena para buscar coordinación en Pachuca',
    url: 'https://www.eluniversalhidalgo.com.mx/metropoli/jorge-reyes-se-registra-en-morena-para-buscar-coordinacion-en-pachuca/',
  },
  'criterio-reyes': {
    medio: 'Criterio Hidalgo, 22 de octubre de 2026',
    titulo: 'Jorge Reyes se registra en Morena para buscar continuidad en Pachuca',
    url: 'https://www.criteriohidalgo.com/noticias/hidalgo/jorge-reyes-se-registra-en-morena-para-buscar-continuidad-en-pachuca',
  },
  'criterio-tonatiuh': {
    medio: 'Criterio Hidalgo, 20 de octubre de 2026',
    titulo: 'Tonatiuh Herrera busca coordinación de Morena en Pachuca',
    url: 'https://criteriohidalgo.com/noticias/tonatiuh-herrera-busca-coordinacion-de-morena-en-pachuca',
  },
  'quadratin-navor': {
    medio: 'Quadratín Hidalgo, 16 de junio de 2026',
    titulo: 'Renuncia Navor Rojas a Profeco; confirma interés por alcaldía de Pachuca',
    url: 'https://hidalgo.quadratin.com.mx/principal/renuncia-navor-rojas-a-profeco-confirma-interes-por-alcaldia-de-pachuca/',
  },
  'zunoticia-rigober': {
    medio: 'Zunoticia, 26 de octubre de 2026',
    titulo: 'Se registró Rigober Aragón en el proceso de elección para la Coordinación Municipal',
    url: 'https://www.zunoticia.com/noticias-de-hidalgo/2026/10/26/se-registro-rigober-aragon-en-el-proceso-de-eleccion-para-la-coordinacion-municipal/',
  },
  'zunoticia-cutberto': {
    medio: 'Zunoticia, 3 de diciembre de 2026',
    titulo: 'No me he vendido, mantengo mis ideales: Cutberto Arriaga',
    url: 'https://www.zunoticia.com/noticias-de-hidalgo/2026/12/03/no-me-he-vendido-mantengo-mis-ideales-cutberto-arriaga/',
  },
  'zunoticia-alipio': {
    medio: 'Zunoticia, 13 de octubre de 2026',
    titulo: 'Acepta Alipio Flores que busca ser Coordinador Municipal de Morena',
    url: 'https://www.zunoticia.com/noticias-de-hidalgo/2026/10/13/acepta-alipio-flores-que-busca-ser-coordinador-municipal-de-morena/',
  },
  'zunoticia-monterrubio': {
    medio: 'Zunoticia, 5 de diciembre de 2026',
    titulo: 'Sin cargar culpas ajenas: Monterrubio',
    url: 'https://www.zunoticia.com/noticias-de-hidalgo/2026/12/05/sin-cargar-culpas-ajenas-monterrubio/',
  },
  'criterio-jaltocan': {
    medio: 'Criterio Hidalgo, 6 de noviembre de 2026',
    titulo: 'Cabildo de Jaltocán: cinco integrantes no acreditan estudios superiores',
    url: 'https://criteriohidalgo.com/noticias/hidalgo/cabildo-de-jaltocan-cinco-integrantes-no-acreditan-estudios-superiores',
  },
  'zunoticia-natanael': {
    medio: 'Zunoticia, 11 de octubre de 2026',
    titulo: 'Natanael Hernández Vite se registra como aspirante de Morena a la alcaldía de Huautla',
    url: 'https://www.zunoticia.com/noticias-de-hidalgo/2026/10/11/natanael-hernandez-vite-se-registra-como-aspirante-de-morena-a-la-alcaldia-de-huautla/',
  },
  'silla-huautla': {
    medio: 'La Silla Rota Hidalgo, columna El Centinela, 13 de diciembre de 2026',
    titulo: 'El Centinela',
    url: 'https://lasillarota.com/hidalgo/el-centinela/2026/12/13/el-centinela-541647.html',
  },
  'universal-doralicia': {
    medio: 'El Universal Hidalgo, 19 de abril de 2024',
    titulo: 'Tumban a candidato de Morena y registran a exdiputada',
    url: 'https://www.eluniversalhidalgo.com.mx/municipios/tumban-a-candidato-de-morena-y-registran-a-exdiputada/',
  },
  'congreso-doralicia': {
    medio: 'Congreso de Hidalgo',
    titulo: 'Segundo informe de la diputada Doralicia Martínez Bautista, LXIV Legislatura (PDF)',
    url: 'https://www.congreso-hidalgo.gob.mx/trabajo_legislativo/trabajo_diputados/archivos/SEGUNDO-INFORME-DORALICIA-MARTINEZ.pdf',
  },
  'huautla-cronologia': {
    medio: 'Ayuntamiento de Huautla',
    titulo: 'Cronología de presidentes municipales',
    url: 'https://huautla.gob.mx/tu-municipio/cronologia-de-presidentes',
  },
  'zunoticia-verde-huautla': {
    medio: 'Zunoticia, columna Espejeando, 26 de noviembre de 2026',
    titulo: 'Espejeando',
    url: 'https://www.zunoticia.com/noticias-de-hidalgo/2026/11/26/espejeando-243/',
  },
  'ramales-oaxaca': {
    medio: 'Rosy Ramales, 24 de diciembre de 2026',
    titulo: 'Morena aprueba 68 registros definitivos para coordinaciones municipales en Oaxaca',
    url: 'https://rosyramales.com/morena-aprueba-68-registros-definitivos-para-coordinaciones-municipales-en-oaxaca/',
  },
  'elefante-tamaulipas': {
    medio: 'Elefante Blanco, 24 de diciembre de 2026',
    titulo: 'Morena define coordinaciones en 18 municipios rumbo a 2027',
    url: 'https://elefanteblanco.mx/2026/12/24/morena-define-coordinaciones-en-18-municipios-rumbo-a-2027/',
  },
  'infobae-nogales': {
    medio: 'Infobae, 24 de diciembre de 2026',
    titulo: 'Morena define Sonora: Marcela Valenzuela se queda con la coordinación en Nogales',
    url: 'https://www.infobae.com/mexico/2026/12/24/morena-define-sonora-marcela-valenzuela-se-queda-con-la-coordinacion-en-nogales/',
  },
  'jornada-edomex': {
    medio: 'La Jornada Estado de México, 24 de diciembre de 2026',
    titulo: 'Morena revela segunda lista de coordinaciones de la transformación, pero después la baja',
    url: 'https://lajornadaestadodemexico.com/morena-revela-segunda-lista-de-coordinaciones-de-la-transformacion-pero-despues-la-baja/',
  },
  'ejecentral-cdmx': {
    medio: 'Eje Central, 23 de diciembre de 2026',
    titulo: 'Morena aprueba a Erika Rosales y Roberto Mejía como coordinadores de Xochimilco y Tláhuac en CDMX; perfil y trayectoria',
    url: 'https://www.ejecentral.com.mx/nuestro-eje/morena-aprueba-a-erika-rosales-y-roberto-mejia-como-coordinadores-de-xochimilco-y-tlahuac-en-cdmx-perfil-y-trayectoria',
  },
  'reto-puebla': {
    medio: 'Reto Diario, 23 de diciembre de 2026',
    titulo: 'Morena publica lista de 100 perfiles aprobados para coordinaciones municipales en Puebla; excluye a la capital',
    url: 'https://retodiario.com/politica/2026/12/23/morena-publica-lista-de-100-perfiles-aprobados-para-coordinaciones-municipales-en-puebla-excluye-a-la-capital',
  },
  'jornada-aprobados': {
    medio: 'La Jornada Hidalgo, 23 de diciembre de 2026',
    titulo: 'Morena aprueba registros para coordinaciones en 15 municipios de Hidalgo',
    url: 'https://lajornadahidalgo.com/morena-aprueba-registros-para-coordinaciones-en-15-municipios-de-hidalgo/',
  },
  'milenio-aprobados': {
    medio: 'Milenio, 23 de diciembre de 2026',
    titulo: 'Define Morena Hidalgo los primeros 15 coordinadores municipales para encarar comicios de 2027',
    url: 'https://www.milenio.com/politica/morena-hidalgo-15-coordinadores-municipales-2027',
  },
  'ieeh-diputaciones': {
    medio: 'Instituto Estatal Electoral de Hidalgo',
    titulo: 'Integración de la LXVI Legislatura del Congreso local 2024-2027 (PDF)',
    url: 'https://ieehidalgo.org.mx/images/procesos/Proceso_2023-2024/Fin/Integracion_Diputaciones_2024.pdf',
  },
  'criterio-comisiones': {
    medio: 'Criterio Hidalgo',
    titulo: '¿Cuántas comisiones del Congreso de Hidalgo presidirán Morena y sus aliados?',
    url: 'https://criteriohidalgo.com/noticias/hidalgo/cuantas-comisiones-del-congreso-de-hidalgo-presidiran-morena-y-sus-aliados',
  },
  'milenio-concejos': {
    medio: 'Milenio',
    titulo: 'Concejos municipales: conoce a los integrantes que han sido definidos',
    url: 'https://www.milenio.com/politica/concejos-municipales-conoce-a-los-integrantes-que-han-sido-definidos',
  },
  'huichapan-presupuesto': {
    medio: 'Ayuntamiento de Huichapan',
    titulo: 'Presupuesto de Egresos 2025 (PDF)',
    url: 'https://www.huichapan.gob.mx/contable/2025/files/PresupuestodeEgresos2025.pdf',
  },
  'criterio-tepehuacan': {
    medio: 'Criterio Hidalgo',
    titulo: 'Exige el alcalde trabajo constante de regidores',
    url: 'https://criteriohidalgo.com/noticias/hidalgo/exige-el-alcalde-trabajo-constante-de-regidores',
  },
  'criterio-guillermo': {
    medio: 'Criterio Hidalgo',
    titulo: 'Hay “aviadores” en la alcaldía de Tlanchinol, acusa regidora',
    url: 'https://criteriohidalgo.com/noticias/regiones/huasteca/hay-aviadores-en-la-alcaldia-de-tlanchinol-acusa-regidora',
  },
  convocatoria: {
    medio: 'Morena, 6 de octubre de 2026',
    titulo: 'Convocatoria para las coordinaciones municipales en Hidalgo (PDF)',
    url: 'https://cdn.morena.app/cdn/websites_docs/33/f53aaab7-8b30-42b4-bdd4-b620e4fb099e.pdf',
  },
  'criterio-convocatoria': {
    medio: 'Criterio Hidalgo, 9 de octubre de 2026',
    titulo: 'Morena abre registro para Coordinaciones Municipales; Hidalgo entra en el proceso',
    url: 'https://criteriohidalgo.com/noticias/morena-abre-registro-para-coordinaciones-municipales-hidalgo-entra-en-el-proceso',
  },
  'vanguardia-convocatoria': {
    medio: 'Vanguardia, 8 de octubre de 2026',
    titulo: 'Morena abre registro para coordinaciones municipales en 30 entidades',
    url: 'https://vanguardia.com.mx/noticias/mexico/morena-abre-registro-para-coordinaciones-municipales-en-30-entidades-MH24015449',
  },
  'silla-desmiente': {
    medio: 'La Silla Rota Hidalgo, 21 de diciembre de 2026',
    titulo: 'Morena Hidalgo desmiente listas de coordinadores municipales en redes',
    url: 'https://lasillarota.com/hidalgo/estado/2026/12/21/morena-hidalgo-desmiente-listas-de-coordinadores-municipales-en-redes-542627.html',
  },
};

/** Respaldan el calendario del proceso, común a todos los municipios. */
export const FUENTES_PROCESO = ['convocatoria', 'criterio-convocatoria', 'vanguardia-convocatoria', 'silla-desmiente', 'jornada-aprobados', 'milenio-aprobados'];

export const ESTADOS: Record<EstadoPerfil, { etiqueta: string; significado: string }> = {
  aprobado: {
    etiqueta: 'Registro aprobado',
    significado: 'La Comisión Nacional de Elecciones de Morena publicó su registro para la coordinación. La candidatura se define en otro proceso.',
  },
  registro: {
    etiqueta: 'Solicitud difundida',
    significado: 'La persona o la prensa hizo pública su solicitud de registro. Falta que el partido la apruebe.',
  },
  aspiracion: {
    etiqueta: 'Aspiración reportada',
    significado: 'Se reporta su interés en la coordinación, y no localizamos una solicitud de registro difundida.',
  },
};

export const PROCESO: { fecha: string; titulo: string; texto: string; hecho: boolean }[] = [
  { fecha: '6 de octubre de 2026', titulo: 'Convocatoria', texto: 'El Comité Ejecutivo Nacional de Morena aprueba la convocatoria para Hidalgo.', hecho: true },
  { fecha: '8 al 18 de octubre', titulo: 'Registro en línea', texto: 'Cada persona puede solicitar una sola coordinación municipal.', hecho: true },
  { fecha: '21 de diciembre', titulo: 'Listas desmentidas', texto: 'La dirigencia estatal pide desestimar las listas que circulan en redes.', hecho: true },
  { fecha: '23 de diciembre', titulo: 'Primera lista oficial', texto: 'La Comisión Nacional de Elecciones publica 15 registros aprobados en Hidalgo.', hecho: true },
  { fecha: '31 de diciembre', titulo: 'Fecha límite', texto: 'Plazo de la convocatoria para publicar los registros aprobados. Faltan 69 municipios.', hecho: false },
];

/** Primera lista oficial de Hidalgo, en orden alfabético por municipio. */
export const aprobados = {
  ...datosAprobados,
  perfiles: datosAprobados.perfiles.map((p) => {
    const territorio = mapa.municipios.find((t) => t.nombre === p.municipio);
    if (!territorio) throw new Error(`Observatorio: "${p.municipio}" no existe en hidalgo-municipios.json`);
    for (const clave of p.fuentes) if (!FUENTES[clave]) throw new Error(`Observatorio: falta la fuente "${clave}" (${p.municipio})`);
    return { ...p, territorio };
  }),
};
export const RUTA_APROBADOS = '/observatorio/registros-aprobados-hidalgo-2027/';

const comparar = new Intl.Collator('es-MX').compare;

export const municipios = (datosMunicipios as MunicipioObservatorio[])
  .map((m) => {
    const territorio = mapa.municipios.find((t) => t.nombre === m.nombre);
    if (!territorio) throw new Error(`Observatorio: "${m.nombre}" no existe en hidalgo-municipios.json`);
    for (const clave of [...m.perfiles.flatMap((p) => p.fuentes), ...(m.fuentesLectura ?? []), ...m.otros.map((o) => o.fuente), ...(m.medicion ? [m.medicion.fuente] : [])]) {
      if (!FUENTES[clave]) throw new Error(`Observatorio: falta la fuente "${clave}" (${m.nombre})`);
    }
    return { ...m, territorio };
  })
  .sort((a, b) => comparar(a.nombre, b.nombre));

export type MunicipioConTerritorio = (typeof municipios)[number];

export const TOTAL_PERFILES = municipios.reduce((n, m) => n + m.perfiles.length, 0);

export const coordinaciones = {
  ...datosCoordinaciones,
  entidades: datosCoordinaciones.entidades as EntidadCoordinaciones[],
  totalRegistros: datosCoordinaciones.entidades.reduce((n, e) => n + e.registros, 0),
  totalUniverso: datosCoordinaciones.entidades.reduce((n, e) => n + e.universo, 0),
};

/** "20 de diciembre de 2026". Las fechas son días sin hora, así que se leen en UTC. */
export function fechaLarga(iso: string) {
  return new Date(iso).toLocaleDateString('es-MX', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}

const LAMINAS = import.meta.glob<{ default: ImageMetadata }>('../assets/observatorio/*.jpg', { eager: true });

export function getLamina(nombre: string): ImageMetadata {
  const modulo = LAMINAS[`../assets/observatorio/${nombre}.jpg`];
  if (!modulo) throw new Error(`Observatorio: falta la lámina ${nombre}.jpg`);
  return modulo.default;
}
