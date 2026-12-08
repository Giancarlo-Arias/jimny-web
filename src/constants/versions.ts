import type { ImageMetadata } from 'astro';
import fiveDoor from '@assets/versions/five-door.png';
import threeDoor from '@assets/colors/black.png';

export interface Version {
  name: string;
  text: string;
  facts: string[];
  photo: ImageMetadata;
}

export const versions: Version[] = [
  {
    name: '3 puertas',
    text: 'El corto y ágil: dos puertas laterales y el portón. El que mejor se mueve en senderos cerrados.',
    facts: ['3 485 mm de largo', '2 250 mm entre ejes', 'Versión GL'],
    photo: threeDoor,
  },
  {
    name: '5 puertas',
    text: 'El largo: cuatro puertas laterales y el portón, con más espacio atrás para pasajeros y equipaje.',
    facts: ['3 985 mm de largo', '2 590 mm entre ejes', 'Versiones GL y GLX'],
    photo: fiveDoor,
  },
];
