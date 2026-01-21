# Clon de la landing page de GTA VI con animaciones scroll

Tutorial completo para crear una réplica educativa de la página oficial de Grand Theft Auto VI, implementando animaciones complejas controladas por scroll usando GSAP y ScrollTrigger.

## Sobre el proyecto

Este proyecto es una recreación con fines educativos de la landing page oficial de GTA VI desarrollada por Rockstar Games. El objetivo es aprender técnicas avanzadas de animación web, específicamente:

- **Animaciones controladas por scroll** (scroll-driven animations)
- **Efectos de zoom y escala** sincronizados con el scroll
- **Máscaras CSS** con SVG para revelar contenido
- **Transiciones complejas** entre secciones

**Advertencia:** Este es un proyecto educativo. Los assets (imágenes, logos, fuentes) son propiedad de Rockstar Games.

## Stack tecnológico

### Astro

**¿Por qué Astro?**

```
✅ Cero JavaScript por defecto (mejor performance)
✅ Soporte multi-framework (React, Vue, Svelte)
✅ Dev server rápido con Vite
✅ Build optimizado para producción
✅ Ideal para sitios de contenido con interactividad selectiva
```

En este proyecto, Astro se usa como **base del entorno de desarrollo** sin frameworks de UI, priorizando HTML y JavaScript vanilla para mantener el control total sobre las animaciones.

**Instalación:**

```bash
npm create astro@latest gta6-clone
cd gta6-clone
npm install
```

**Configuración inicial:**

```bash
# Instalar dependencias
npm install gsap
npm install -D tailwindcss

# Inicializar Tailwind
npx tailwindcss init
```

### GSAP (GreenSock Animation Platform)

**La biblioteca de animaciones más potente para la web.**

```
Ventajas de GSAP:
  ✅ Performance nativa (60fps garantizado)
  ✅ API simple y consistente
  ✅ Compatibilidad cross-browser
  ✅ Plugins poderosos (ScrollTrigger, Draggable, MotionPath)
  ✅ Control total del timeline
  ✅ Usado por Netflix, Google, Apple
```

**Instalación:**

```bash
npm install gsap
```

**Importación en el proyecto:**

```javascript
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Registrar plugin
gsap.registerPlugin(ScrollTrigger);
```

### ScrollTrigger

**El plugin de GSAP que hace magia con el scroll.**

ScrollTrigger es **exactamente lo que usa el sitio oficial de Rockstar** para sincronizar animaciones con el scroll del usuario.

**Capacidades principales:**

```
- Activar animaciones al llegar a cierto punto del scroll
- Vincular progreso de animación con posición del scroll
- Pin elements (fijar elementos mientras scrolleas)
- Scrub (animación suave atada 1:1 con el scroll)
- Callbacks en diferentes puntos (onEnter, onLeave, etc.)
```

### Tailwind CSS

Framework de CSS utilitario para estilizar rápidamente.

**Nota:** El sitio original de GTA VI parece usar **CSS-in-JS**, pero Tailwind simplifica el desarrollo del clon.

**Configuración básica:**

```javascript
// tailwind.config.mjs
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      fontFamily: {
        pricedown: ['Pricedown', 'sans-serif'],
        chaney: ['Chaney', 'sans-serif']
      }
    },
  },
  plugins: [],
}
```

## Estructura del proyecto

```
gta6-clone/
├── src/
│   ├── layouts/
│   │   └── Layout.astro          # Layout principal
│   ├── pages/
│   │   └── index.astro           # Página principal
│   ├── components/
│   │   ├── Hero.astro            # Sección hero con animación zoom
│   │   ├── LogoReveal.astro      # Efecto de máscara del logo
│   │   └── ScrollIndicator.astro # Botón "Keep Scrolling"
│   ├── assets/
│   │   ├── images/               # Imágenes y logos
│   │   ├── fonts/                # Fuentes Pricedown y Chaney
│   │   └── logo.svg              # Logo SVG para máscara
│   └── styles/
│       └── global.css            # Estilos globales
├── public/
│   └── videos/                   # Videos de GTA VI
├── package.json
└── astro.config.mjs
```

