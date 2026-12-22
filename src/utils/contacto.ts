// Datos de contacto de la firma. El formulario es el único canal de contacto publicado.

/** Formulario de Tally. Los campos y el destino de las respuestas se administran en tally.so. */
export const FORMULARIO_URL = 'https://tally.so/embed/9Nl7D5?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1';

/** Perfiles públicos: se muestran en el pie y en contacto, y alimentan `sameAs` en el JSON-LD. */
export const REDES_SOCIALES = [
  { nombre: 'Facebook', icono: 'facebook', url: 'https://www.facebook.com/profile.php?id=61597915199189' },
] as const;

export const CIUDAD = 'Pachuca de Soto';
export const ESTADO = 'Hidalgo';
export const COBERTURA = 'Todo el estado de Hidalgo';
