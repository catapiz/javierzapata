# Javier Zapata Cuartas — sitio web (Astro + Tailwind CSS)

Prototipo de la migración de **javierzapatacuartas.com** (WordPress) a **Astro**.
Marca personal de Javier Zapata Cuartas: deportista extremo de Biketrial con récords Guinness
subiendo rascacielos en bicicleta, conferencista motivacional y shows para eventos.

Sitio 100 % estático, sin frameworks de JavaScript en el cliente: solo scripts pequeños para el
menú móvil, las pestañas de récords, los contadores, el formulario de contratación y la carga
diferida de videos de YouTube.

## Estructura

```text
.
├── astro.config.mjs           # Astro estático + Tailwind 4 (plugin de Vite)
├── public/
│   ├── _headers               # Cabeceras de seguridad y caché para Cloudflare Pages
│   ├── favicon.svg            # Monograma JZ
│   ├── apple-touch-icon.png
│   ├── og-image.jpg           # Imagen para compartir en redes (1200×630)
│   └── robots.txt
└── src/
    ├── assets/
    │   ├── images/            # Fotos (optimizadas al compilar); galeria/ para la página de videos
    │   └── logos/             # Logo JZ vectorizado, monograma y logos de patrocinadores
    ├── data/
    │   ├── site.ts            # TODO el contenido: contacto, navegación, biografía, récords,
    │   │                      # conferencias, shows, patrocinadores, videos
    │   └── gallery.ts         # Fotos de la galería con su texto alternativo
    ├── layouts/
    │   └── BaseLayout.astro   # <head>, SEO, Open Graph, JSON-LD (Person), slots header/main/footer,
    │                          # animaciones de entrada y contadores
    ├── components/
    │   ├── ui/
    │   │   ├── Button.astro          # Botón/enlace con variantes
    │   │   ├── Icon.astro            # Íconos SVG en línea
    │   │   ├── Photo.astro           # Foto real o marcador [IMAGEN: …]
    │   │   └── SectionHeading.astro  # Eyebrow + título con acento + intro
    │   ├── Logo.astro                # Logotipo tipográfico «JZ javier zapata»
    │   ├── Navbar.astro              # Barra fija, página activa, menú móvil
    │   ├── Hero.astro                # «El cielo es el límite» + altímetro + cifras + cinta
    │   ├── About.astro               # «Acerca de mí» (mosaico de fotos + texto)
    │   ├── Services.astro            # Tarjetas Conferencias · Shows · Biografía
    │   ├── ConferenceSpotlight.astro # «Una conferencia diferente, divertida y convocante»
    │   ├── Records.astro             # Récords como skyline interactivo (pestañas accesibles)
    │   ├── Sponsors.astro            # «Nuestros patrocinadores» (sección clara)
    │   ├── Press.astro               # Franja «Ha salido en» (prensa)
    │   ├── CallToAction.astro        # «Estamos listos, hablemos» + datos de contacto
    │   ├── ContactForm.astro         # Formulario que arma el mensaje para WhatsApp o correo
    │   ├── PageHero.astro            # Encabezado de páginas internas
    │   ├── VideoCard.astro           # Video de YouTube con fachada (carga al hacer clic)
    │   ├── Footer.astro
    │   └── WhatsAppFloat.astro
    ├── pages/                 # Mismas URLs del sitio en WordPress
    │   ├── index.astro        # /
    │   ├── quien-soy.astro    # /quien-soy/     (Biografía + línea de tiempo + títulos)
    │   ├── shows.astro        # /shows/
    │   ├── conferencias.astro # /conferencias/
    │   ├── videos.astro       # /videos/
    │   ├── contactame.astro   # /contactame/
    │   └── 404.astro
    └── styles/
        └── global.css         # Tokens de diseño (@theme de Tailwind 4)
```

### Del sitio actual al nuevo (inicio)

| Sitio actual (WordPress) | Nuevo componente |
| --- | --- |
| Hero «Javier Zapata — El Cielo es el límite» + botón Conferencias | `Hero.astro` (añade altímetro de pisos y cifras) |
| «Acerca de Mí»: tarjetas Biografía / Conferencias / Shows | `About.astro` + `Services.astro` |
| Banda «El cielo es el límite — Una conferencia diferente, divertida y convocante» | `ConferenceSpotlight.astro` |
| «Javier Zapata cuartas — Comunicador social…» con fotos | `About.astro` |
| Pestañas «títulos» (en Quién soy) | `Records.astro`, también en el inicio |
| «Nuestros Patrocinadores» | `Sponsors.astro` |
| (nuevo) Prensa: El Colombiano, Teleantioquia, Guinness | `Press.astro` |
| Contáctame «Estamos listos, hablemos!» | `CallToAction.astro` + `ContactForm.astro` |

## Diseño

- **Paleta:** tinta casi negra, hueso cálido para el texto y un solo acento, el rojo del uniforme de
  competencia (`signal-500 #e5232d`).
- **Tipografía:** Archivo variable en ancho condensado y mayúsculas para titulares atléticos; Inter para lectura.
  Ambas se sirven desde el propio sitio (Fontsource), sin Google Fonts.
- **Microinteracciones:** entrada al hacer scroll, contadores animados, barras del altímetro, edificios
  del skyline que crecen, tarjetas con zoom suave. Todo respeta `prefers-reduced-motion`.

## Fotos y logos

