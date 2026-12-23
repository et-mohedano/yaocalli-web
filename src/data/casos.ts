// Regla de confidencialidad: este archivo no nombra instituciones ni municipios cliente, no enlaza tableros
// ni documentos de proyecto y redondea las cifras que permitirían identificarlos. Ver CONFLICTOS_DE_DATOS.md.
export interface Caso {
  slug: string;
  titulo: string;
  /** Tipo de institución, nunca su nombre. */
  sector: string;
  /** Una o dos frases para el encabezado y la tarjeta. */
  resumen: string;
  /** Icono de src/components/ui/Icon.astro */
  icono: string;
  serviciosSlugs: string[];
  /** La primera cifra es la que se destaca en la tarjeta. */
  escala: { etiqueta: string; valor: string; icono: string }[];
  elProblema: string;
  queSeHizo: { titulo: string; texto: string }[];
  resultado: string;
  /** Lo que la institución conserva al terminar. */
  quedoInstalado: string[];
  /** Esquema de src/components/case/CasoVisual.astro */
  visual: 'cobertura' | 'indice' | 'triangulacion' | 'red';
  visualTitulo: string;
  visualDescripcion: string;
  /** hasta 60 caracteres, con "| Yaocalli" incluido */
  tituloSEO: string;
  metaDescripcion: string;
  /** imagen destacada: ruta desde public/, PNG o JPG de 1200×630; sin ella se usa la de marca */
  imagen?: string;
  imagenAlt?: string;
}

