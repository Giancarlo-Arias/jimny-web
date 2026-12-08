import type { ImageMetadata } from 'astro';
import black from '@assets/colors/black.png';
import blue from '@assets/colors/blue.png';
import gray from '@assets/colors/gray.png';
import green from '@assets/colors/green.png';
import lime from '@assets/colors/lime.png';
import silver from '@assets/colors/silver.png';
import blackFive from '@assets/versions/five-door.png';
import blueFive from '@assets/versions/five-blue.png';
import grayFive from '@assets/versions/five-gray.png';
import greenFive from '@assets/versions/five-green.png';
import redFive from '@assets/versions/five-red.png';
import sandFive from '@assets/versions/five-ivory.png';
import silverFive from '@assets/versions/five-silver.png';
import whiteFive from '@assets/versions/five-white.png';

export type VersionName = '3 puertas' | '5 puertas';

export interface CarColor {
  name: string;
  tagline: string;
  swatch: string;
  roof: string;
  finish: string;
  photo: ImageMetadata;
}

export type Palette = [CarColor, ...CarColor[]];

export const versionNames: VersionName[] = ['3 puertas', '5 puertas'];

export const palettes: Record<VersionName, Palette> = {
  '3 puertas': [
    { name: 'Negro', tagline: 'Elegante y firme', swatch: '#141416', roof: 'Negro', finish: 'Un tono', photo: black },
    { name: 'Verde Lima', tagline: 'Imposible de perder', swatch: '#bfe127', roof: 'Negro', finish: 'Bitono', photo: lime },
    { name: 'Azul Metálico', tagline: 'Aire de costa', swatch: '#0079ac', roof: 'Azul', finish: 'Metálico', photo: blue },
    { name: 'Verde', tagline: 'Como la naturaleza', swatch: '#3d4332', roof: 'Verde', finish: 'Un tono', photo: green },
    { name: 'Plomo', tagline: 'Sobrio en la ciudad', swatch: '#6b6d6e', roof: 'Plomo', finish: 'Un tono', photo: gray },
    { name: 'Plata', tagline: 'Discreto y clásico', swatch: '#c6c8cb', roof: 'Plata', finish: 'Un tono', photo: silver },
  ],
  '5 puertas': [
    { name: 'Rojo', tagline: 'Con techo negro', swatch: '#c4121a', roof: 'Negro', finish: 'Bitono', photo: redFive },
    { name: 'Arena', tagline: 'Clásico de expedición', swatch: '#e1dcc4', roof: 'Negro', finish: 'Bitono', photo: sandFive },
    { name: 'Azul Perlado', tagline: 'Profundo como el mar', swatch: '#1f3255', roof: 'Azul', finish: 'Perlado', photo: blueFive },
    { name: 'Verde', tagline: 'Como la naturaleza', swatch: '#3d4332', roof: 'Verde', finish: 'Un tono', photo: greenFive },
    { name: 'Negro', tagline: 'Elegante y firme', swatch: '#141416', roof: 'Negro', finish: 'Un tono', photo: blackFive },
    { name: 'Plomo', tagline: 'Sobrio en la ciudad', swatch: '#6b6d6e', roof: 'Plomo', finish: 'Un tono', photo: grayFive },
    { name: 'Plata', tagline: 'Discreto y clásico', swatch: '#c6c8cb', roof: 'Plata', finish: 'Un tono', photo: silverFive },
    { name: 'Blanco', tagline: 'Limpio y fresco', swatch: '#f1f1ee', roof: 'Blanco', finish: 'Un tono', photo: whiteFive },
  ],
};
