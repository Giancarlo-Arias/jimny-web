# Suzuki Jimny · Sitio de concepto

Página de una sola vista para el Suzuki Jimny en sus versiones de 3 y 5 puertas, con selector de colores, ficha técnica y formulario de muestra. Proyecto de portafolio.

![Portada del sitio](docs/escritorio-portada.jpg)

## Escritorio

### Colores

![Colores en escritorio](docs/escritorio-colores.jpg)

### 4x4

![4x4 en escritorio](docs/escritorio-todoterreno.jpg)

### Versiones

![Versiones en escritorio](docs/escritorio-versiones.jpg)

### Ficha técnica

![Ficha técnica en escritorio](docs/escritorio-ficha.jpg)

### Contacto y pie

![Contacto y pie en escritorio](docs/escritorio-contacto.jpg)

### Panel de cotización

![Panel de cotización en escritorio](docs/escritorio-cotizar.jpg)

## Móvil

<p valign="top">
  <img src="docs/movil-portada.jpg" alt="Portada en móvil" width="32%" align="top">
  <img src="docs/movil-colores.jpg" alt="Colores en móvil" width="32%" align="top">
  <img src="docs/movil-todoterreno.jpg" alt="4x4 en móvil" width="32%" align="top">
</p>

<p valign="top">
  <img src="docs/movil-versiones.jpg" alt="Versiones en móvil" width="32%" align="top">
  <img src="docs/movil-ficha.jpg" alt="Ficha técnica en móvil" width="32%" align="top">
  <img src="docs/movil-contacto.jpg" alt="Contacto y pie en móvil" width="32%" align="top">
</p>

<p valign="top">
  <img src="docs/movil-cotizar.jpg" alt="Panel de cotización en móvil" width="32%" align="top">
</p>

## Qué incluye

- Selector de siete colores con transición animada.
- Vista previa del color y la versión dentro del formulario.
- Animaciones al hacer scroll con GSAP y transiciones entre secciones.
- Video de portada que solo se reproduce mientras está en pantalla.
- Diseño adaptable, con menú visible en móvil, y respeto por la opción de reducir movimiento.
- Imágenes optimizadas, metadatos SEO y datos estructurados.
- Formulario con validación y trampa para bots. No envía ni guarda datos.

## Tecnologías

[Astro](https://astro.build) · TypeScript · [Tailwind CSS](https://tailwindcss.com) · [GSAP](https://gsap.com) · Poppins

## Cómo correrlo

Requiere Node 22.12 o superior y pnpm.

| Comando        | Acción                                          |
| :------------- | :---------------------------------------------- |
| `pnpm install` | Instala las dependencias                        |
| `pnpm dev`     | Servidor de desarrollo en `localhost:4321`      |
| `pnpm check`   | Revisa los tipos                                |
| `pnpm build`   | Revisa los tipos y genera el sitio en `./dist/` |
| `pnpm preview` | Muestra el sitio generado                       |

## Estructura

```text
src/
├── assets/       imágenes y video
├── components/   home, layout, quote y ui
├── constants/    textos, colores y versiones
├── layouts/      MainLayout.astro
├── pages/        index.astro
├── scripts/      animaciones y comportamiento
└── styles/       Tailwind y tema
```

## Aviso

Sitio de concepto, sin relación oficial con Suzuki Motor Corporation.
