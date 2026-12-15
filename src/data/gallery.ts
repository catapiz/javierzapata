/**
 * Galería de fotos (página /videos/). Para agregar una foto: guárdala en
 * src/assets/images/galeria/, impórtala aquí y súmala a la lista.
 */
import type { ImageMetadata } from 'astro';
import veniceBeach from '../assets/images/galeria/venice-beach.webp';
import saltoCieloAzul from '../assets/images/galeria/salto-cielo-azul.webp';
import barrioColorido from '../assets/images/galeria/barrio-colorido.webp';
import saltoBlancoNegro from '../assets/images/galeria/salto-blanco-negro.webp';
import puertaColonial from '../assets/images/galeria/puerta-colonial.webp';
import callePueblo from '../assets/images/galeria/calle-pueblo.webp';
import tuboConcreto from '../assets/images/galeria/tubo-concreto.webp';
import ruedaMaxxis from '../assets/images/galeria/rueda-maxxis.webp';
import equipoGw from '../assets/images/galeria/equipo-gw.webp';
import saltoCerveceria from '../assets/images/galeria/salto-cerveceria.webp';
import saltoRoca from '../assets/images/galeria/salto-roca.webp';
import bosque from '../assets/images/galeria/bosque.webp';
import standGw from '../assets/images/galeria/stand-gw.webp';
import tarimaEvento from '../assets/images/galeria/tarima-evento.webp';
import fronteraColombia from '../assets/images/galeria/frontera-colombia.webp';
import llantaGigante from '../assets/images/galeria/llanta-gigante.webp';
import hangarAvion from '../assets/images/galeria/hangar-avion.webp';
import showRampas from '../assets/images/galeria/show-rampas.webp';
import silueta from '../assets/images/galeria/silueta.webp';

export interface GalleryPhoto {
  src: ImageMetadata;
  alt: string;
  tag: 'Urbano' | 'Naturaleza' | 'Shows' | 'Equipo';
}

export const gallery: GalleryPhoto[] = [
  { src: saltoCieloAzul, alt: 'Javier salta con la bicicleta contra un cielo azul con nubes', tag: 'Naturaleza' },
  { src: veniceBeach, alt: 'Javier sobre un muro con grafitis en Venice Beach', tag: 'Urbano' },
  { src: tarimaEvento, alt: 'Javier sube a una tarima con la bicicleta durante un evento', tag: 'Shows' },
  { src: barrioColorido, alt: 'Javier en equilibrio junto a un bailarín de breakdance en un barrio colorido', tag: 'Urbano' },
  { src: saltoBlancoNegro, alt: 'Salto en blanco y negro sobre una estructura de concreto', tag: 'Urbano' },
  { src: bosque, alt: 'Javier salta entre rocas en el bosque', tag: 'Naturaleza' },
  { src: equipoGw, alt: 'Javier con el equipo GW frente al público de un evento', tag: 'Equipo' },
  { src: puertaColonial, alt: 'Javier en equilibrio frente a una puerta colonial de madera', tag: 'Urbano' },
  { src: tuboConcreto, alt: 'Salto desde un tubo de concreto con montañas al fondo', tag: 'Urbano' },
  { src: standGw, alt: 'Javier salta junto al stand de GW y Shimano en una feria', tag: 'Shows' },
  { src: ruedaMaxxis, alt: 'Primer plano de la rueda Maxxis en pleno salto, en blanco y negro', tag: 'Equipo' },
  { src: callePueblo, alt: 'Javier sobre la rueda trasera en una calle de pueblo antioqueño', tag: 'Urbano' },
  { src: fronteraColombia, alt: 'Javier en equilibrio junto al letrero «Bienvenidos a Colombia» en Cúcuta', tag: 'Urbano' },
  { src: saltoCerveceria, alt: 'Show bajo una carpa con el público en mesas de madera', tag: 'Shows' },
  { src: llantaGigante, alt: 'Javier salta sobre una llanta gigante', tag: 'Urbano' },
  { src: hangarAvion, alt: 'Javier en equilibrio junto a la rueda de un avión en un hangar', tag: 'Urbano' },
  { src: saltoRoca, alt: 'Salto sobre una roca con vegetación y cielo de fondo', tag: 'Naturaleza' },
  { src: showRampas, alt: 'Show con rampas al aire libre, público alrededor', tag: 'Shows' },
  { src: silueta, alt: 'Silueta de Javier sobre una baranda contra el cielo', tag: 'Urbano' },
];