## Configuración inicial del layout

### 1. Layout base con altura extendida

Para probar animaciones de scroll, necesitamos espacio suficiente:

```html
<!-- src/layouts/Layout.astro -->
---
interface Props {
  title: string;
}

const { title } = Astro.props;
---

<!DOCTYPE html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width" />
    <title>{title}</title>
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  </head>
  <body class="bg-black text-white">
    <slot />
    
    <style>
      body {
        /* Altura extendida para testing de scroll */
        min-height: 300vh;
        
        /* Desactivar overscroll bounce en macOS/iOS */
        overscroll-behavior: none;
      }
    </style>
  </body>
</html>
```

### 2. Desactivar overscroll bounce

**¿Por qué?**

En laptops Mac y dispositivos iOS, el navegador tiene un "rebote" al llegar al final del scroll que puede interferir con las animaciones.

```css
/* Solución global */
html, body {
  overscroll-behavior: none;
  overscroll-behavior-y: none;
}

/* Alternativa para elemento específico */
.scroll-container {
  overscroll-behavior: contain;
}
```

## Efecto 1: Hero con zoom out

### Concepto

El sitio original inicia con una imagen **escalada al 150-200%** (zoom in) y, al hacer scroll, **reduce la escala gradualmente hasta 100%** (zoom out), creando un efecto de alejamiento de cámara cinematográfico.

### Estructura HTML

```html
<!-- src/components/Hero.astro -->
<section id="hero" class="relative h-screen w-full overflow-hidden">
  <!-- Imagen de fondo -->
  <div id="hero-bg" class="absolute inset-0">
    <img 
      src="/images/gta6-hero.jpg" 
      alt="GTA VI" 
      class="w-full h-full object-cover"
    />
  </div>
  
  <!-- Logo superpuesto -->
  <div id="hero-logo" class="absolute inset-0 flex items-center justify-center">
    <img 
      src="/images/gta6-logo.png" 
      alt="Grand Theft Auto VI" 
      class="w-2/3 md:w-1/2"
    />
  </div>
</section>

<script>
  import { gsap } from 'gsap';
  import { ScrollTrigger } from 'gsap/ScrollTrigger';
  
  gsap.registerPlugin(ScrollTrigger);
  
  // Animación de zoom out
  gsap.from('#hero-bg', {
    scale: 1.5,  // Inicia con zoom in al 150%
    scrollTrigger: {
      trigger: '#hero',
      start: 'top top',
      end: 'bottom top',
      scrub: 1,  // Animación suave atada al scroll
      markers: false  // Cambia a true para debugging
    }
  });
  
  // Logo se mantiene en posición pero también se escala
  gsap.from('#hero-logo', {
    scale: 1.2,
    opacity: 0.8,
    scrollTrigger: {
      trigger: '#hero',
      start: 'top top',
      end: 'bottom top',
      scrub: 1
    }
  });
</script>
```

### Explicación del código

**GSAP `from()` vs `to()`:**

```javascript
// from() - De este estado AL estado actual
gsap.from(element, { scale: 1.5 })
// Significa: "Inicia en scale 1.5 y anima hasta el estado actual (scale 1)"

// to() - Del estado actual A este estado
gsap.to(element, { scale: 0.5 })
// Significa: "Desde el estado actual (scale 1) anima hasta scale 0.5"
```

**ScrollTrigger config:**

```javascript
{
  trigger: '#hero',        // Elemento que activa la animación
  start: 'top top',        // Inicia cuando el top del trigger toca el top del viewport
  end: 'bottom top',       // Termina cuando el bottom del trigger toca el top del viewport
  scrub: 1,                // Suavizado de 1 segundo (true = sin suavizado)
  markers: false           // Mostrar marcadores de debug
}
```

**Valores de `start` y `end`:**

