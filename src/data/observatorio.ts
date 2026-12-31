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

/** Un hecho de la trayectoria. `fuente` es una clave de FUENTES, o null si falta enlazar la nota original. */
export interface HitoTrayecto {
  periodo: string;
  texto: string;
  fuente: string | null;
}

/** Persona con registro aprobado en Hidalgo. Cada una tiene página propia. */
export interface PerfilAprobado {
  municipio: string;
  municipioCorto: string;
  nombre: string;
  slug: string;
  trayectoria: string;
  cargo: string;
  texto: string;
  foto: { credito: string; url?: string };
  trayecto: HitoTrayecto[];
  /** Al publicar el video, basta con agregar esto: la página lo muestra y lo declara en JSON-LD. */
  video?: { youtube: string; publicado: string; segundos: number };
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
  'silla-perfiles': {
    medio: 'La Silla Rota Hidalgo, 24 de diciembre de 2026',
    titulo: 'A esto se dedican los perfiles aprobados por Morena para candidatos a alcaldes en Hidalgo',
    url: 'https://lasillarota.com/hidalgo/estado/2026/12/24/a-esto-se-dedican-los-perfiles-aprobados-por-morena-para-candidatos-543019.html',
  },
  'silla-sancion-2022': {
    medio: 'La Silla Rota Hidalgo, 2022 (copia archivada)',
    titulo: 'Inhabilitan por un año a exalcalde de Francisco I. Madero (el título se refiere a Lucas Pablo Guzmán Isidro)',
    url: 'https://web.archive.org/web/20220307235435/https://hidalgo.lasillarota.com/estados/inhabilitan-por-un-ano-a-exalcalde-de-francisco-i-madero/625040',
  },
  'linkedin-perez-camargo': {
    medio: 'LinkedIn, consultado el 29 de diciembre de 2026',
    titulo: 'Perfil de Juan José Pérez Camargo',
    url: 'https://www.linkedin.com/in/juan-jos%C3%A9-p%C3%A9rez-camargo-70974814a/',
  },
  'grito-perez-camargo': {
    medio: 'Grito Informativo, 12 de noviembre de 2020',
    titulo: 'Joven presidente del Concejo Municipal de Francisco I. Madero pone el ejemplo',
    url: 'https://periodicogritoinformativo.com/2020/11/12/joven-presidente-del-concejo-municipal-de-francisco-i-madero-pone-el-ejemplo/',
  },
  'camara-miranda': {
    medio: 'Cámara de Diputados, LXIII Legislatura',
    titulo: 'Currícula de Hilda Miranda Miranda',
    url: 'https://sitllxiii.diputados.gob.mx/curricula.php?dipt=984',
  },
  'camara-protesta-2018': {
    medio: 'Cámara de Diputados, 3 de abril de 2018',
    titulo: 'Rinden protesta 31 nuevos diputados del PRI, PAN, PRD, Morena, PVEM y MC',
    url: 'http://www5.diputados.gob.mx/index.php/esl/Comunicacion/Agencia-de-Noticias/2018/Abril/03/9606-Rinden-protesta-31-nuevos-diputados-del-PRI-PAN-PRD-Morena-PVEM-y-MC',
  },
  'milenio-miranda': {
    medio: 'Milenio, 19 de septiembre de 2020',
    titulo: 'Hilda Miranda va por Mineral de la Reforma; TEEH ratifica candidatura',
    url: 'https://www.milenio.com/politica/hilda-miranda-mineral-reforma-teeh-ratifica-candidatura',
  },
  'silla-miranda': {
    medio: 'La Silla Rota Hidalgo, 29 de junio de 2024',
    titulo: 'Hilda Miranda levanta la mano para coordinar bancada de Morena',
    url: 'https://lasillarota.com/hidalgo/estado/2024/6/29/hilda-miranda-levanta-la-mano-para-coordinar-bancada-de-morena-en-en-siguiente-legislatura-402276.html',
  },
  'focus-miranda': {
    medio: 'Focus Hidalgo',
    titulo: 'Hilda Miranda cierra segundo año legislativo con 86 iniciativas presentadas',
    url: 'https://www.focushidalgopachuca.com/post/hilda-miranda-cierra-segundo-a%C3%B1o-legislativo-con-86-iniciativas-presentadas',
  },
  'grito-cruz-suplente': {
    medio: 'Grito Informativo, 27 de abril de 2024',
    titulo: 'No dejaremos al municipio en manos de oportunistas: Heriberto Cruz',
    url: 'https://periodicogritoinformativo.com/2024/04/27/no-dejaremos-al-municipio-en-manos-de-oportunistas-heriberto-cruz/',
  },
  'grito-cruz-noble': {
    medio: 'Grito Informativo, 19 de mayo de 2026',
    titulo: 'Regidor Heriberto Cruz, padrino de generación de la Secundaria David Noble',
    url: 'https://periodicogritoinformativo.com/2026/05/19/regidor-heriberto-cruz-padrino-de-generacion-y-obsequiara-tableros-profesionales-a-la-secundaria-david-noble/',
  },
  'mixquiahuala-cruz-1': {
    medio: 'Gobierno Municipal de Mixquiahuala, agosto de 2025',
    titulo: 'Primer informe de actividades del regidor Heriberto Cruz Aguilar (PDF)',
    url: 'https://gobiernomixquiahuala.gob.mx/wp-content/uploads/2025/08/HERIBERTO-CRUZ-AGUILAR.pdf',
  },
  'mixquiahuala-cruz-2': {
    medio: 'Gobierno Municipal de Mixquiahuala, 2026',
    titulo: 'Segundo informe de actividades del regidor Heriberto Cruz Aguilar (PDF)',
    url: 'https://gobiernomixquiahuala.gob.mx/wp-content/uploads/2026/09/SEGUNDO-INFORME-HERIBERTO-CRUZ.pdf',
  },
  'plaza-cruz': {
    medio: 'Plaza Juárez, 15 de octubre de 2026',
    titulo: 'Movimiento Ciudadano y regidor formalizan ruptura política',
    url: 'https://plazajuarez.mx/movimiento-ciudadano-y-regidor-formalizan-ruptura-politica/',
  },
  'sep-cruz': {
    medio: 'Registro Nacional de Profesionistas de la SEP, vía Buholegal',
    titulo: 'Cédula profesional de Heriberto Cruz Aguilar',
    url: 'https://www.buholegal.com/2596655/',
  },
  'dnb-escamilla': {
    medio: 'Dun & Bradstreet',
    titulo: 'Construcción e Ingeniería Escamilla, S.A. de C.V.',
    url: 'https://www.dnb.com/business-directory/company-profiles/Construcci%C3%B3n_e_Ingenier%C3%ADa_Escamilla_SA_de_CV.1b50bdd027284b2c1265465753c86a16',
  },
  'silla-quince': {
    medio: 'La Silla Rota Hidalgo, 23 de diciembre de 2026',
    titulo: 'Morena define 15 coordinaciones municipales en Hidalgo; deja fuera a Eduardo Medécigo',
    url: 'https://lasillarota.com/hidalgo/estado/2026/12/23/morena-define-15-coordinaciones-municipales-en-hidalgo-hilda-va-en-mr-542970.html',
  },
  'jornada-listas': {
    medio: 'La Jornada Hidalgo, 23 de diciembre de 2026',
    titulo: 'Listas, 15 coordinaciones municipales de Morena',
    url: 'https://lajornadahidalgo.com/listas-15-coordinaciones-municipales-de-morena/',
  },
  'congreso-moreno': {
    medio: 'Congreso del Estado de Hidalgo',
    titulo: 'Diputado Miguel Ángel Moreno Zamora',
    url: 'https://congresohidalgo.gob.mx/diputado-miguel-angel-moreno-zamora/',
  },
  'congreso-miranda': {
    medio: 'Congreso del Estado de Hidalgo',
    titulo: 'Diputada Hilda Miranda Miranda',
    url: 'https://congresohidalgo.gob.mx/diputada-hilda-miranda-miranda/',
  },
  'congreso-meza': {
    medio: 'Congreso del Estado de Hidalgo',
    titulo: 'Diputado Aldo Meza Hernández',
    url: 'https://congresohidalgo.gob.mx/diputado-aldo-meza-hernandez/',
  },
  'criterio-legislatura': {
    medio: 'Criterio Hidalgo, 4 de septiembre de 2024',
    titulo: 'Hidalgo ya tiene nuevos diputados: toma protesta la LXVI Legislatura',
    url: 'https://criteriohidalgo.com/noticias/hidalgo/hidalgo-ya-tiene-nuevos-diputados-toma-protesta-la-lxvi-legislatura-conocelos',
  },
  'boveda-atitalaquia': {
    medio: 'Bóveda Informativa, 20 de diciembre de 2024',
    titulo: 'Atitalaquia avanza: Informe de los primeros 100 días de la administración municipal',
    url: 'https://bovedainformativa.com.mx/atitalaquia-avanza-informe-de-los-primeros-100-dias-de-la-administracion-municipal/',
  },
  'centinela-cuautepec': {
    medio: 'La Silla Rota Hidalgo, columna El Centinela, 10 de diciembre de 2024',
    titulo: 'El Centinela',
    url: 'https://lasillarota.com/hidalgo/el-centinela/2024/12/10/el-centinela-425648.html',
  },
  'criterio-huichapan-dietas': {
    medio: 'Criterio Hidalgo, 4 de junio de 2026',
    titulo: 'Se bajan el sueldo: municipio de Hidalgo recorta 50 por ciento las dietas de funcionarios',
    url: 'https://criteriohidalgo.com/noticias/hidalgo/se-bajan-el-sueldo-municipio-de-hidalgo-recorta-50-por-ciento-las-dietas-de-funcionarios',
  },
  'criterio-miranda': {
    medio: 'Criterio Hidalgo, 4 de junio de 2025',
    titulo: 'Buscará diputada de Mineral de la Reforma retomar entubamiento del río de las avenidas, a la altura de Tuzos',
    url: 'https://criteriohidalgo.com/noticias/hidalgo/buscara-diputada-de-mineral-de-la-reforma-retomar-entubamiento-del-rio-de-las-avenidas-a-la-altura-de-tuzos',
  },
  'excelsior-miranda': {
    medio: 'Excélsior, 23 de diciembre de 2025',
    titulo: 'Diputada en Hidalgo defiende ley para que solo mujeres sean candidatas',
    url: 'https://www.excelsior.com.mx/nacional/diputada-hidalgo-defiende-ley-que-solo-mujeres-sean-candidatas-no-es-ley-esposa',
  },
  'mixquiahuala-gobierno': {
    medio: 'Gobierno Municipal de Mixquiahuala',
    titulo: 'Integrantes del Ayuntamiento 2024-2027',
    url: 'https://gobiernomixquiahuala.gob.mx/gobierno/',
  },
  'criterio-tulantepec-dietas': {
    medio: 'Criterio Hidalgo, 26 de septiembre de 2024',
    titulo: 'Solo el Cabildo de Tulantepec aprobó disminuir 15% su dieta, en la región Tulancingo',
    url: 'https://criteriohidalgo.com/noticias/regiones/solo-el-cabildo-de-tulantepec-aprobo-disminuir-15-su-dieta-en-la-region-tulancingo',
  },
  'criterio-prieto': {
    medio: 'Criterio Hidalgo, 17 de mayo de 2024',
    titulo: 'Marisol Prieto cuenta con experiencia para gobernar Tecozautla',
    url: 'https://criteriohidalgo.com/noticias/politica/marisol-prieto-cuenta-con-experiencia-para-gobernar-tecozautla',
  },
  'milenio-tecozautla': {
    medio: 'Milenio, 18 de septiembre de 2020',
    titulo: 'IEEH modifica candidaturas de Morena y MC; no saldrán en planillas',
    url: 'https://www.milenio.com/politica/ieeh-modifica-candidaturas-morena-mc-saldran-planillas',
  },
  'criterio-tepehuacan-salud': {
    medio: 'Criterio Hidalgo, 4 de junio de 2026',
    titulo: 'En Tepehuacán es reto prioritario el desabasto de medicamentos, asegura alcalde',
    url: 'https://criteriohidalgo.com/noticias/regiones/en-tepehuacan-es-reto-prioritario-el-desabasto-de-medicamentos-asegura-alcalde',
  },
  'noti7-meza': {
    medio: 'Diario Noti7, 8 de agosto de 2025',
    titulo: 'Primer Informe de Actividades del Diputado Aldo Meza',
    url: 'https://www.diarionoti7.com.mx/?p=86884',
  },
  'ieeh-independientes': {
    medio: 'Instituto Estatal Electoral de Hidalgo',
    titulo: 'Acuerdo IEEH/CG/202/2024 (PDF)',
    url: 'https://ieehidalgo.org.mx/images/sesiones/2024/Mayo/IEEH-CG-202-2024.pdf',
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
  perfiles: (datosAprobados.perfiles as PerfilAprobado[]).map((p) => {
    const fuentes = [...new Set(p.trayecto.flatMap((h) => h.fuente ?? []))];
    const territorio = mapa.municipios.find((t) => t.nombre === p.municipio);
    if (!territorio) throw new Error(`Observatorio: "${p.municipio}" no existe en hidalgo-municipios.json`);
    for (const clave of fuentes) if (!FUENTES[clave]) throw new Error(`Observatorio: falta la fuente "${clave}" (${p.municipio})`);
    return { ...p, territorio, fuentes, ruta: `/observatorio/registros-aprobados-hidalgo-2027/${p.slug}/`, documentado: p.trayecto.length > 0 };
  }),
};
export type AprobadoConTerritorio = (typeof aprobados.perfiles)[number];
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

const RETRATOS = import.meta.glob<{ default: ImageMetadata }>('../assets/observatorio/retratos/*.jpg', { eager: true });

export function getRetrato(slug: string): ImageMetadata {
  const modulo = RETRATOS[`../assets/observatorio/retratos/${slug}.jpg`];
  if (!modulo) throw new Error(`Observatorio: falta el retrato ${slug}.jpg`);
  return modulo.default;
}

export function getLamina(nombre: string): ImageMetadata {
  const modulo = LAMINAS[`../assets/observatorio/${nombre}.jpg`];
  if (!modulo) throw new Error(`Observatorio: falta la lámina ${nombre}.jpg`);
  return modulo.default;
}
