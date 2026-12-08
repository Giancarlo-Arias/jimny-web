import type { ImageMetadata } from 'astro';
import black from '@assets/colors/black.png';
import blue from '@assets/colors/blue.png';
import gray from '@assets/colors/gray.png';
import green from '@assets/colors/green.png';
import ivory from '@assets/colors/ivory.png';
import white from '@assets/colors/white.png';
import yellow from '@assets/colors/yellow.png';
import blackFive from '@assets/versions/five-door.png';
import blueFive from '@assets/versions/five-blue.png';
import grayFive from '@assets/versions/five-gray.png';
import greenFive from '@assets/versions/five-green.png';
import ivoryFive from '@assets/versions/five-ivory.png';
import whiteFive from '@assets/versions/five-white.png';
import yellowFive from '@assets/versions/five-yellow.png';

export interface CarColor {
  name: string;
  tagline: string;
  swatch: string;
  roof: string;
  finish: string;
  photo: ImageMetadata;
  photoFive: ImageMetadata;
}

export const colors: [CarColor, ...CarColor[]] = [
  { name: 'Negro', tagline: 'El de la casa', swatch: '#141416', roof: 'Negro', finish: 'Perlado', photo: black, photoFive: blackFive },
  { name: 'Amarillo Kinetic', tagline: 'Imposible de perder', swatch: '#d8e024', roof: 'Negro', finish: 'Bitono', photo: yellow, photoFive: yellowFive },
  { name: 'Verde Jungla', tagline: 'Se funde con el monte', swatch: '#3f4a38', roof: 'Verde', finish: 'Sólido', photo: green, photoFive: greenFive },
  { name: 'Azul Brisk', tagline: 'Aire de costa', swatch: '#1f55a8', roof: 'Negro', finish: 'Bitono metálico', photo: blue, photoFive: blueFive },
  { name: 'Marfil Chiffon', tagline: 'Clásico de expedición', swatch: '#e6dcc0', roof: 'Negro', finish: 'Bitono metálico', photo: ivory, photoFive: ivoryFive },
  { name: 'Gris Medio', tagline: 'Sobrio en la ciudad', swatch: '#77797c', roof: 'Gris', finish: 'Sólido', photo: gray, photoFive: grayFive },
  { name: 'Blanco Superior', tagline: 'Limpio y fresco', swatch: '#f1f1ee', roof: 'Blanco', finish: 'Sólido', photo: white, photoFive: whiteFive },
];
