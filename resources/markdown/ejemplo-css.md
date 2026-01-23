# Guía completa de estilos modernos con CSS: Flexbox, Grid, variables, animaciones y responsive design

Guía práctica de CSS moderno que cubre los conceptos fundamentales y avanzados para crear interfaces web profesionales. Incluye Flexbox, CSS Grid, variables personalizadas, animaciones, transiciones, diseño responsive con media queries, y mejores prácticas para desarrollo frontend moderno.

## Introducción

CSS (Cascading Style Sheets) es el lenguaje utilizado para describir la presentación de documentos HTML. Con CSS moderno, puedes crear diseños increíbles, responsivos y con animaciones fluidas que mejoran significativamente la experiencia de usuario.

**Evolución de CSS:**
- CSS1 (1996): Estilos básicos
- CSS2 (1998): Posicionamiento y media types
- CSS3 (2011-presente): Módulos, flexbox, grid, animaciones, transforms
- CSS4 (futuro): Nuevas características experimentales

---

## Layout moderno

### Flexbox

Perfecto para layouts unidimensionales (en fila o columna). Ideal para alinear elementos, distribuir espacio y crear componentes flexibles.

**Conceptos clave:**
- **Contenedor flex**: El elemento padre con `display: flex`
- **Items flex**: Los hijos directos del contenedor
- **Eje principal**: Dirección del flex (row o column)
- **Eje cruzado**: Perpendicular al eje principal

```css
/* Contenedor flex básico */
.container {
    display: flex;
    justify-content: space-between;  /* Distribución en eje principal */
    align-items: center;             /* Alineación en eje cruzado */
    gap: 1rem;                       /* Espacio entre items */
    flex-wrap: wrap;                 /* Permite saltos de línea */
}

/* Control de items individuales */
.item {
    flex: 1;                         /* Crecimiento: 1, reducción: 1, base: 0 */
    flex-basis: 200px;               /* Tamaño base */
    flex-shrink: 0;                  /* No se reduce */
}

/* Ejemplo práctico: Navbar */
.navbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem 2rem;
    background-color: #1a202c;
}

.navbar-menu {
    display: flex;
    gap: 2rem;
    list-style: none;
}

/* Ejemplo: Cards en fila */
.card-container {
    display: flex;
    gap: 1.5rem;
    flex-wrap: wrap;
}

.card {
    flex: 1 1 300px;  /* Crece, se reduce, base 300px */
    padding: 1.5rem;
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}
```

**Propiedades principales:**

| Propiedad | Valores | Descripción |
|-----------|---------|-------------|
| `flex-direction` | row, column, row-reverse, column-reverse | Define el eje principal |
| `justify-content` | flex-start, center, flex-end, space-between, space-around | Alineación en eje principal |
| `align-items` | flex-start, center, flex-end, stretch, baseline | Alineación en eje cruzado |
| `flex-wrap` | nowrap, wrap, wrap-reverse | Permite saltos de línea |
| `gap` | <length> | Espacio entre items |

### CSS Grid

Ideal para layouts bidimensionales complejos. Permite control preciso de filas y columnas simultáneamente.

**Conceptos clave:**
- **Grid container**: El elemento con `display: grid`
- **Grid items**: Los hijos directos
- **Tracks**: Filas y columnas del grid
- **Grid lines**: Líneas que dividen las celdas
- **Grid areas**: Áreas nombradas del grid

```css
/* Grid básico */
.grid-container {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 2rem;
    padding: 2rem;
}

/* Grid con áreas nombradas */
.layout {
    display: grid;
    grid-template-areas:
        "header header header"
        "sidebar main main"
        "footer footer footer";
    grid-template-columns: 250px 1fr 1fr;
    grid-template-rows: auto 1fr auto;
    gap: 1rem;
    min-height: 100vh;
}

.header { grid-area: header; }
.sidebar { grid-area: sidebar; }
.main { grid-area: main; }
.footer { grid-area: footer; }

/* Grid responsive con auto-fit */
.gallery {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 1rem;
}

/* Control de items individuales */
.featured-item {
    grid-column: span 2;  /* Ocupa 2 columnas */
    grid-row: span 2;     /* Ocupa 2 filas */
}

/* Grid con fracciones */
.dashboard {
    display: grid;
    grid-template-columns: 1fr 2fr 1fr;  /* 25% 50% 25% */
    grid-template-rows: 100px 1fr 80px;
    gap: 1.5rem;
}
```

**Funciones útiles:**

```css
/* repeat() - Repetir patrones */
grid-template-columns: repeat(3, 1fr);  /* 3 columnas iguales */
grid-template-columns: repeat(auto-fill, 200px);  /* Tantas como quepan */

/* minmax() - Tamaño mínimo y máximo */
grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));

/* fit-content() - Ajustar al contenido */
grid-template-columns: fit-content(300px) 1fr;
```

