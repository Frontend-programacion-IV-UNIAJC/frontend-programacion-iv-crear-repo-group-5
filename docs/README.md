# ClimaCampus

Pronóstico de lluvia y calidad del aire de 19 ciudades de Colombia, pensado para decidir en segundos si hace falta el impermeable.

**Sitio publicado:** https://frontend-programacion-iv-uniajc.github.io/frontend-programacion-iv-crear-repo-group-5/

![Catálogo de ClimaCampus](docs/evidencias/capturas/catalogo-escritorio.png)

## El problema

Salir en temporada de lluvia sin saber si va a llover obliga a arriesgarse: o se carga el impermeable, que ocupa espacio, o se corre el riesgo de mojarse. ClimaCampus muestra la probabilidad de lluvia de hoy con un porcentaje grande y un color que se entiende de un vistazo, y deja ver mañana y pasado mañana.

## Integrantes

| Integrante | Usuario de GitHub | Aporte |
|---|---|---|
| Daniel Guevara Arroyave | [@Dani-universidad](https://github.com/Dani-universidad) | Código del sitio: datos de Open-Meteo, catálogo, buscador, filtros, paginación, favoritos, contacto, estados y despliegue |
| Erick Jean Luc Alvarez Zapata | [@USUARIO-ERICK](https://github.com/USUARIO-ERICK) | README, documentación, evidencias, mediciones de Lighthouse y revisión |

## Pantallas

| Pantalla | Ruta | Qué hace |
|---|---|---|
| Inicio | `/` | Presenta el sitio y lleva al catálogo |
| Catálogo | `/catalogo` | Lista las ciudades con buscador, filtros, conteo y paginación |
| Detalle | `/catalogo/[ciudad]` | Pronóstico de hoy, mañana y pasado mañana, y botón para guardar |
| Favoritos | `/favoritos` | Muestra solo las ciudades guardadas |
| Contacto | `/contacto` | Formulario con validación en el navegador |
| Acerca de | `/acerca-de` | El problema, las decisiones de diseño y los créditos |
| Página 404 | cualquier ruta que no exista | Mensaje propio con salida al catálogo |
| Estados | `/estados` | Referencia de los cuatro estados: cargando, con datos, vacío y error |

## Datos de la API

Los datos vienen de [Open-Meteo](https://open-meteo.com/), una API pública y gratuita:

- **Pronóstico:** probabilidad máxima de lluvia, temperaturas máxima y mínima y viento máximo de tres días.
- **Calidad del aire:** índice US AQI actual de cada ciudad.

Las ciudades están en `src/data/ciudades.js`. La consulta se hace en `src/services/api.js` **durante el build**, así que el sitio publicado muestra el pronóstico del momento en que se hizo `npm run deploy`. Para actualizarlo hay que volver a publicar.

**Respaldo:** si Open-Meteo no responde al construir, `api.js` usa `src/data/datos-de-prueba.js`, que tiene las mismas ciudades con valores inventados y la misma forma de datos. Si solo falla la calidad del aire, el catálogo sigue funcionando y se muestra "Sin dato".

## JavaScript en el navegador

- **Buscador:** filtra mientras se escribe, por ciudad, departamento o región, sin importar mayúsculas ni tildes.
- **Filtros:** región y probabilidad de lluvia (Baja, Media, Alta). Se combinan entre sí y con el buscador.
- **Conteo y estado vacío:** el conteo cambia con cada búsqueda y se anuncia a los lectores de pantalla (`role="status"`). Sin resultados aparece un aviso con un botón que limpia todo.
- **Paginación:** 6 ciudades por página, con números, Anterior y Siguiente. Al filtrar vuelve a la página 1 y se esconde si solo hay una.
- **Favoritos:** se guardan en `localStorage` con la clave `climacampus:favoritos` y sobreviven a una recarga. Se pueden guardar desde el catálogo y desde el detalle, y quitar desde la página de favoritos sin recargar.
- **Formulario de contacto:** valida nombre, correo, motivo y mensaje (mínimo 20 caracteres), muestra un error bajo cada campo y lleva el foco al primero que falla. **El sitio es estático y no tiene servidor, así que el mensaje no se envía ni se guarda en ningún lado**: al validar, la página solo confirma en pantalla.

| Qué se puede buscar | Qué filtros hay | Qué se guarda en favoritos |
|---|---|---|
| Nombre de la ciudad, departamento o región | Región y probabilidad de lluvia | Las ciudades que el visitante quiere consultar rápido |

## Estados de la interfaz

| Estado | Dónde se ve |
|---|---|
| Cargando | Esqueleto de tarjetas, en `/estados` |
| Con datos | Catálogo, detalle y favoritos |
| Sin resultados | Catálogo con una búsqueda sin coincidencias y favoritos sin guardados |
| Error | Aviso con salida, en `/estados` |

## Cómo correr el proyecto

Requiere Node 22.22 o superior.

```bash
git clone https://github.com/Frontend-programacion-IV-UNIAJC/frontend-programacion-iv-crear-repo-group-5.git
cd frontend-programacion-iv-crear-repo-group-5
npm install
npm run dev
```

| Comando | Acción |
|---|---|
| `npm run dev` | Servidor local en `localhost:4321` |
| `npm run build` | Construye el sitio en `dist/` |
| `npm run preview` | Prueba el sitio construido |
| `npx astro check` | Revisa los tipos (debe dar 0 errores) |
| `npm run deploy` | Construye y publica `dist/` en la rama `gh-pages` |

## Cómo se publica

El sitio se publica desde la rama `gh-pages` con GitHub Pages. Desde `main`:

```bash
git switch main
git pull
npm install
npm run deploy
```

Debe terminar con la palabra `Published`. En Windows, si sale `Filename too long`, se usa una carpeta de caché más corta:

```bash
CACHE_DIR="$TEMP/ghp" npm run deploy
```

En GitHub, **Settings → Pages** debe apuntar a la rama `gh-pages` y la carpeta `/ (root)`.

## Estructura de carpetas

```text
├── docs/                  Briefing, acta, wireframes, mockups y evidencias
│   └── evidencias/        Capturas e informes de Lighthouse
├── public/                Favicon e imágenes
└── src/
    ├── components/
    │   ├── catalogo/      Card, CardGrid, Filtros, Paginacion, BarraDeBusqueda
    │   ├── layout/        Header y Footer
    │   └── ui/            Boton, Etiqueta, Estado, Esqueleto
    ├── data/              Lista de ciudades y datos de respaldo
    ├── layouts/           Layout general
    ├── pages/             Inicio, catálogo, detalle, favoritos, contacto, acerca de, 404 y estados
    ├── scripts/           favoritos.js
    ├── services/          api.js (Open-Meteo)
    └── styles/            variables.css y global.css
```

## Accesibilidad

- Enlace "Saltar al contenido" al inicio de cada página.
- Foco visible en todo elemento interactivo y uso completo con teclado.
- Campos del formulario con `label`, errores asociados con `aria-describedby` y `aria-invalid`.
- Botones de filtro y de favoritos con `aria-pressed`; página actual de la paginación con `aria-current`.
- Conteos y confirmaciones con `role="status"`.
- Títulos en orden: un `h1` por página y `h2` antes de las listas de tarjetas.
- Se respeta `prefers-reduced-motion`.

## Rendimiento y Lighthouse

Informes en modo móvil, sobre el sitio publicado. Los archivos están en `docs/evidencias/lighthouse/`.

| Página | Rendimiento | Accesibilidad | Buenas prácticas | SEO |
|---|---|---|---|---|
| Inicio | — | — | — | — |
| Catálogo | — | — | — | — |
| Detalle | — | — | — | — |
| Favoritos | — | — | — | — |
| Contacto | — | — | — | — |
| Acerca de | — | — | — | — |

Más capturas y detalles en [docs/evidencias](docs/evidencias/README.md).

## Decisiones de diseño

- El color de cada tarjeta indica la probabilidad de lluvia: verde para baja, amarillo para media y azul para alta, siempre con texto oscuro sobre fondo claro.
- Primero hoy y luego mañana, porque quien usa el sitio lo consulta la noche anterior y por la mañana.
- Diseño sencillo, con colores fríos, sin publicidad y sin registro. Lo que se guarda queda en el navegador.
- Si un dato llega incompleto, como la calidad del aire, se muestra un aviso en vez de dejar un hueco.
- Las listas se dibujan completas al construir el sitio y el JavaScript solo decide qué se ve, así la página abre rápido y sin saltos.

## Créditos

- Datos del clima y de la calidad del aire: [Open-Meteo](https://open-meteo.com/).
- Sitio construido con [Astro](https://astro.build/).
- Proyecto de la asignatura Programación IV · Frontend, UNIAJC.
