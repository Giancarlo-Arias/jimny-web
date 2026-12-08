import type { ImageMetadata } from 'astro';
import fiveDoor from '@assets/versions/five-door.png';
import threeDoor from '@assets/colors/black.png';
import type { VersionName } from '@constants/colors';

export interface Version {
  name: VersionName;
  text: string;
  facts: string[];
  photo: ImageMetadata;
}

export const versions: Version[] = [
  {
    name: '3 puertas',
    text: 'El corto y ágil: dos puertas laterales y la trasera. El que mejor se mueve en caminos angostos.',
    facts: ['3 485 mm de largo', '2 250 mm entre ejes', 'GL manual o automática'],
    photo: threeDoor,
  },
  {
    name: '5 puertas',
    text: 'El largo: cuatro puertas laterales y la trasera, con más espacio atrás para pasajeros y equipaje.',
    facts: ['3 985 mm de largo', '2 590 mm entre ejes', 'GL manual, GL automática y GLX'],
    photo: fiveDoor,
  },
];