---

## Variables CSS (custom properties)

Las variables CSS hacen tu código más mantenible, reutilizable y fácil de actualizar. Permiten definir valores una vez y usarlos en todo el proyecto.

```css
/* Definir variables globales */
:root {
    /* Colores */
    --primary-color: #3b82f6;
    --secondary-color: #8b5cf6;
    --success-color: #10b981;
    --danger-color: #ef4444;
    --text-color: #1f2937;
    --bg-color: #ffffff;
    
    /* Espaciado */
    --spacing-xs: 0.25rem;
    --spacing-sm: 0.5rem;
    --spacing-md: 1rem;
    --spacing-lg: 2rem;
    --spacing-xl: 4rem;
    
    /* Tipografía */
    --font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    --font-size-sm: 0.875rem;
    --font-size-base: 1rem;
    --font-size-lg: 1.25rem;
    --font-size-xl: 1.5rem;
    
    /* Bordes */
    --border-radius-sm: 4px;
    --border-radius-md: 8px;
    --border-radius-lg: 16px;
    
    /* Sombras */
    --shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.1);
    --shadow-md: 0 4px 6px rgba(0, 0, 0, 0.1);
    --shadow-lg: 0 10px 20px rgba(0, 0, 0, 0.15);
    
    /* Transiciones */
    --transition-fast: 150ms ease;
    --transition-base: 300ms ease;
    --transition-slow: 500ms ease;
}

/* Usar variables */
.button {
    background-color: var(--primary-color);
    padding: var(--spacing-md) var(--spacing-lg);
    border-radius: var(--border-radius-md);
    font-size: var(--font-size-base);
    box-shadow: var(--shadow-md);
    transition: all var(--transition-base);
}

.button:hover {
    background-color: color-mix(in srgb, var(--primary-color) 80%, black);
    box-shadow: var(--shadow-lg);
}

/* Variables con valores fallback */
.element {
    color: var(--text-color, #000000);  /* Si no existe, usa negro */
}

/* Variables específicas de componente */
.card {
    --card-padding: var(--spacing-lg);
    --card-bg: var(--bg-color);
    
    padding: var(--card-padding);
    background-color: var(--card-bg);
}

/* Modificar variables con JavaScript */
/* 
document.documentElement.style.setProperty('--primary-color', '#ff0000');
*/
```

**Tema oscuro con variables:**

```css
:root {
    --bg-color: #ffffff;
    --text-color: #1f2937;
    --card-bg: #f9fafb;
}

[data-theme="dark"] {
    --bg-color: #1f2937;
    --text-color: #f9fafb;
    --card-bg: #374151;
}

body {
    background-color: var(--bg-color);
    color: var(--text-color);
}
```

---

## Animaciones y transiciones

### Transiciones

Las transiciones permiten cambios suaves entre estados. Ideales para interacciones hover, focus, etc.

```css
/* Transición básica */
.elemento {
    transition: all 0.3s ease;
}

.elemento:hover {
    transform: scale(1.05);
}

/* Transición de propiedades específicas */
.button {
    background-color: #3b82f6;
    transform: translateY(0);
    box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    
    transition-property: background-color, transform, box-shadow;
    transition-duration: 0.2s, 0.3s, 0.2s;
    transition-timing-function: ease, ease-out, ease;
}

.button:hover {
    background-color: #2563eb;
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(0,0,0,0.15);
}

/* Shorthand */
.card {
    transition: transform 0.3s ease-out, box-shadow 0.3s ease;
}

.card:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 25px rgba(0,0,0,0.2);
}

/* Diferentes timing functions */
.element-1 { transition: all 0.3s linear; }
.element-2 { transition: all 0.3s ease; }
.element-3 { transition: all 0.3s ease-in; }
.element-4 { transition: all 0.3s ease-out; }
.element-5 { transition: all 0.3s ease-in-out; }
.element-6 { transition: all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55); }
```

### Animaciones

Las animaciones permiten movimientos complejos y secuencias con keyframes.

