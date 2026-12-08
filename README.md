# Suzuki Jimny · Sitio de concepto

Página de una sola vista para el Suzuki Jimny en sus versiones de 3 y 5 puertas, con selector de colores, ficha técnica y formulario de muestra. Proyecto de portafolio.

**Demo:** [jimny-web.vercel.app](https://jimny-web.vercel.app)

![Portada del sitio](docs/escritorio-portada.jpg)

## Escritorio

### Colores

![Colores en escritorio](docs/escritorio-colores.jpg)

### 4x4

![4x4 en escritorio](docs/escritorio-todoterreno.jpg)

![Segunda escena 4x4 en escritorio](docs/escritorio-todoterreno-rio.jpg)

### Interior

![Interior en escritorio](docs/escritorio-interior.jpg)

### Tecnología y seguridad

![Tecnología, seguridad y versiones en escritorio](docs/escritorio-tecnologia.jpg)

### Versiones

![Versiones en escritorio](docs/escritorio-versiones.jpg)

### Ficha técnica

![Ficha técnica en escritorio](docs/escritorio-ficha.jpg)

### Contacto y pie

![Contacto y pie en escritorio](docs/escritorio-contacto.jpg)

### Panel de cotización

![Panel de cotización en escritorio](docs/escritorio-cotizar.jpg)

## Móvil

![Portada, colores y sección 4x4 en móvil](docs/movil-1.jpg)

![Segunda escena 4x4, interior, tecnología y versiones en móvil](docs/movil-2.jpg)

![Modelos, ficha técnica, contacto y cotización en móvil](docs/movil-3.jpg)

## Qué incluye

- Selector de color por versión, con los colores de Suzuki Costa Rica y transición animada.
- Vista previa del color y la versión dentro del formulario.
- Escenas 4x4 y video de portada que solo se mueven mientras están en pantalla.
- Interior, tecnología, seguridad y comparación de versiones.
- Animaciones al hacer scroll con GSAP y transiciones entre secciones.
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

Sitio de concepto para portafolio, sin relación oficial con Suzuki. Imágenes y video generados o editados con IA; son ilustrativos. Las marcas pertenecen a sus dueños.
