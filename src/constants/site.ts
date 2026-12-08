export interface DataItem {
  label: string;
  value: string;
}

export interface NavLink {
  href: `#${string}`;
  label: string;
}

export interface Stat {
  value: number;
  unit: string;
  name: string;
  detail: string;
}

export interface Feature {
  title: string;
  text: string;
}

export const navLinks: NavLink[] = [
  { href: '#colores', label: 'Colores' },
  { href: '#todoterreno', label: '4x4' },
  { href: '#versiones', label: 'Versiones' },
  { href: '#ficha', label: 'Ficha' },
  { href: '#contacto', label: 'Contacto' },
];

export const highlights: DataItem[] = [
  { label: 'puertas, dos versiones', value: '3 y 5' },
  { label: 'tracción AllGrip Pro', value: '4x4' },
  { label: 'litros a gasolina', value: '1.5' },
];

export const stats: Stat[] = [
  { value: 210, unit: 'mm', name: 'Altura libre', detail: 'Distancia al suelo para pasar sobre piedras y huecos.' },
  { value: 37, unit: '°', name: 'Ángulo de ataque', detail: 'La subida que puede iniciar sin golpear el frente.' },
  { value: 28, unit: '°', name: 'Ángulo ventral', detail: 'Permite pasar lomas sin rozar por debajo.' },
  { value: 49, unit: '°', name: 'Ángulo de salida', detail: 'Permite bajar sin golpear la parte de atrás.' },
];

export const features: Feature[] = [
  { title: 'Chasis reforzado', text: 'Va separado de la carrocería y resiste mejor los golpes.' },
  { title: 'Ejes rígidos', text: 'Las ruedas se mantienen en contacto con el suelo en terreno irregular.' },
  { title: 'Tracción 4L', text: 'Más fuerza a baja velocidad para barro, piedras y subidas fuertes.' },
];

export interface ComparisonRow {
  label: string;
  threeDoor: string;
  fiveDoor: string;
}

export const specs: ComparisonRow[] = [
  { label: 'Motor', threeDoor: 'K15B, 1 462 cc', fiveDoor: 'K15B, 1 462 cc' },
  { label: 'Potencia', threeDoor: '103 hp a 6 000 rpm', fiveDoor: '100 hp a 6 000 rpm' },
  { label: 'Torque', threeDoor: '134 Nm a 4 000 rpm', fiveDoor: '130 Nm a 4 000 rpm' },
  { label: 'Transmisión', threeDoor: 'Manual de 5 o automática de 4', fiveDoor: 'Manual de 5 o automática de 4' },
  { label: 'Versiones', threeDoor: 'GL manual y automática', fiveDoor: 'GL manual, GL automática y GLX automática' },
  { label: 'Largo', threeDoor: '3 485 mm', fiveDoor: '3 985 mm' },
  { label: 'Ancho', threeDoor: '1 645 mm', fiveDoor: '1 645 mm' },
  { label: 'Alto', threeDoor: '1 720 mm', fiveDoor: '1 720 mm' },
  { label: 'Distancia entre ejes', threeDoor: '2 250 mm', fiveDoor: '2 590 mm' },
  { label: 'Altura libre', threeDoor: '210 mm', fiveDoor: '210 mm' },
  { label: 'Tanque', threeDoor: '40 L', fiveDoor: '40 L' },
  { label: 'Pasajeros', threeDoor: '4', fiveDoor: '4' },
];
