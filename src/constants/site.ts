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
  { value: 210, unit: 'mm', name: 'Altura libre', detail: 'Espacio bajo el carro para pasar piedras y surcos.' },
  { value: 37, unit: '°', name: 'Ángulo de ataque', detail: 'La rampa que puede encarar sin tocar adelante.' },
  { value: 28, unit: '°', name: 'Ángulo ventral', detail: 'La cresta que cruza sin quedar apoyado en la panza.' },
  { value: 49, unit: '°', name: 'Ángulo de salida', detail: 'Lo que puede bajar sin arrastrar la cola.' },
];

export const features: Feature[] = [
  { title: 'Chasis de largueros', text: 'Estructura separada de la carrocería para aguantar torsión y golpes.' },
  { title: 'Ejes rígidos', text: 'Suspensión de tres brazos con muelles: las ruedas siguen el terreno.' },
  { title: 'Reductora 4L', text: 'Fuerza a baja velocidad para barro, piedra y pendientes fuertes.' },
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
  { label: 'Versiones', threeDoor: 'GL', fiveDoor: 'GL y GLX' },
  { label: 'Largo', threeDoor: '3 485 mm', fiveDoor: '3 985 mm' },
  { label: 'Ancho', threeDoor: '1 645 mm', fiveDoor: '1 645 mm' },
  { label: 'Alto', threeDoor: '1 720 mm', fiveDoor: '1 720 mm' },
  { label: 'Distancia entre ejes', threeDoor: '2 250 mm', fiveDoor: '2 590 mm' },
  { label: 'Altura libre', threeDoor: '210 mm', fiveDoor: '210 mm' },
  { label: 'Tanque', threeDoor: '40 L', fiveDoor: '40 L' },
  { label: 'Pasajeros', threeDoor: '4', fiveDoor: '4' },
];