```
Formato: "trigger viewport"

Ejemplos:
  'top top'       = top del elemento toca top del viewport
  'top center'    = top del elemento toca center del viewport
  'center bottom' = center del elemento toca bottom del viewport
  'bottom top'    = bottom del elemento toca top del viewport
  
También acepta píxeles u porcentajes:
  'top 80%'       = top del elemento toca el 80% del viewport
  'top +=100px'   = 100px después de que top toque top
```

## Efecto 2: Máscara de logo con reveal

### El efecto "Wow"

Este es el efecto más impresionante del sitio:

1. Aparece el logo de "Grand Theft Auto VI"
2. El logo funciona como **ventana/máscara**
3. A través de las letras del logo se **revela contenido** (video, imágenes)
4. El logo **crece exponencialmente** hasta llenar la pantalla
5. El contenido detrás inunda la vista
6. Transición a blanco puro

### Técnica: CSS `mask-image`

**¿Qué es mask-image?**

Permite usar una imagen (generalmente SVG) como máscara: el contenido solo es visible en las áreas no transparentes de la máscara.

```css
.masked-element {
  mask-image: url('/logo.svg');
  mask-size: 100%;
  mask-position: center;
  mask-repeat: no-repeat;
}
```

### Implementación completa

**1. Preparar el SVG del logo:**

```html
<!-- public/logo.svg -->
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 300">
  <text x="50%" y="50%" text-anchor="middle" dominant-baseline="middle" 
        font-family="Pricedown" font-size="120" fill="white">
    GRAND THEFT AUTO
  </text>
</svg>
```

**Consejo:** Exporta el logo desde Figma/Illustrator o extrae el SVG del sitio original con DevTools.

**2. HTML structure:**

```html
<!-- src/components/LogoReveal.astro -->
<section id="logo-reveal" class="relative h-[200vh]">
  <!-- Contenedor fijo (pinned) -->
  <div id="logo-pin" class="sticky top-0 h-screen w-full overflow-hidden">
    
    <!-- Contenido que se revela (video/imagen) -->
    <div id="reveal-content" class="absolute inset-0 bg-black">
      <video 
        autoplay 
        muted 
        loop 
        playsinline
        class="w-full h-full object-cover"
      >
        <source src="/videos/gta6-trailer.mp4" type="video/mp4">
      </video>
    </div>
    
    <!-- Overlay blanco para transición final -->
    <div id="white-overlay" class="absolute inset-0 bg-white opacity-0"></div>
  </div>
</section>

<script>
  import { gsap } from 'gsap';
  import { ScrollTrigger } from 'gsap/ScrollTrigger';
  
  gsap.registerPlugin(ScrollTrigger);
  
  // Timeline de la animación
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: '#logo-reveal',
      start: 'top top',
      end: 'bottom bottom',
      scrub: 1,
      pin: '#logo-pin',  // Fijar el contenedor mientras scrolleas
      anticipatePin: 1
    }
  });
  
  // 1. Aplicar máscara inicial
  tl.set('#reveal-content', {
    maskImage: 'url(/logo.svg)',
    maskSize: '50%',
    maskPosition: 'center',
    maskRepeat: 'no-repeat'
  });
  
  // 2. Crecer la máscara progresivamente
  tl.to('#reveal-content', {
    maskSize: 'clamp(100%, 500vw, 1000vw)',  // Crece enormemente
    duration: 3,
    ease: 'power2.inOut'
  });
  
  // 3. Fade a blanco al final
  tl.to('#white-overlay', {
    opacity: 1,
    duration: 1,
    ease: 'power2.inOut'
  }, '-=0.5');  // Inicia 0.5s antes de que termine la animación anterior
</script>

<style>
  /* Asegurar que mask funcione en todos los navegadores */
  #reveal-content {
    -webkit-mask-image: var(--mask-image);
    -webkit-mask-size: var(--mask-size);
    -webkit-mask-position: var(--mask-position);
    -webkit-mask-repeat: var(--mask-repeat);
  }
</style>
```