Las fotos están en `src/assets/images/` y los logos en `src/assets/logos/`. Astro las optimiza al compilar
(WebP/AVIF y varios tamaños), así que conviene guardar siempre el archivo en la mejor calidad disponible.

| Dónde | Archivo |
| --- | --- |
| Inicio · hero | `hero-conferencia-auditorio.webp` |
| Inicio · Acerca de mí (mosaico) | `medellin-mirador`, `salto-montacargas`, `parque-de-las-luces`, `salto-skyline` |
| Inicio · tarjetas Conferencias / Shows / Biografía | `conferencia-distancia`, `shows-cerveceria`, `biografia-salto-roca` (en `site.ts`) |
| Inicio · bloque de conferencia | `conferencia-salto-barra.webp` |
| Récords (inicio y biografía) | `salto-azotea.webp` |
| Biografía | `biografia-calle` (encabezado), `biografia-puente` |
| Conferencias | `conferencia-salto-auditorio` (encabezado), `conferencia-participante` |
| Shows | `shows-carpa` (encabezado), `shows-tarima-jz`, `shows-plazoleta`, `shows-publico-mesas`, `shows-salto-voluntario` |
| Videos | `azotea-aerea` (encabezado), `galeria/silueta` (portada del video), galería con todo `galeria/` |
| Contáctame | `retrato-contacto.webp` |

- **Logo:** `logos/javier-zapata.svg` y `logos/jz-monograma.svg` están vectorizados a partir del logo original
  (`javier-zapata-original.webp`, `jz-monograma.png`), así que se ven nítidos en cualquier pantalla.
  El favicon y `apple-touch-icon.png` salen del monograma.
- **Patrocinadores:** Sanki, Wakeup, Dzone, Mahalo, Siete y ZapataBikes usan su logo (en negro sobre la sección clara).
- **Prensa:** El Colombiano usa su logo; Teleantioquia y Guinness World Records van con ícono hasta tener su logo.
- **Secciones claras y oscuras:** la clase `.section-light` (en `global.css`) pone fondo hueso y texto oscuro. Acerca de mí, el bloque de conferencia, patrocinadores, prensa y los bloques de texto de las páginas internas son claros; hero, servicios, récords, contacto y pie de página siguen oscuros.
  GW, Oakley y Maxxis siguen como texto hasta tener su archivo.
- **Galería:** para sumar fotos, guárdalas en `src/assets/images/galeria/` y agrégalas en `src/data/gallery.ts`.
- `logos/el-colombiano.webp` llegó con las fotos pero no se usa: no está en la lista de patrocinadores.

`Photo.astro` sigue aceptando fotos sin archivo: si no recibe `src`, pinta un marcador `[IMAGEN: …]`.

## Desarrollo

Requiere Node.js 22 o superior.

```bash
npm install
```

```bash
npm run dev
```

```bash
npm run build
```

`npm run build` genera el sitio en `dist/`. `npm run preview` lo sirve localmente.

## Despliegue en Cloudflare Pages

1. En Cloudflare: **Workers & Pages → Create → Pages → Connect to Git** y elegir `catapiz/javierzapata`.
2. Configuración de compilación:
   - **Framework preset:** Astro
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Variable de entorno:** `NODE_VERSION` = `22`
3. Rama de producción: `main`. Cada rama adicional genera una URL de vista previa.
4. Agregar el dominio `javierzapatacuartas.com` en **Custom domains**.

No se necesita adaptador de Cloudflare: el sitio es estático. `public/_headers` se aplica automáticamente.

## Origen de los datos

Transcrito del sitio actual: biografía, los seis ascensos de la sección «títulos», texto de conferencias,
correo `info@zapatabikes.com`, teléfono 315 506 72 46, ubicación Medellín y patrocinadores
(GW, Oakley, Maxxis, Sanki, Wakeup, Dzone, Mahalo, Siete, ZapataBikes).

Texto nuevo, escrito para el prototipo y que conviene validar con Javier: los textos cortos de cada valor
de la conferencia, los formatos de conferencia, la página de Shows (tipos de evento y logística) y los
títulos de los videos de ejemplo.

### Pendiente de confirmar

- **Cantidad de récords Guinness:** la biografía dice «cinco (5) récords oficiales» y la página de
  conferencias dice «seis veces récord Guinness». El sitio usa 5 (la biografía) y muestra los 6 ascensos.
- **Torre Jin Mao:** el sitio actual dice 90 pisos en una pestaña y 88 en otra. Se usa 88.
- **Torre Mayor:** una pestaña dice 1 h 38 min y otra 1 h 30 min. Se usa 1 h 38 min.
- **WhatsApp:** el formulario y los botones abren WhatsApp con el 315 506 72 46. Confirmar que ese número
  tenga WhatsApp (si no, cambiar `contact.whatsapp` en `site.ts`).
- **Redes sociales y canal de YouTube:** el sitio actual muestra íconos pero no se pudieron leer los enlaces.
  Se agregan en `site.social`; los íconos aparecen solos cuando tienen URL.
- **Videos:** agregar el ID de YouTube del video destacado en `videos` (`site.ts`).
- **Fotos de cada récord:** no hay fotos de los ascensos (Coltejer, Colpatria, Jin Mao…). Si existen,
  se pueden agregar a la ficha de cada récord.
- **Logos de GW, Oakley y Maxxis.**
