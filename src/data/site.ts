/**
 * Datos de la marca personal de Javier Zapata Cuartas.
 *
 * Todo el texto factual (biografía, récords, conferencias, contacto y patrocinadores)
 * está transcrito del sitio actual en WordPress. Para cambiar un dato se edita aquí:
 * los componentes lo pintan solos.
 */

export const site = {
  name: 'Javier Zapata Cuartas',
  shortName: 'Javier Zapata',
  url: 'https://javierzapatacuartas.com',
  tagline: 'El cielo es el límite',
  role: 'Comunicador social y deportista profesional de Biketrial, conferencista y motivador.',
  description:
    'Javier Zapata Cuartas, deportista extremo colombiano con récords Guinness subiendo en bicicleta los rascacielos más altos de Latinoamérica y el mundo. Conferencias motivacionales y shows de Biketrial para empresas y eventos.',
  city: 'Medellín',
  country: 'Colombia',

  contact: {
    email: 'info@zapatabikes.com',
    phone: '+573155067246',
    phoneDisplay: '315 506 72 46',
    /** Número para WhatsApp (sin +). Confirmar que la línea tenga WhatsApp. */
    whatsapp: '573155067246',
    whatsappGreeting: '¡Hola, Javier! Quiero información sobre tus conferencias y shows. 🚲',
    location: 'Medellín – Colombia',
  },

  /** Marca propia: escuela de Biketrial y tienda. */
  brand: {
    name: 'ZapataBikes',
    url: 'https://www.zapatabikes.com',
    display: 'www.zapatabikes.com',
  },

  /**
   * Redes sociales. El sitio actual muestra cuatro íconos en Contáctame,
   * pero sus enlaces no están confirmados: se pintan solo los que tengan URL.
   */
  social: {
    instagram: '',
    facebook: '',
    youtube: '',
    tiktok: '',
  } as Record<'instagram' | 'facebook' | 'youtube' | 'tiktok', string>,

  nav: [
    { label: 'Inicio', href: '/' },
    { label: 'Biografía', href: '/quien-soy/' },
    { label: 'Shows', href: '/shows/' },
    { label: 'Conferencias', href: '/conferencias/' },
    { label: 'Videos', href: '/videos/' },
    { label: 'Contáctame', href: '/contactame/' },
  ],
} as const;

export function whatsappLink(message: string = site.contact.whatsappGreeting) {
  return `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(message)}`;
}

/* ------------------------------------------------------------------
   Biografía (texto original, con ortografía corregida)
------------------------------------------------------------------- */
export const biography = {
  intro:
    'Javier Zapata Cuartas es uno de los deportistas extremos más reconocidos en Colombia y el mundo, gracias a los récords Guinness que ha realizado subiendo en bicicleta los edificios más altos de Colombia y Latinoamérica. Pionero del Biketrial en Colombia.',
  biketrial:
    'El Biketrial es un deporte individual en el que el participante lo practica con una bicicleta especial y en el que habrá de pasar unas zonas difíciles, naturales o artificiales, con un solo objetivo: realizar las zonas dentro del tiempo establecido y franquearlas con la mínima puntuación.',
  guinness:
    'Es el único deportista colombiano que tiene cinco (5) récords oficiales reconocidos por la organización Guinness World Records. Su nombre aparece en las ediciones impresas de esta reconocida publicación en las ediciones del 2000 (página 64), 2004 (página 263), 2005 y 2010.',
  origins:
    'Sus inicios fueron en el BMX, donde comenzó a los 9 años obteniendo innumerables títulos nacionales e internacionales hasta el año de 1995. Luego se convirtió en el principal promotor y pionero del Biketrial en Colombia.',
  business:
    'Este profesional de las comunicaciones dirige su escuela de Biketrial en Medellín y posee su propia marca y página web, www.zapatabikes.com, a través de la cual promociona las bicicletas y productos relacionados con la práctica del Biketrial, y ofrece la realización de presentaciones, grandes espectáculos deportivos y conferencias motivacionales.',
  guinnessEditions: ['2000 · pág. 64', '2004 · pág. 263', '2005', '2010'],
};

/* ------------------------------------------------------------------
   Cifras destacadas
------------------------------------------------------------------- */
export const stats = [
  { value: 5, suffix: '', label: 'Récords Guinness oficiales', note: 'Único colombiano con esta cifra' },
  { value: 2008, suffix: '', label: 'Escalones en la Torre Jin Mao', note: 'Shanghái, China · 2007' },
  { value: 88, suffix: '', label: 'Pisos subidos en bicicleta', note: 'Su ascenso más alto' },
  { value: 9, suffix: ' años', label: 'Edad a la que empezó en BMX', note: 'Pionero del Biketrial en Colombia' },
];

/* ------------------------------------------------------------------
   Récords: ascensos en bicicleta (pestañas «títulos» del sitio actual)
------------------------------------------------------------------- */
export interface RecordClimb {
  id: string;
  name: string;
  city: string;
  country: string;
  date: string;
  year: number;
  /** Escalones subidos */
  steps: number;
  /** Pisos (null en escenarios naturales) */
  floors: number | null;
  time: string;
  highlight?: string;
  note?: string;
  /** Descripción de la foto que debe ir en la tarjeta */
  image: string;
}