### Explicación del truco de `clamp()`

```javascript
maskSize: 'clamp(100%, 500vw, 1000vw)'
```

**¿Por qué valores tan grandes?**

- El logo tiene "huecos" (el interior de las letras como 'A', 'O', 'R', etc.)
- Al escalar a **500-1000vw** (5-10 veces el ancho del viewport), incluso el hueco más pequeño se vuelve enorme
- Esto garantiza que el hueco de una sola letra cubra toda la pantalla, revelando el contenido completamente

**Alternativa sin clamp:**

```javascript
maskSize: '800%'  // Más simple pero menos flexible
```

### Debugging de máscaras

```javascript
// Añade esto temporalmente para ver la máscara
scrollTrigger: {
  // ...config
  onUpdate: (self) => {
    console.log('Progress:', self.progress);
    console.log('Mask size:', window.getComputedStyle(element).maskSize);
  }
}
```

## Efecto 3: Indicador de scroll animado

### El botón "Keep Scrolling"

Botón pulsante que invita al usuario a scrollear, con animación de bounce puro en CSS.

```html
<!-- src/components/ScrollIndicator.astro -->
<div class="fixed bottom-8 left-1/2 -translate-x-1/2 z-50">
  <button id="scroll-indicator" class="scroll-btn">
    <span class="block text-sm uppercase tracking-wider">Keep Scrolling</span>
    <svg 
      class="w-6 h-6 mx-auto mt-2" 
      fill="none" 
      stroke="currentColor" 
      viewBox="0 0 24 24"
    >
      <path 
        stroke-linecap="round" 
        stroke-linejoin="round" 
        stroke-width="2" 
        d="M19 14l-7 7m0 0l-7-7m7 7V3"
      />
    </svg>
  </button>
</div>

<style>
  .scroll-btn {
    @apply px-6 py-3 bg-white/10 backdrop-blur-md rounded-full border border-white/20;
    @apply text-white font-medium;
    @apply hover:bg-white/20 transition-colors;
    animation: bounce 2s infinite;
  }
  
  @keyframes bounce {
    0%, 100% {
      transform: translateY(0);
    }
    50% {
      transform: translateY(-10px);
    }
  }
  
  .scroll-btn svg {
    animation: arrow-bounce 1.5s infinite;
  }
  
  @keyframes arrow-bounce {
    0%, 100% {
      transform: translateY(0);
      opacity: 1;
    }
    50% {
      transform: translateY(5px);
      opacity: 0.5;
    }
  }
</style>

<script>
  // Ocultar el indicador después de scrollear
  import { gsap } from 'gsap';
  import { ScrollTrigger } from 'gsap/ScrollTrigger';
  
  gsap.registerPlugin(ScrollTrigger);
  
  gsap.to('#scroll-indicator', {
    opacity: 0,
    pointerEvents: 'none',
    scrollTrigger: {
      start: '200 top',  // Desaparece después de 200px de scroll
      end: '300 top',
      scrub: true
    }
  });
</script>
```

## Fuentes personalizadas

### Descargar fuentes del sitio original

**Fuentes usadas en GTA VI:**

1. **Pricedown** - Para el logo y títulos principales
2. **Chaney** - Para texto de apoyo

**Cómo obtener las fuentes:**

```
Opción 1: Desde DevTools (educativo)
  1. Abre rockstargames.com/gta-vi
  2. DevTools > Network > Filter: Font
  3. Descarga los archivos .woff2

Opción 2: Google Fonts / Font Squirrel
  Busca alternativas similares si no tienes las originales
```

### Configurar fuentes en Astro

**1. Estructura de archivos:**

```
src/
└── assets/
    └── fonts/
        ├── pricedown.woff2
        └── chaney.woff2
```

**2. CSS global:**