```css
/* Animación básica */
@keyframes fadeIn {
    from {
        opacity: 0;
        transform: translateY(20px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.animado {
    animation: fadeIn 0.5s ease-out;
}

/* Animación con múltiples keyframes */
@keyframes bounce {
    0% { transform: translateY(0); }
    25% { transform: translateY(-20px); }
    50% { transform: translateY(0); }
    75% { transform: translateY(-10px); }
    100% { transform: translateY(0); }
}

.bouncing {
    animation: bounce 1s ease-in-out infinite;
}

/* Animación compleja */
@keyframes slideInFromLeft {
    0% {
        transform: translateX(-100%);
        opacity: 0;
    }
    50% {
        opacity: 0.5;
    }
    100% {
        transform: translateX(0);
        opacity: 1;
    }
}

.slide-in {
    animation: slideInFromLeft 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55);
}

/* Animación continua (loading spinner) */
@keyframes spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
}

.spinner {
    animation: spin 1s linear infinite;
}

/* Animación con delays */
.item:nth-child(1) { animation: fadeIn 0.5s ease-out 0s; }
.item:nth-child(2) { animation: fadeIn 0.5s ease-out 0.1s; }
.item:nth-child(3) { animation: fadeIn 0.5s ease-out 0.2s; }
.item:nth-child(4) { animation: fadeIn 0.5s ease-out 0.3s; }

/* Propiedades de animación */
.animated-element {
    animation-name: fadeIn;
    animation-duration: 1s;
    animation-timing-function: ease-in-out;
    animation-delay: 0.5s;
    animation-iteration-count: infinite;
    animation-direction: alternate;
    animation-fill-mode: both;
    animation-play-state: running;
}

/* Shorthand */
.animated-element {
    animation: fadeIn 1s ease-in-out 0.5s infinite alternate both;
}
```

**Animaciones útiles:**

```css
/* Pulse */
@keyframes pulse {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.05); }
}

/* Shake */
@keyframes shake {
    0%, 100% { transform: translateX(0); }
    10%, 30%, 50%, 70%, 90% { transform: translateX(-10px); }
    20%, 40%, 60%, 80% { transform: translateX(10px); }
}

/* Fade in up */
@keyframes fadeInUp {
    from {
        opacity: 0;
        transform: translateY(30px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

/* Rotate in */
@keyframes rotateIn {
    from {
        opacity: 0;
        transform: rotate(-200deg);
    }
    to {
        opacity: 1;
        transform: rotate(0);
    }
}
```

---

## Responsive design

El diseño responsive asegura que tu sitio se vea bien en todos los dispositivos.

**Estrategia mobile first:**

```css
/* Base: Mobile (< 768px) */
.container {
    padding: 1rem;
    width: 100%;
}

.nav {
    flex-direction: column;
}

/* Tablet (≥ 768px) */
@media (min-width: 768px) {
    .container {
        padding: 2rem;
        max-width: 720px;
        margin: 0 auto;
    }
    
    .nav {
        flex-direction: row;
    }
    
    .grid {
        grid-template-columns: repeat(2, 1fr);
    }
}

/* Desktop (≥ 1024px) */
@media (min-width: 1024px) {
    .container {
        padding: 3rem;
        max-width: 960px;
    }
    
    .grid {
        grid-template-columns: repeat(3, 1fr);
    }
}

/* Large Desktop (≥ 1280px) */
@media (min-width: 1280px) {
    .container {
        max-width: 1200px;
    }
    
    .grid {
        grid-template-columns: repeat(4, 1fr);
    }
}
```

**Breakpoints comunes:**

```css
/* Extra small devices (phones, menos de 576px) */
/* No media query necesario (mobile first) */

/* Small devices (landscape phones, 576px y más) */
@media (min-width: 576px) { }

/* Medium devices (tablets, 768px y más) */
@media (min-width: 768px) { }

/* Large devices (desktops, 992px y más) */
@media (min-width: 992px) { }

/* Extra large devices (large desktops, 1200px y más) */
@media (min-width: 1200px) { }

/* Extra extra large devices (very large desktops, 1400px y más) */
@media (min-width: 1400px) { }
```

**Media queries avanzadas:**

```css
/* Orientación */
@media (orientation: landscape) {
    .hero { height: 50vh; }
}

@media (orientation: portrait) {
    .hero { height: 80vh; }
}

/* Dispositivos táctiles */
@media (hover: none) and (pointer: coarse) {
    .button { min-height: 44px; }  /* Área táctil mínima */
}

/* Modo oscuro del sistema */
@media (prefers-color-scheme: dark) {
    :root {
        --bg-color: #1f2937;
        --text-color: #f9fafb;
    }
}

/* Movimiento reducido (accesibilidad) */
@media (prefers-reduced-motion: reduce) {
    * {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
    }
}

/* Alto contraste */
@media (prefers-contrast: high) {
    .button {
        border: 2px solid currentColor;
    }
}

/* Resolución de pantalla */
@media (-webkit-min-device-pixel-ratio: 2), (min-resolution: 192dpi) {
    .logo {
        background-image: url('logo@2x.png');
    }
}
```

**Container queries (experimental):**

```css
.card-container {
    container-type: inline-size;
}

@container (min-width: 400px) {
    .card {
        display: flex;
        flex-direction: row;
    }
}
```

---