export const records: RecordClimb[] = [
  {
    id: 'coltejer',
    name: 'Edificio Coltejer',
    city: 'Medellín',
    country: 'Colombia',
    date: '6 de mayo de 1999',
    year: 1999,
    steps: 761,
    floors: 38,
    time: '23 min 17 s',
    highlight: 'El ícono de Medellín',
    image: 'Javier subiendo en bicicleta las escaleras del Edificio Coltejer, Medellín, 1999',
  },
  {
    id: 'colpatria',
    name: 'Torre Colpatria',
    city: 'Bogotá',
    country: 'Colombia',
    date: '20 de mayo de 2000',
    year: 2000,
    steps: 943,
    floors: 48,
    time: '43 min 26 s',
    highlight: 'El rascacielos más alto de Colombia en su momento',
    image: 'Javier en la Torre Colpatria de Bogotá con su bicicleta de Biketrial, año 2000',
  },
  {
    id: 'parque-central',
    name: 'Torre Parque Central',
    city: 'Caracas',
    country: 'Venezuela',
    date: '19 de junio de 2001',
    year: 2001,
    steps: 1200,
    floors: 55,
    time: '1 h 05 min',
    highlight: 'Primer récord fuera de Colombia',
    image: 'Torre Parque Central de Caracas con Javier y su bicicleta en primer plano, 2001',
  },
  {
    id: 'torre-mayor',
    name: 'Torre Mayor',
    city: 'Ciudad de México',
    country: 'México',
    date: '16 de octubre de 2003',
    year: 2003,
    steps: 1318,
    floors: 60,
    time: '1 h 38 min',
    highlight: 'El rascacielos más alto de Latinoamérica',
    image: 'Javier en la cima de la Torre Mayor, Ciudad de México, 2003',
  },
  {
    id: 'jin-mao',
    name: 'Torre Jin Mao',
    city: 'Shanghái',
    country: 'China',
    date: '31 de diciembre de 2007',
    year: 2007,
    steps: 2008,
    floors: 88,
    time: '1 h 31 min',
    highlight: 'Apertura del año olímpico',
    note: 'El récord de más escaleras subidas en bicicleta (2.008) lo lograron Javier Zapata (Colombia), Xavi Casas (Andorra) y Zhang Jincheng (China), subiendo los 88 pisos de la Torre Jin Mao en Shanghái.',
    image: 'Javier con la bandera de Colombia frente a la Torre Jin Mao, Shanghái, diciembre de 2007',
  },
  {
    id: 'guatape',
    name: 'Piedra del Peñol',
    city: 'Guatapé',
    country: 'Colombia',
    date: '21 de noviembre de 2010',
    year: 2010,
    steps: 649,
    floors: null,
    time: '43 min 40 s',
    highlight: 'Récord en escenario natural',
    note: 'Transmitido en directo por Teleantioquia.',
    image: 'Javier subiendo en bicicleta la escalera de la Piedra del Peñol en Guatapé, Antioquia, 2010',
  },
];

/* ------------------------------------------------------------------
   Líneas de servicio (tarjetas «Acerca de mí» del inicio)
------------------------------------------------------------------- */
export const services = [
  {
    id: 'conferencias',
    title: 'Conferencias',
    kicker: 'Para empresas y equipos',
    text: 'Una conferencia diferente, divertida y convocante: valores como la disciplina, la constancia y la confianza, demostrados en vivo sobre la bicicleta.',
    href: '/conferencias/',
    image: 'Javier en tarima frente a un auditorio lleno, saltando con la bicicleta sobre una barra durante una conferencia corporativa',
  },
  {
    id: 'shows',
    title: 'Shows',
    kicker: 'Para eventos y marcas',
    text: 'Grandes espectáculos deportivos de Biketrial: saltos, equilibrio y obstáculos a pocos metros del público, en tarima o al aire libre.',
    href: '/shows/',
    image: 'Javier haciendo un show de Biketrial en una plazoleta, rodeado de público que lo graba con el celular',
  },
  {
    id: 'biografia',
    title: 'Biografía',
    kicker: 'Del BMX a los rascacielos',
    text: 'Del BMX a los 9 años al Biketrial y a los rascacielos: la historia del único colombiano con cinco récords Guinness oficiales.',
    href: '/quien-soy/',
    image: 'Javier en el aire con la bicicleta sobre una roca, cielo nublado de fondo',
  },
];