export const casos: Caso[] = [
  {
    slug: 'auditoria-territorial-transporte-movilidad',
    titulo: 'Auditoría territorial de transporte y movilidad a escala estatal',
    sector: 'Gobierno estatal, movilidad',
    resumen: 'Un estado completo recorrido con encuestas y GPS, con un control de calidad que se puede verificar registro por registro.',
    icono: 'map',
    serviciosSlugs: ['encuestas-y-opinion-publica', 'cartografia-y-analisis-territorial', 'software-y-automatizacion'],
    escala: [
      { etiqueta: 'Encuestas levantadas', valor: '34,818', icono: 'clipboard' },
      { etiqueta: 'Municipios cubiertos', valor: '84', icono: 'map' },
      { etiqueta: 'Rutas registradas con GPS', valor: '1,547', icono: 'network' },
      { etiqueta: 'Encuestadores simultáneos', valor: '80', icono: 'users' },
    ],
    elProblema:
      'La institución necesitaba conocer la infraestructura y la percepción del transporte público y privado en todo el estado. También necesitaba comprobar la calidad de cada dato levantado, porque de él dependían decisiones de regulación.',
    queSeHizo: [
      { titulo: 'Aplicación de campo', texto: 'Desarrollamos una aplicación móvil que captura sin conexión y sincroniza al recuperar señal, con catálogos locales e inicio de sesión único.' },
      { titulo: 'Operativo simultáneo', texto: 'Coordinamos a 80 encuestadores en territorio y dimos seguimiento georreferenciado al avance, municipio por municipio.' },
      { titulo: 'Control de calidad', texto: 'Un equipo de gabinete limpió los datos, revisó su consistencia y eliminó duplicados mientras el campo seguía activo.' },
      { titulo: 'Análisis geoespacial', texto: 'Cruzamos las rutas registradas con la red de caminos y con datos demográficos del INEGI para calcular la cobertura real del servicio.' },
      { titulo: 'Percepción de usuarios', texto: 'Analizamos las encuestas con matrices de correlación para medir eficiencia y satisfacción.' },
    ],
    resultado:
      'La institución recibió una auditoría verificable a escala estatal y puede repetir el ejercicio en periodos futuros con las mismas herramientas.',
    quedoInstalado: ['Aplicación de captura en campo', 'Base de datos geoespacial', 'Modelo de control de calidad'],
    visual: 'cobertura',
    visualTitulo: 'Cómo se calcula la cobertura de una ruta',
    visualDescripcion: 'Cada ruta registrada con GPS genera un área de influencia. Al cruzarla con la población se ve qué zonas tienen servicio y cuáles quedan fuera.',
    tituloSEO: 'Auditoría de transporte y movilidad estatal | Yaocalli',
    metaDescripcion:
      'Censo territorial de transporte en 84 municipios: 34,818 encuestas, 1,547 rutas registradas con GPS y análisis geoespacial con control de calidad.',
  },
  {
    slug: 'indice-municipal-prioridad-asistencia-social',
    titulo: 'Índice de prioridad para la asistencia social',
    sector: 'Gobierno municipal, asistencia social',
    resumen: 'Un puntaje de 0 a 100 que ayuda a decidir a quién apoyar primero y deja registro de cada decisión.',
    icono: 'target',
    serviciosSlugs: ['indices-y-priorizacion', 'tableros-y-visualizacion', 'software-y-automatizacion'],
    escala: [
      { etiqueta: 'Escala del índice', valor: '0 a 100', icono: 'target' },
      { etiqueta: 'Dimensiones ponderadas', valor: '6', icono: 'layers' },
      { etiqueta: 'Registros valorados', valor: 'Más de 400', icono: 'clipboard' },
      { etiqueta: 'Niveles de prioridad', valor: '4', icono: 'bar-chart' },
    ],
    elProblema:
      'El organismo necesitaba asignar sus apoyos con criterios verificables. Había que identificar quién los necesita más y lograr que dos personas distintas, frente al mismo caso, llegaran a la misma valoración.',
    queSeHizo: [
      { titulo: 'Instrumento de valoración', texto: 'Diseñamos un cuestionario que traduce la condición social de una persona y su hogar a un puntaje continuo, con seis dimensiones ponderadas.' },
      { titulo: 'Fundamento documental', texto: 'Cada pregunta se vinculó con un referente internacional, nacional o local y con una regla de cálculo que se puede revisar.' },
      { titulo: 'Niveles de prioridad', texto: 'El puntaje clasifica cada solicitud en cuatro niveles que orientan la incorporación al padrón y la frecuencia de atención.' },
      { titulo: 'Ajuste con evidencia', texto: 'Un comité puede ajustar el puntaje dentro de un margen acotado, siempre con evidencia documentada.' },
      { titulo: 'Plataforma de operación', texto: 'Construimos el sistema con expediente digital, reglas versionadas, alertas de revisión e indicadores para la dirección.' },
    ],
    resultado:
      'El personal valora los casos con las mismas reglas y puede explicar por qué una solicitud va antes que otra. La valoración profesional sigue al centro: el índice la ordena y la hace comparable.',
    quedoInstalado: ['Instrumento y reglas de cálculo documentadas', 'Plataforma con expediente digital', 'Indicadores de proceso y auditoría'],
    visual: 'indice',
    visualTitulo: 'De seis dimensiones a un nivel de prioridad',
    visualDescripcion: 'Las respuestas se agrupan en dimensiones, se suman con su peso y producen un puntaje. El puntaje define el nivel de prioridad.',
    tituloSEO: 'Índice de prioridad de asistencia social | Yaocalli',
    metaDescripcion:
      'Cómo construimos un índice de 0 a 100 puntos para priorizar apoyos sociales en un gobierno municipal, con seis dimensiones y reglas que se pueden auditar.',
  },
  {
    slug: 'diagnostico-participativo-presupuesto-2027',
    titulo: 'Diagnóstico participativo para decidir un presupuesto municipal',
    sector: 'Gobierno municipal, desarrollo social',
    resumen: 'La opinión de quienes usan, enseñan y administran una red de centros comunitarios, convertida en un orden de prioridades de gasto.',
    icono: 'users',
    serviciosSlugs: ['encuestas-y-opinion-publica', 'indices-y-priorizacion', 'tableros-y-visualizacion'],
    escala: [
      { etiqueta: 'Respuestas capturadas', valor: 'Más de 500', icono: 'clipboard' },
      { etiqueta: 'Instrumentos aplicados', valor: '3', icono: 'file-text' },
      { etiqueta: 'Dimensiones analizadas', valor: '6', icono: 'layers' },
      { etiqueta: 'Nivel de confianza', valor: '95%', icono: 'shield' },
    ],
    elProblema:
      'La dependencia necesitaba sustentar con evidencia el presupuesto de su red de centros comunitarios. La demanda crecía más rápido que el equipamiento, y había que decidir qué sede y qué necesidad atender primero.',
    queSeHizo: [
      { titulo: 'Tres instrumentos', texto: 'Preguntamos por separado a personas usuarias, instructoras y administradoras, sobre las mismas seis dimensiones, para poder comparar sus respuestas.' },
      { titulo: 'Diseño de muestra', texto: 'Calculamos escenarios de muestra con su margen de error. En las poblaciones pequeñas se consultó a todas las personas.' },
      { titulo: 'Prueba y capacitación', texto: 'Probamos las preguntas con personas del perfil real y capacitamos a todo el personal aplicador antes de salir a campo.' },
      { titulo: 'Validación estadística', texto: 'Revisamos la consistencia interna de cada escala y construimos índices de 0 a 100 por dimensión.' },
      { titulo: 'Índice de prioridad', texto: 'La evidencia se tradujo en un orden de necesidades por sede y por rubro, consultable en un tablero con filtros.' },
    ],
    resultado:
      'La dependencia cuenta con un orden auditable de necesidades para repartir mejor los recursos que ya tiene. Cuando las tres poblaciones coinciden, la evidencia es más sólida. Cuando difieren, se sabe dónde verificar en campo.',
    quedoInstalado: ['Tablero de resultados con filtros', 'Instrumentos validados y reutilizables', 'Método de cálculo documentado'],
    visual: 'triangulacion',
    visualTitulo: 'Tres miradas sobre la misma necesidad',
    visualDescripcion: 'Las tres poblaciones responden sobre las mismas dimensiones. El contraste entre sus respuestas alimenta el índice de prioridad.',
    tituloSEO: 'Diagnóstico para presupuesto participativo | Yaocalli',
    metaDescripcion:
      'Cómo convertimos más de 500 respuestas de una red de centros comunitarios en un orden de prioridades de gasto para un presupuesto municipal.',
  },
  {
    slug: 'aid-ruts-redes-complejidad-tramites',
    titulo: 'AID-RUTS: análisis de redes de complejidad en trámites gubernamentales',
    sector: 'Gobierno estatal y municipal, simplificación',
    resumen: 'Más de 900 trámites en un solo sistema, con un modelo de redes que muestra dónde se repiten requisitos.',
    icono: 'network',
    serviciosSlugs: ['software-y-automatizacion', 'tableros-y-visualizacion'],
    escala: [
      { etiqueta: 'Trámites digitalizados', valor: 'Más de 900', icono: 'file-text' },
      { etiqueta: 'Usuarios activos diarios', valor: 'Más de 600', icono: 'users' },
      { etiqueta: 'Tiempo de construcción', valor: 'Menos de 2 meses', icono: 'clock' },
      { etiqueta: 'Alcance', valor: 'Estatal y municipal', icono: 'layers' },
    ],
    elProblema:
      'Las dependencias necesitaban simplificar sus trámites y servicios. Antes de cambiar la norma, había que ver cómo se conectan los requisitos entre sí y cuáles detienen más procesos.',
    queSeHizo: [
      { titulo: 'Sistema en producción', texto: 'Desarrollamos en menos de dos meses el sistema que usan a diario más de 600 personas en dependencias estatales y municipales.' },
      { titulo: 'Digitalización', texto: 'Cargamos más de 900 trámites con sus requisitos normativos en una sola base.' },
      { titulo: 'Modelo de redes', texto: 'Representamos cada trámite y cada requisito como nodos conectados para estudiar su complejidad.' },
      { titulo: 'Priorización', texto: 'El análisis de grafos señaló cuellos de botella y requisitos duplicados, y con eso se definió qué trámites intervenir primero.' },
      { titulo: 'Reporte ejecutivo', texto: 'Construimos paneles interactivos para que la dirección siga el avance.' },
    ],
    resultado:
      'Las dependencias eligen qué trámite simplificar con un modelo que muestra dónde está la complejidad, y siguen el avance desde un mismo sistema.',
    quedoInstalado: ['Sistema de gestión de trámites', 'Modelo de redes de requisitos', 'Paneles de avance para la dirección'],
    visual: 'red',
    visualTitulo: 'Un requisito compartido puede detener varios trámites',
    visualDescripcion: 'Cada círculo grande es un trámite y cada punto es un requisito. El requisito que conecta varios trámites es el primero que conviene revisar.',
    tituloSEO: 'AID-RUTS: análisis de trámites de gobierno | Yaocalli',
    metaDescripcion:
      'AID-RUTS: sistema de gestión de trámites con más de 600 usuarios diarios y análisis de redes de complejidad para priorizar la simplificación administrativa.',
  },
];

export function getCasoBySlug(slug: string): Caso | undefined {
  return casos.find((c) => c.slug === slug);
}
