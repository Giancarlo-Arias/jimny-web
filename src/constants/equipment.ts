import type { Feature } from '@constants/site';

export interface FeatureGroup {
  name: string;
  items: Feature[];
}

export const featureGroups: FeatureGroup[] = [
  {
    name: 'Tecnología',
    items: [
      { title: 'Pantalla táctil', text: 'De 7″ en GL y 9″ en GLX, con Bluetooth y música desde su celular.' },
      { title: 'Tracción AllGrip Pro', text: 'Usted pasa a 4x4 con la palanca cuando el terreno lo pide.' },
      { title: 'Arranque en subidas', text: 'Evita que el carro se vaya hacia atrás al arrancar.' },
      { title: 'Control de descenso', text: 'Frena solo para bajar a velocidad constante.' },
      { title: 'Sensores de retroceso', text: 'En GLX: avisan con sonido cuando hay un obstáculo atrás.' },
    ],
  },
  {
    name: 'Seguridad',
    items: [
      { title: 'Bolsas de aire', text: '2 delanteras en GL. En GLX son 6: delanteras, laterales y de cortina.' },
      { title: 'Control de estabilidad', text: 'Ayuda en las curvas y en superficies resbalosas.' },
      { title: 'Frenos ABS', text: 'Con asistencia de frenado en emergencias.' },
      { title: 'Anclajes ISOFIX', text: 'Para instalar sillas de niños de forma firme.' },
      { title: 'Carrocería reforzada', text: 'Diseñada para absorber golpes, también pensando en peatones.' },
    ],
  },
];

export const trimNames = ['GL manual', 'GL automática', 'GLX automática'] as const;

export interface TrimRow {
  label: string;
  values: [string, string, string];
}

export const trimRows: TrimRow[] = [
  { label: 'Transmisión', values: ['Manual de 5', 'Automática de 4', 'Automática de 4'] },
  { label: 'Pantalla táctil', values: ['7″', '7″', '9″'] },
  { label: 'Bolsas de aire', values: ['2', '2', '6'] },
  { label: 'Faros', values: ['Halógenos', 'Halógenos', 'LED'] },
  { label: 'Aire acondicionado', values: ['Manual', 'Manual', 'Automático'] },
  { label: 'Control de crucero', values: ['No', 'No', 'Sí'] },
  { label: 'Sensores de retroceso', values: ['No', 'No', 'Sí'] },
  { label: 'Volante de cuero con controles', values: ['No', 'No', 'Sí'] },
  { label: 'Espejos eléctricos', values: ['No', 'No', 'Sí'] },
];