```css
/* src/styles/global.css */
@font-face {
  font-family: 'Pricedown';
  src: url('/fonts/pricedown.woff2') format('woff2');
  font-weight: normal;
  font-style: normal;
  font-display: swap;
}

@font-face {
  font-family: 'Chaney';
  src: url('/fonts/chaney.woff2') format('woff2');
  font-weight: normal;
  font-style: normal;
  font-display: swap;
}

/* Aplicar globalmente */
body {
  font-family: 'Chaney', sans-serif;
}

h1, h2, h3 {
  font-family: 'Pricedown', sans-serif;
  text-transform: uppercase;
}
```

**3. Uso en componentes:**

```html
<h1 class="font-pricedown text-6xl">Grand Theft Auto VI</h1>
<p class="font-chaney text-lg">Coming 2025</p>
```

## Optimizaciones y mejores prácticas

### 1. Performance de animaciones

**Propiedades baratas vs caras:**

```javascript
// ✅ Baratas (GPU accelerated)
gsap.to(element, {
  x: 100,              // transform: translateX()
  y: 100,              // transform: translateY()
  scale: 1.5,          // transform: scale()
  rotation: 45,        // transform: rotate()
  opacity: 0.5         // opacity
});

// ❌ Caras (causan reflow/repaint)
gsap.to(element, {
  width: '500px',      // Evitar
  height: '500px',     // Evitar
  top: '100px',        // Evitar
  left: '100px'        // Evitar
});
```

**Forzar aceleración GPU:**

```css
.animated-element {
  will-change: transform, opacity;
  transform: translateZ(0);  /* Forzar capa GPU */
}
```

### 2. Lazy loading de videos

```html
<video 
  preload="none"           <!-- No cargar hasta que sea necesario -->
  loading="lazy"           <!-- Lazy load nativo -->
  autoplay 
  muted 
  loop 
  playsinline
>
  <source src="/videos/gta6-trailer.mp4" type="video/mp4">
</video>
```

**Con Intersection Observer:**

```javascript
const video = document.querySelector('video');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      video.src = video.dataset.src;  // Cargar cuando sea visible
      video.load();
      observer.unobserve(video);
    }
  });
});

observer.observe(video);
```

### 3. ScrollTrigger refresh

Llama a `ScrollTrigger.refresh()` después de cargar imágenes o cambiar layout:

```javascript
window.addEventListener('load', () => {
  ScrollTrigger.refresh();
});

// Después de cargar imágenes dinámicamente
images.forEach(img => {
  img.onload = () => ScrollTrigger.refresh();
});
```

### 4. Debugging con markers

```javascript
scrollTrigger: {
  markers: true,  // Muestra líneas de start/end
  id: "hero",     // Etiqueta personalizada
}
```

**Markers en producción:**

```javascript
const isDev = import.meta.env.DEV;

scrollTrigger: {
  markers: isDev,  // Solo en desarrollo
}
```

## Página completa integrada

```html
<!-- src/pages/index.astro -->
---
import Layout from '../layouts/Layout.astro';
import Hero from '../components/Hero.astro';
import LogoReveal from '../components/LogoReveal.astro';
import ScrollIndicator from '../components/ScrollIndicator.astro';
---

<Layout title="GTA VI - Clone">
  <Hero />
  <LogoReveal />
  <ScrollIndicator />
  
  <!-- Sección adicional (para segunda parte) -->
  <section class="relative h-screen bg-black">
    <div class="container mx-auto px-4 h-full flex items-center justify-center">
      <h2 class="font-pricedown text-4xl md:text-6xl text-white">
        Gallery & More
      </h2>
    </div>
  </section>
</Layout>
```

## Comandos útiles

### Desarrollo

```bash
# Iniciar dev server
npm run dev

# Dev server en red local (para testing mobile)
npm run dev -- --host

# Build para producción
npm run build

# Preview del build
npm run preview
```

### Debugging

```bash
# Ver warnings de GSAP
console.log(gsap.version)
console.log(ScrollTrigger.getAll())

# Limpiar todas las instancias de ScrollTrigger
ScrollTrigger.getAll().forEach(t => t.kill())

# Refrescar cálculos
ScrollTrigger.refresh()
```