## Mejores prácticas y tips

### Box model consistente

```css
/* Aplicar globalmente */
*, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
}
```

### Reset/Normalize CSS

```css
/* Reset moderno minimalista */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

html {
    font-size: 16px;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
}

body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    line-height: 1.6;
}

img, picture, video, canvas, svg {
    display: block;
    max-width: 100%;
}

input, button, textarea, select {
    font: inherit;
}
```

### Nombres de clases con metodología BEM

```css
/* Block Element Modifier */
.card { }                    /* Block */
.card__title { }            /* Element */
.card__title--large { }     /* Modifier */
.card--featured { }         /* Block modifier */
```

### Arquitectura CSS modular

```css
/* Organización de archivos */
/*
styles/
├── base/
│   ├── reset.css
│   ├── typography.css
│   └── variables.css
├── components/
│   ├── button.css
│   ├── card.css
│   └── navbar.css
├── layout/
│   ├── grid.css
│   └── header.css
├── pages/
│   └── home.css
└── main.css
*/
```

### Utility classes útiles

```css
/* Display */
.d-none { display: none; }
.d-block { display: block; }
.d-flex { display: flex; }
.d-grid { display: grid; }

/* Spacing */
.mt-1 { margin-top: 0.25rem; }
.mt-2 { margin-top: 0.5rem; }
.mt-3 { margin-top: 1rem; }
.mt-4 { margin-top: 1.5rem; }
.mt-5 { margin-top: 3rem; }

/* Text alignment */
.text-left { text-align: left; }
.text-center { text-align: center; }
.text-right { text-align: right; }

/* Colors */
.text-primary { color: var(--primary-color); }
.bg-primary { background-color: var(--primary-color); }
```

### Performance

```css
/* Usar transform y opacity para animaciones (GPU accelerated) */
.optimizado {
    will-change: transform, opacity;
    transform: translateZ(0);  /* Forzar aceleración por hardware */
}

/* Evitar propiedades costosas */
/* Costoso: width, height, left, top, margin */
/* Eficiente: transform, opacity */

/* Cargar fuentes de forma eficiente */
@font-face {
    font-family: 'CustomFont';
    src: url('font.woff2') format('woff2');
    font-display: swap;  /* Mostrar texto mientras carga la fuente */
}
```

### Accesibilidad

```css
/* Skip link para navegación por teclado */
.skip-link {
    position: absolute;
    top: -40px;
    left: 0;
    padding: 8px;
    background-color: #000;
    color: #fff;
    z-index: 100;
}

.skip-link:focus {
    top: 0;
}

/* Focus visible para teclado */
:focus-visible {
    outline: 2px solid var(--primary-color);
    outline-offset: 2px;
}

/* Ocultar visualmente pero mantener para lectores de pantalla */
.sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
}
```

---

## Frameworks y herramientas

### Frameworks CSS populares

**Tailwind CSS** - Utility-first framework que permite crear diseños rápidamente con clases predefinidas.

```html
<button class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
  Button
</button>
```

**Bootstrap** - Framework completo con componentes pre-diseñados.

**Bulma** - Framework moderno basado en Flexbox.

**Foundation** - Framework profesional para sitios complejos.

### Preprocesadores

**Sass/SCSS** - Añade funcionalidades como variables, nesting, mixins.

```scss
// Variables
$primary-color: #3b82f6;

// Nesting
.card {
    padding: 1rem;
    
    &__title {
        font-size: 1.5rem;
    }
    
    &:hover {
        box-shadow: 0 4px 8px rgba(0,0,0,0.1);
    }
}

// Mixins
@mixin flex-center {
    display: flex;
    justify-content: center;
    align-items: center;
}

.container {
    @include flex-center;
}
```

**PostCSS** - Herramienta para transformar CSS con plugins JavaScript.

### Herramientas útiles

- **Autoprefixer** - Añade prefijos de navegador automáticamente
- **PurgeCSS** - Elimina CSS no utilizado
- **Stylelint** - Linter para CSS
- **CSS Modules** - CSS con scope local

---

## Recursos recomendados

**Documentación oficial:**
- MDN Web Docs - Referencia completa de CSS
- W3C CSS Specifications - Especificaciones oficiales

**Herramientas de aprendizaje:**
- Flexbox Froggy - Aprender Flexbox jugando
- Grid Garden - Aprender CSS Grid jugando
- CSS Diner - Selectores CSS interactivos

**Herramientas de desarrollo:**
- Can I Use - Compatibilidad de navegadores
- CSS Tricks - Trucos y tutoriales
- CodePen - Experimentar con código
- CSS Gradient - Generador de gradientes

---

**Fecha:** 01-2024
**Referencia:** Guía completa de estilos modernos con CSS
