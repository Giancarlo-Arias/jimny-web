import type { ImageMetadata } from 'astro';
import cabin from '@assets/interior/cabin.jpg';
import cargo from '@assets/interior/cargo.jpg';
import headlight from '@assets/interior/headlight.jpg';
import seats from '@assets/interior/seats.jpg';
import type { DataItem } from '@constants/site';

export interface InteriorShot {
  title: string;
  text: string;
  alt: string;
  wide: boolean;
  photo: ImageMetadata;
}

export const interiorShots: InteriorShot[] = [
  {
    title: 'Todo a la mano',
    text: 'Controles a su alcance y pantalla táctil al centro.',
    alt: 'Tablero y volante del Jimny',
    wide: true,
    photo: cabin,
  },
  {
    title: 'Cuatro puestos',
    text: 'Cuatro adultos, con asientos traseros tan acolchados como los de adelante.',
    alt: 'Asientos traseros del Jimny de 5 puertas',
    wide: false,
    photo: seats,
  },
  {
    title: 'Detalles que se reconocen',
    text: 'Faros redondos y parrilla de cinco ranuras.',
    alt: 'Faro redondo y parrilla del Jimny con gotas de lluvia',
    wide: false,
    photo: headlight,
  },
  {
    title: 'Listo para el fin de semana',
    text: 'Puerta trasera alta y ancha, y respaldos que se doblan por mitades.',
    alt: 'Parte trasera abierta del Jimny con equipo de campamento',
    wide: true,
    photo: cargo,
  },
];

export const equipment: DataItem[] = [
  { label: 'Pasajeros', value: '4 adultos' },
  { label: 'Carga con asientos arriba', value: 'Cerca de 200 L' },
  { label: 'Espacio de carga máximo', value: '1 113 L' },
  { label: 'Para sus dispositivos', value: 'Toma de 12 V' },
];