## Recursos adicionales

### Documentación oficial

```
GSAP:
  https://greensock.com/docs/

ScrollTrigger:
  https://greensock.com/docs/v3/Plugins/ScrollTrigger

Astro:
  https://docs.astro.build

Tailwind CSS:
  https://tailwindcss.com/docs
```

### Ejemplos de ScrollTrigger

```
CodePen oficial de GSAP:
  https://codepen.io/GreenSock

Demos de ScrollTrigger:
  https://greensock.com/st-demos

ScrollTrigger Cheat Sheet:
  https://ihatetomatoes.net/greensock-scrolltrigger-cheat-sheet/
```

### Herramientas

```
GSAP Ease Visualizer:
  https://greensock.com/docs/v3/Eases

CSS Mask Generator:
  https://bennettfeely.com/clippy/

SVG Editor online:
  https://boxy-svg.com
```

## Resultado del tutorial

Al finalizar esta primera parte del proyecto, tendrás:

### ✅ Completado

```
1. Configuración de Astro + GSAP + Tailwind
2. Efecto hero con zoom out controlado por scroll
3. Animación de máscara del logo con reveal de contenido
4. Transición a blanco suave
5. Indicador de scroll animado
6. Fuentes personalizadas implementadas
7. Estructura base para secciones adicionales
```

### 🚧 Pendiente para parte 2

```
- Galería de videos con scroll horizontal
- Sección de personajes con parallax
- Footer con información adicional
- Optimizaciones de performance
- Responsive design completo
- Accesibilidad (a11y)
```

## Aprendizajes clave

### 1. GSAP es increíblemente poderoso

```
- Control preciso sobre cualquier propiedad CSS
- Performance nativa sin preocupaciones
- API consistente y predecible
- Plugins que extienden funcionalidad infinitamente
```

### 2. ScrollTrigger es el estándar para scroll animations

```
- Usado por empresas top tier (Apple, Nike, Google)
- Sintaxis intuitiva y flexible
- Debugging sencillo con markers
- Manejo automático de resize y refresh
```

### 3. CSS Masks son subestimadas

```
- Efectos imposibles con CSS tradicional
- Performance excelente (GPU accelerated)
- Compatibilidad moderna muy buena
- Combinadas con GSAP = magia
```

### 4. Astro simplifica el desarrollo

```
- Cero configuración de build
- Integración perfecta con librerías vanilla
- Performance out-of-the-box
- DX (Developer Experience) excelente
```

## Consejos finales

```
1. Estudia el sitio original con DevTools
   - Network panel para assets
   - Elements para estructura
   - Console para logs de GSAP

2. Experimenta con valores
   - Cambia scrub de 1 a 3 (más suave)
   - Prueba diferentes eases
   - Ajusta start/end de ScrollTrigger

3. Lee la documentación de GSAP
   - Es excepcionalmente buena
   - Incluye ejemplos interactivos
   - Foro muy activo

4. No copies assets sin permiso
   - Esto es educativo
   - Para producción, usa assets propios
   - Respeta derechos de autor

5. Optimiza para dispositivos móviles
   - Reduce calidad de videos
   - Considera touch events
   - Testa en dispositivos reales
```

## Código fuente

El código completo de este proyecto está disponible como repositorio público para fines educativos.

**Estructura del repositorio:**

```
gta6-clone/
├── README.md                    # Documentación
├── package.json
├── astro.config.mjs
├── tailwind.config.mjs
└── src/
    ├── layouts/
    ├── pages/
    ├── components/
    ├── assets/
    └── styles/
```

**Cómo usar el repositorio:**

```bash
# Clonar repositorio
git clone https://github.com/midudev/gta6-clone

# Instalar dependencias
npm install

# Iniciar desarrollo
npm run dev
```

---

**Fecha:** 10-2024  
**Referencia:** [Tutorial de clon GTA VI con GSAP - Parte 1](https://www.youtube.com)