/* ------------------------------------------------------------------
   Conferencias (texto original)
------------------------------------------------------------------- */
export const conference = {
  title: 'Conferencias «Extremas» motivacionales de Javier Zapata C.',
  subtitle: 'Guinness Record Bike Trial',
  lead: 'Una conferencia diferente, divertida y convocante.',
  paragraphs: [
    'Las conferencias convencionales plantean ejercicios muchas veces fallidos por la poca audiencia que genera su alta especialización y por la barrera derivada de lenguajes herméticos que en nada implican a las personas comunes.',
    'Las charlas motivacionales de Javier Zapata acercan valores y conocimientos a la cotidianidad de públicos heterogéneos, utilizando recursos innovadores, más cercanos a la puesta en escena que a la práctica expositiva.',
    'Javier Zapata Cuartas es reconocido a nivel mundial por haber ascendido sobre su bicicleta los rascacielos más altos del mundo, como el Coltejer, la Torre Colpatria, la Torre Mayor en México, la Gran Torre Jin Mao en China y la Piedra del Peñol, lo que le ha representado récords Guinness en la modalidad deportiva extrema del Biketrial.',
  ],
  demo: 'Este mensaje de positivismo y superación es llevado a través de una demostración en vivo en bicicleta en la que, a través de la exaltación de valores como la disciplina, la constancia, el respeto, la seguridad y la confianza, se hace un paralelo entre los trabajos cotidianos y la experiencia de vida de un deportista profesional que tiene que superar todo tipo de obstáculos para lograr sus objetivos y metas.',
  closing:
    'La interacción creativa y directa entre Javier Zapata y su audiencia hace que se convierta en una actividad realmente entretenida y convocante.',
  values: [
    { name: 'Disciplina', text: 'Entrenar cuando nadie mira es lo que permite subir 88 pisos en bicicleta.' },
    { name: 'Constancia', text: 'Un escalón a la vez. Las metas grandes se ganan con avances pequeños y sostenidos.' },
    { name: 'Respeto', text: 'Por el equipo, por el obstáculo y por los propios límites antes de superarlos.' },
    { name: 'Seguridad', text: 'Asumir riesgos calculados: preparación, técnica y cero improvisación.' },
    { name: 'Confianza', text: 'En uno mismo y en el equipo que sostiene cada intento.' },
  ],
  formats: [
    { name: 'Conferencia con demostración', detail: 'Charla motivacional con Biketrial en vivo sobre la tarima.' },
    { name: 'Convenciones y lanzamientos', detail: 'Apertura o cierre de alto impacto para eventos corporativos.' },
    { name: 'Colegios y universidades', detail: 'Mensaje de superación adaptado a públicos jóvenes.' },
  ],
};

/* ------------------------------------------------------------------
   Shows
------------------------------------------------------------------- */
export const shows = {
  lead: 'Biketrial en vivo: precisión, equilibrio y adrenalina a pocos metros del público.',
  intro:
    'Además de las conferencias, Javier ofrece presentaciones y grandes espectáculos deportivos para todo tipo de eventos. Saltos sobre obstáculos, equilibrio extremo y la participación del público convierten cada show en el momento más comentado del día.',
  occasions: [
    { title: 'Eventos corporativos', text: 'Integraciones, convenciones, aniversarios y fiestas de fin de año.' },
    { title: 'Activaciones de marca', text: 'Lanzamientos, ferias comerciales y centros comerciales.' },
    { title: 'Festivales y ferias', text: 'Eventos de ciudad, fiestas municipales y encuentros deportivos.' },
    { title: 'Colegios y universidades', text: 'Jornadas deportivas y semanas culturales.' },
  ],
  needs: [
    'Espacio plano y despejado, en tarima o al aire libre.',
    'Obstáculos y estructura propios del show.',
    'Montaje y prueba antes de la presentación.',
    'Duración y formato acordes al evento.',
  ],
};

/* ------------------------------------------------------------------
   Patrocinadores (franja «Nuestros Patrocinadores»)
------------------------------------------------------------------- */
export const sponsors = [
  { name: 'GW', tagline: 'Made for winners', featured: true },
  { name: 'Oakley' },
  { name: 'Maxxis' },
  { name: 'Sanki' },
  { name: 'Wakeup' },
  { name: 'Dzone' },
  { name: 'Mahalo' },
  { name: 'Siete' },
  { name: 'ZapataBikes' },
];

/* ------------------------------------------------------------------
   Videos (canal de YouTube)
   Agrega el ID de cada video de YouTube (lo que va después de «v=»).
------------------------------------------------------------------- */
export const videos: { id: string; title: string; kind: 'Presentación' | 'Entrenamiento' | 'Récord'; image: string }[] = [
  { id: '', title: 'Conferencia con demostración en vivo', kind: 'Presentación', image: 'Fotograma de una conferencia: Javier en tarima con micrófono y bicicleta' },
  { id: '', title: 'Ascenso a la Torre Jin Mao, Shanghái', kind: 'Récord', image: 'Fotograma del ascenso en la escalera de la Torre Jin Mao' },
  { id: '', title: 'Sesión de entrenamiento de Biketrial', kind: 'Entrenamiento', image: 'Fotograma de Javier saltando entre rocas en un entrenamiento' },
  { id: '', title: 'Récord en la Piedra del Peñol', kind: 'Récord', image: 'Fotograma de la subida a la Piedra del Peñol, Guatapé' },
  { id: '', title: 'Show de Biketrial en evento de marca', kind: 'Presentación', image: 'Fotograma de un show en plazoleta con público alrededor' },
  { id: '', title: 'Trucos urbanos en Medellín', kind: 'Entrenamiento', image: 'Fotograma de Javier sobre una baranda en una calle de Medellín' },
];
