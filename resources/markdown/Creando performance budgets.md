# Performance budgets para aplicaciones web

Guía completa sobre qué son los performance budgets (presupuestos de rendimiento), por qué son cruciales para mantener aplicaciones web rápidas, cómo definirlos basándose en Core Web Vitals, y cómo implementarlos técnicamente con Lighthouse CI, webpack-bundle-analyzer y otras herramientas de automatización.

## Introducción

Un performance budget (presupuesto de rendimiento) es un conjunto de límites definidos para las métricas de rendimiento de una aplicación web. Su objetivo es asegurar que la experiencia del usuario no se degrade a medida que se añaden nuevas funcionalidades, features o contenido.

**¿Por qué son importantes?**

```
📊 Estadísticas que importan:

- 53% de usuarios abandonan un sitio que tarda >3 segundos en cargar
- 1 segundo de delay = 7% menos conversiones
- Cada 100ms de mejora = 1% más revenue (Amazon)
- Google considera velocidad como factor de ranking SEO
- Core Web Vitals ahora son señales de ranking oficiales

💰 Impacto en negocio:
- Walmart: 1 seg más rápido = 2% más conversiones
- Pinterest: Reducir tiempo 40% = 15% más sign-ups
- BBC: 1 seg más lento = 10% menos usuarios
```

**El problema sin performance budgets:**

```
❌ Sin límites definidos:
Semana 1: App carga en 2 segundos ✅
Semana 5: App carga en 3 segundos ⚠️
Semana 10: App carga en 5 segundos ❌
Semana 15: "¿Por qué es tan lenta?" 🤷

Feature creep gradual:
- Cada feature añade un poco de peso
- Nadie nota el deterioro día a día
- Cuando es obvio, ya es tarde
- Refactorizar es costoso

✅ Con performance budgets:
- Límites claros desde día 1
- Alertas automáticas cuando se excede
- Decisiones conscientes sobre tradeoffs
- Performance se mantiene en el tiempo
```

**Responsabilidad compartida:**

```
👥 No es solo responsabilidad de developers:

Diseñadores:
- Elegir imágenes optimizadas
- Limitar fuentes custom
- Diseñar para performance
- Considerar lazy loading en diseño

Product Managers:
- Priorizar features vs performance
- Entender tradeoffs
- Aprobar excepciones justificadas
- Comunicar limitaciones a stakeholders

Developers:
- Implementar optimizaciones
- Configurar herramientas de medición
- Code splitting y lazy loading
- Elegir librerías apropiadas

Marketing:
- Limitar scripts de tracking
- Optimizar anuncios
- Comprimir assets multimedia
- Balancear analytics vs velocidad
```

## Tipos de performance budgets

### 1. Milestone budgets (basados en tiempo)

Límites en tiempos de carga y eventos del navegador.

**Core Web Vitals (LAS MÁS IMPORTANTES):**

```
🎯 LCP (Largest Contentful Paint):
Cuándo se renderiza el elemento de contenido más grande

✅ Bueno: ≤ 2.5 segundos
⚠️ Necesita mejora: 2.5 - 4.0 segundos
❌ Pobre: > 4.0 segundos

Qué mide: Velocidad percibida de carga
Impacta: SEO, UX, conversiones

Ejemplo:
- Blog post: Imagen hero + título
- E-commerce: Imagen de producto
- Dashboard: Gráfico principal


🎯 FID (First Input Delay):
Tiempo desde primera interacción hasta respuesta del navegador

✅ Bueno: ≤ 100 milisegundos
⚠️ Necesita mejora: 100 - 300 ms
❌ Pobre: > 300 ms

Qué mide: Interactividad
Impacta: UX, frustración usuario

Ejemplo:
- Usuario hace click en menú
- FID = tiempo hasta que menú responde
- JavaScript bloquea main thread = FID alto


🎯 CLS (Cumulative Layout Shift):
Cuánto se mueve el contenido mientras carga

✅ Bueno: ≤ 0.1
⚠️ Necesita mejora: 0.1 - 0.25
❌ Pobre: > 0.25

Qué mide: Estabilidad visual
Impacta: UX, clicks accidentales

Ejemplo:
- Usuario va a hacer click en botón
- Imagen carga y empuja botón hacia abajo
- Usuario hace click en cosa equivocada
```

**Otras métricas importantes:**

```
⏱️ TTFB (Time to First Byte):
Tiempo hasta recibir primer byte del servidor

Target: < 600ms (bueno), < 200ms (excelente)

Depende de:
- Latencia de red
- Velocidad del servidor
- CDN
- Server-side rendering time


⏱️ FCP (First Contentful Paint):
Cuándo aparece el primer elemento de contenido

Target: < 1.8 segundos

Ejemplo:
- Texto
- Imagen
- Canvas
- SVG


⏱️ TTI (Time to Interactive):
Cuándo la página es completamente interactiva

Target: < 3.8 segundos

Criterios:
- FCP ha ocurrido
- Event handlers registrados
- Página responde a interacciones en <50ms


⏱️ TBT (Total Blocking Time):
Tiempo total que el main thread está bloqueado

Target: < 200ms

Causa común:
- JavaScript pesado
- Muchos scripts de terceros
- Código no optimizado


⏱️ SI (Speed Index):
Qué tan rápido se muestra el contenido visualmente

Target: < 3.4 segundos

Mide: Progresión visual de carga
```

### 2. Quantity budgets (basados en cantidad)

Límites en peso y cantidad de recursos.

**Límites recomendados:**

```
📦 JavaScript total:
Mobile: < 170 KB (gzipped)
Desktop: < 350 KB (gzipped)

Razón: JS es el recurso más costoso
- Debe descargarse
- Debe parsearse
- Debe compilarse
- Debe ejecutarse

170 KB gzipped ≈ 600 KB sin comprimir
≈ 1 segundo de parse en mobile mid-range


📦 CSS total:
Mobile: < 50 KB (gzipped)
Desktop: < 100 KB (gzipped)

Técnicas:
- Critical CSS inline
- Lazy load CSS no crítico
- Remove unused CSS (PurgeCSS)


📦 Imágenes:
Hero image: < 200 KB
Thumbnails: < 50 KB
Icons: Preferir SVG o icon fonts

Total de imágenes: < 1 MB para above-the-fold


📦 Fuentes (Fonts):
Por fuente: < 20-30 KB
Total: < 100 KB

Estrategia:
- Solo cargar weights necesarios
- Font subsetting (solo caracteres usados)
- font-display: swap


📦 Total de página:
Mobile 3G: < 1.5 MB
Mobile 4G: < 2.5 MB
Desktop: < 3.5 MB

Incluye:
- HTML
- CSS
- JavaScript
- Imágenes
- Fuentes
- Otros recursos
```

**Número de requests:**

```
📊 Cantidad de archivos:

Total de requests: < 50
JavaScript files: < 10
CSS files: < 5
Images: < 20
Third-party scripts: < 10

Razones:
- Cada request tiene overhead
- HTTP/2 mejora pero no elimina el problema
- Más requests = más puntos de fallo
```

### 3. Rule-based budgets (basados en scores)

Límites en puntajes de herramientas de auditoría.

**Lighthouse scores:**

```
🔍 Performance Score:
Target: ≥ 90/100

Breakdown:
- FCP: 10% del score
- SI: 10%
- LCP: 25%
- TTI: 10%
- TBT: 30%
- CLS: 15%


🔍 Accessibility Score:
Target: ≥ 90/100

Incluye:
- Contraste de colores
- Labels en formularios
- Alt text en imágenes
- Navegación por teclado
- ARIA attributes


🔍 Best Practices Score:
Target: ≥ 90/100

Incluye:
- HTTPS
- Console errors
- Deprecated APIs
- Security issues


🔍 SEO Score:
Target: ≥ 90/100

Incluye:
- Meta tags
- Links válidos
- Mobile-friendly
- robots.txt
```

**WebPageTest grades:**

```
🎯 Targets recomendados:

First Byte: A (< 200ms)
Keep-alive: A
Compress Transfer: A (gzip/brotli)
Compress Images: A (optimized)
Cache Static: A (long cache headers)
Use CDN: A
```

## Definir performance budgets para tu proyecto

### Paso 1: Establecer baseline

**Medir estado actual:**

```bash
# Lighthouse desde CLI
npm install -g lighthouse

# Analizar página actual
lighthouse https://midominio.com --output html --output-path ./report.html

# Ver Core Web Vitals
lighthouse https://midominio.com --only-categories=performance

# Analizar en móvil
lighthouse https://midominio.com --preset=perf --emulated-form-factor=mobile

# Throttling 3G
lighthouse https://midominio.com --throttling.rttMs=150 --throttling.throughputKbps=1600
```

**Herramientas alternativas:**

```
1. Chrome DevTools:
   F12 → Lighthouse tab → Generate report

2. PageSpeed Insights:
   https://pagespeed.web.dev/
   - Datos reales de usuarios (CrUX)
   - Sugerencias específicas

3. WebPageTest:
   https://www.webpagetest.org/
   - Múltiples ubicaciones
   - Múltiples dispositivos
   - Filmstrip comparison

4. Bundle analyzers:
   webpack-bundle-analyzer
   - Visualiza tamaño de bundles
   - Identifica dependencias pesadas
```

### Paso 2: Definir targets realistas

**Formula general:**

```
1. Medir competencia (3-5 competidores directos)
2. Obtener promedio de la industria
3. Aim for 20% mejor que promedio
4. O cumplir con "Good" en Core Web Vitals

Ejemplo E-commerce:

Competencia:
- Competitor A: LCP 3.2s
- Competitor B: LCP 2.8s
- Competitor C: LCP 3.5s
Promedio: 3.17s

Tu target: 2.5s (20% mejor) ✅
```

**Budget por tipo de sitio:**

```
📱 Landing Page / Marketing:
LCP: < 2.0s
FID: < 50ms
CLS: < 0.05
JS: < 100 KB
Total: < 1 MB

Razón: Primera impresión crítica


📱 E-commerce:
LCP: < 2.5s
FID: < 100ms
CLS: < 0.1
JS: < 200 KB
Total: < 2 MB

Razón: Balance entre features y velocidad


📱 Blog / Contenido:
LCP: < 2.5s
FID: < 100ms
CLS: < 0.1
JS: < 150 KB
Total: < 1.5 MB

Razón: Contenido es lo importante


📱 SaaS / Dashboard:
LCP: < 3.0s
FID: < 100ms
CLS: < 0.1
JS: < 350 KB
Total: < 3 MB

Razón: Más features, pero usuarios ya comprometidos


📱 Progressive Web App:
LCP: < 2.0s (cached)
FID: < 50ms
CLS: < 0.05
JS: < 200 KB initial, más con cache
Total: Initial < 1 MB, cached < 5 MB

Razón: Experiencia app-like
```

### Paso 3: Calcular budgets con herramientas

**Performance Budget Calculator:**

```
URL: https://www.performancebudget.io/

Inputs:
1. Device type: Mobile/Desktop
2. Network: 3G/4G/5G/Fiber
3. Target load time: 2-5 segundos

Output:
- Total page weight permitido
- Breakdown por tipo de recurso
- Recomendaciones específicas

Ejemplo para Mobile 3G, target 3 segundos:
Total: ~1.5 MB
- HTML: 100 KB
- CSS: 50 KB
- JS: 170 KB
- Images: 800 KB
- Fonts: 100 KB
- Other: 280 KB
```

## Implementación técnica

### 1. Configurar Lighthouse CI

**Instalación:**

```bash
# Instalar Lighthouse CI globalmente
npm install -g @lhci/cli

# O en proyecto
npm install --save-dev @lhci/cli
```

**Archivo de configuración (lighthouserc.json):**

```json
{
  "ci": {
    "collect": {
      "startServerCommand": "npm run serve:prod",
      "url": [
        "http://localhost:8080/",
        "http://localhost:8080/about",
        "http://localhost:8080/products"
      ],
      "numberOfRuns": 3
    },
    "assert": {
      "preset": "lighthouse:recommended",
      "assertions": {
        "categories:performance": ["error", {"minScore": 0.9}],
        "categories:accessibility": ["warn", {"minScore": 0.9}],
        "categories:best-practices": ["warn", {"minScore": 0.9}],
        "categories:seo": ["warn", {"minScore": 0.9}],
        
        "first-contentful-paint": ["error", {"maxNumericValue": 2000}],
        "largest-contentful-paint": ["error", {"maxNumericValue": 2500}],
        "first-meaningful-paint": ["warn", {"maxNumericValue": 2000}],
        "speed-index": ["warn", {"maxNumericValue": 3400}],
        "interactive": ["error", {"maxNumericValue": 3800}],
        "total-blocking-time": ["error", {"maxNumericValue": 200}],
        "cumulative-layout-shift": ["error", {"maxNumericValue": 0.1}],
        
        "resource-summary:script:size": ["error", {"maxNumericValue": 170000}],
        "resource-summary:stylesheet:size": ["warn", {"maxNumericValue": 50000}],
        "resource-summary:image:size": ["warn", {"maxNumericValue": 1000000}],
        "resource-summary:font:size": ["warn", {"maxNumericValue": 100000}],
        "resource-summary:total:size": ["error", {"maxNumericValue": 2500000}]
      }
    },
    "upload": {
      "target": "temporary-public-storage"
    }
  }
}
```

**Ejecutar Lighthouse CI:**

```bash
# Build de producción
npm run build

# Ejecutar auditoría
lhci autorun

# Solo collect (no assert)
lhci collect

# Solo assert
lhci assert

# Con output específico
lhci autorun --output json --output html
```

**Integrar en CI/CD (GitHub Actions):**

```yaml
# .github/workflows/lighthouse-ci.yml
name: Lighthouse CI

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  lighthouse:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          
      - name: Install dependencies
        run: npm ci
        
      - name: Build production
        run: npm run build
        
      - name: Run Lighthouse CI
        run: |
          npm install -g @lhci/cli
          lhci autorun
        env:
          LHCI_GITHUB_APP_TOKEN: ${{ secrets.LHCI_GITHUB_APP_TOKEN }}
```

### 2. webpack-bundle-analyzer

**Instalación:**

```bash
npm install --save-dev webpack-bundle-analyzer
```

**Configuración webpack.config.js:**

```javascript
const BundleAnalyzerPlugin = require('webpack-bundle-analyzer').BundleAnalyzerPlugin;

module.exports = {
  // ... resto de config
  plugins: [
    new BundleAnalyzerPlugin({
      analyzerMode: 'static',
      openAnalyzer: false,
      reportFilename: 'bundle-report.html',
      generateStatsFile: true,
      statsFilename: 'bundle-stats.json'
    })
  ]
};
```

**Para Next.js (@next/bundle-analyzer):**

```bash
npm install --save-dev @next/bundle-analyzer
```

**next.config.js:**

```javascript
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
});

module.exports = withBundleAnalyzer({
  // Tu configuración de Next.js
  reactStrictMode: true,
  
  // Performance budgets en Next.js
  webpack: (config, { isServer }) => {
    if (!isServer) {
      // Límites de tamaño de chunks
      config.performance = {
        maxAssetSize: 170000, // 170 KB
        maxEntrypointSize: 350000, // 350 KB
        hints: 'error'
      };
    }
    return config;
  }
});
```

**Ejecutar análisis:**

```bash
# Build con análisis
ANALYZE=true npm run build

# O en package.json
{
  "scripts": {
    "analyze": "ANALYZE=true next build"
  }
}
```

### 3. Size Limit

Herramienta específica para establecer límites de tamaño.

**Instalación:**

```bash
npm install --save-dev size-limit @size-limit/file
```

**Configuración (.size-limit.json):**

```json
[
  {
    "name": "Main bundle",
    "path": "dist/main.*.js",
    "limit": "170 KB"
  },
  {
    "name": "Vendor bundle",
    "path": "dist/vendor.*.js",
    "limit": "200 KB"
  },
  {
    "name": "CSS",
    "path": "dist/styles.*.css",
    "limit": "50 KB"
  },
  {
    "name": "All JS",
    "path": "dist/*.js",
    "limit": "350 KB"
  }
]
```

**En package.json:**

```json
{
  "scripts": {
    "size": "npm run build && size-limit",
    "size:why": "size-limit --why"
  },
  "size-limit": [
    {
      "path": "dist/bundle.js",
      "limit": "170 KB"
    }
  ]
}
```

**Ejecutar:**

```bash
# Verificar tamaños
npm run size

# Ver por qué es tan grande
npm run size:why
```

**Integrar en CI:**

```yaml
# .github/workflows/size-limit.yml
name: Size Limit

on:
  pull_request:
    branches: [main]

jobs:
  size:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v3
      - uses: andresz1/size-limit-action@v1
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
```

### 4. Budget.json en webpack

**webpack.config.js:**

```javascript
module.exports = {
  // ... configuración
  
  performance: {
    maxAssetSize: 170000, // 170 KB
    maxEntrypointSize: 350000, // 350 KB
    hints: 'error', // 'warning' o 'error'
    
    // Filtrar qué assets verificar
    assetFilter: function(assetFilename) {
      return assetFilename.endsWith('.js') || assetFilename.endsWith('.css');
    }
  }
};
```

**Angular (angular.json):**

```json
{
  "projects": {
    "my-app": {
      "architect": {
        "build": {
          "configurations": {
            "production": {
              "budgets": [
                {
                  "type": "initial",
                  "maximumWarning": "500kb",
                  "maximumError": "1mb"
                },
                {
                  "type": "anyComponentStyle",
                  "maximumWarning": "2kb",
                  "maximumError": "4kb"
                },
                {
                  "type": "bundle",
                  "name": "main",
                  "baseline": "300kb",
                  "maximumWarning": "350kb",
                  "maximumError": "400kb"
                },
                {
                  "type": "bundle",
                  "name": "vendor",
                  "baseline": "500kb",
                  "maximumWarning": "600kb",
                  "maximumError": "700kb"
                }
              ]
            }
          }
        }
      }
    }
  }
}
```

### 5. Monitoreo continuo con RUM (Real User Monitoring)

**Google Analytics 4 - Web Vitals:**

```javascript
// Instalar web-vitals
npm install web-vitals

// main.js o app.js
import {getCLS, getFID, getFCP, getLCP, getTTFB} from 'web-vitals';

function sendToGoogleAnalytics({name, delta, value, id}) {
  // Enviar a GA4
  gtag('event', name, {
    event_category: 'Web Vitals',
    value: Math.round(name === 'CLS' ? delta * 1000 : delta),
    event_label: id,
    non_interaction: true,
  });
}

// Medir todas las métricas
getCLS(sendToGoogleAnalytics);
getFID(sendToGoogleAnalytics);
getFCP(sendToGoogleAnalytics);
getLCP(sendToGoogleAnalytics);
getTTFB(sendToGoogleAnalytics);
```

**Sentry Performance Monitoring:**

```javascript
import * as Sentry from "@sentry/react";
import { BrowserTracing } from "@sentry/tracing";

Sentry.init({
  dsn: "YOUR_SENTRY_DSN",
  integrations: [new BrowserTracing()],
  
  // Sampling de transacciones
  tracesSampleRate: 0.1,
  
  // Capturar métricas de performance
  beforeSend(event, hint) {
    // Agregar Web Vitals al evento
    return event;
  }
});

// Crear transacciones custom
const transaction = Sentry.startTransaction({
  name: "Page Load",
  op: "navigation"
});

// Medir operaciones específicas
const span = transaction.startChild({
  op: "task",
  description: "Heavy Computation"
});

// ... código pesado ...

span.finish();
transaction.finish();
```

## Estrategias de optimización

### 1. Code splitting

**React con React.lazy:**

```javascript
import React, { Suspense, lazy } from 'react';

// Sin code splitting (todo en bundle principal)
// import HeavyComponent from './HeavyComponent';

// Con code splitting (chunk separado)
const HeavyComponent = lazy(() => import('./HeavyComponent'));

function App() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <HeavyComponent />
    </Suspense>
  );
}
```

**Next.js con dynamic import:**

```javascript
import dynamic from 'next/dynamic';

// Sin SSR (solo cliente)
const DynamicComponentWithNoSSR = dynamic(
  () => import('../components/HeavyComponent'),
  { ssr: false }
);

// Con loading state
const DynamicComponent = dynamic(
  () => import('../components/HeavyComponent'),
  { 
    loading: () => <p>Loading...</p>,
    ssr: false
  }
);

export default function Page() {
  return (
    <div>
      <DynamicComponent />
    </div>
  );
}
```

### 2. Tree shaking y eliminación de código muerto

**Importaciones específicas:**

```javascript
// ❌ Mal - importa toda la librería
import _ from 'lodash'; // ~70 KB
const result = _.debounce(func, 300);

// ✅ Bien - solo importa lo necesario
import debounce from 'lodash/debounce'; // ~2 KB
const result = debounce(func, 300);

// ❌ Mal
import moment from 'moment'; // ~200 KB

// ✅ Bien - usar alternativa más ligera
import dayjs from 'dayjs'; // ~7 KB
```

**Verificar side effects (package.json):**

```json
{
  "name": "my-library",
  "sideEffects": false
}

// O especificar archivos con side effects
{
  "sideEffects": [
    "*.css",
    "*.scss",
    "./src/polyfills.js"
  ]
}
```

### 3. Lazy loading de imágenes

**Nativo (loading="lazy"):**

```html
<!-- Lazy load nativo -->
<img 
  src="image.jpg" 
  loading="lazy" 
  alt="Description"
  width="400"
  height="300"
/>

<!-- Above the fold: eager -->
<img 
  src="hero.jpg" 
  loading="eager" 
  alt="Hero"
/>
```

**Con Intersection Observer:**

```javascript
// Lazy load con placeholder
const images = document.querySelectorAll('img[data-src]');

const imageObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const img = entry.target;
      img.src = img.dataset.src;
      img.classList.remove('lazy');
      observer.unobserve(img);
    }
  });
});

images.forEach(img => imageObserver.observe(img));
```

**Next.js Image component:**

```javascript
import Image from 'next/image';

export default function Page() {
  return (
    <>
      {/* Lazy load automático con optimización */}
      <Image
        src="/images/photo.jpg"
        alt="Photo"
        width={800}
        height={600}
        loading="lazy"
        placeholder="blur"
        blurDataURL="data:image/jpeg;base64,..."
      />
      
      {/* Priority para hero images */}
      <Image
        src="/images/hero.jpg"
        alt="Hero"
        width={1200}
        height={600}
        priority
      />
    </>
  );
}
```

### 4. Minificación y compresión

**Terser para JavaScript (webpack):**

```javascript
const TerserPlugin = require('terser-webpack-plugin');

module.exports = {
  optimization: {
    minimize: true,
    minimizer: [
      new TerserPlugin({
        terserOptions: {
          compress: {
            drop_console: true, // Remover console.log
            drop_debugger: true,
            pure_funcs: ['console.log', 'console.info']
          },
          output: {
            comments: false
          }
        },
        extractComments: false
      })
    ]
  }
};
```

**Compresión del servidor (Express):**

```javascript
const compression = require('compression');
const express = require('express');

const app = express();

// Habilitar gzip compression
app.use(compression({
  level: 6,
  threshold: 1024, // Solo comprimir archivos >1KB
  filter: (req, res) => {
    if (req.headers['x-no-compression']) {
      return false;
    }
    return compression.filter(req, res);
  }
}));
```

### 5. Prefetch y preload estratégico

```html
<!-- Preload: Recursos críticos que se necesitan pronto -->
<link rel="preload" href="/fonts/font.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/critical.css" as="style">
<link rel="preload" href="/hero.jpg" as="image">

<!-- Prefetch: Recursos que se necesitarán en navegación futura -->
<link rel="prefetch" href="/page2-bundle.js">
<link rel="prefetch" href="/next-page.html">

<!-- DNS Prefetch: Resolver DNS de dominios de terceros -->
<link rel="dns-prefetch" href="//fonts.googleapis.com">
<link rel="dns-prefetch" href="//www.google-analytics.com">

<!-- Preconnect: Establecer conexión temprana -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
```

## Casos prácticos

### Caso 1: Librería pesada (moment.js)

**Problema:**

```javascript
// moment.js = 230 KB (minified)
import moment from 'moment';

const date = moment().format('YYYY-MM-DD');
```

**Solución 1: day.js (alternativa ligera)**

```javascript
// day.js = 7 KB (minified)
import dayjs from 'dayjs';

const date = dayjs().format('YYYY-MM-DD');
// API casi idéntica a moment
```

**Solución 2: date-fns (tree-shakeable)**

```javascript
// Solo importas lo que necesitas
import { format } from 'date-fns';

const date = format(new Date(), 'yyyy-MM-dd');
// Bundle: solo ~5-10 KB
```

**Solución 3: Intl nativo**

```javascript
// Sin dependencias externas
const date = new Intl.DateTimeFormat('en-CA').format(new Date());
// 0 KB adicionales
```

### Caso 2: Demasiadas librerías de UI

**Problema:**

```javascript
// Importando toda la librería
import { Button, Modal, Dropdown, Tooltip } from 'antd';
// Bundle: +500 KB
```

**Solución: Importación selectiva**

```javascript
// Solo componentes necesarios
import Button from 'antd/es/button';
import Modal from 'antd/es/modal';
// Bundle: ~50 KB

// O configurar babel-plugin-import
// .babelrc
{
  "plugins": [
    ["import", {
      "libraryName": "antd",
      "style": true
    }]
  ]
}
```

### Caso 3: Imágenes sin optimizar

**Problema:**

```html
<!-- Imagen original: 2.5 MB -->
<img src="/images/hero.jpg" alt="Hero">
```

**Solución:**

```bash
# 1. Convertir a formatos modernos
# Instalar sharp
npm install sharp

# Script de optimización
const sharp = require('sharp');

sharp('hero.jpg')
  .resize(1920, 1080, { fit: 'cover' })
  .webp({ quality: 80 })
  .toFile('hero.webp');

sharp('hero.jpg')
  .resize(1920, 1080, { fit: 'cover' })
  .jpeg({ quality: 80, progressive: true })
  .toFile('hero-optimized.jpg');
```

```html
<!-- 2. Usar <picture> con fallback -->
<picture>
  <source srcset="/images/hero.webp" type="image/webp">
  <source srcset="/images/hero-optimized.jpg" type="image/jpeg">
  <img src="/images/hero-optimized.jpg" alt="Hero" loading="lazy">
</picture>
<!-- Resultado: ~200 KB -->
```

## Proceso de decisión para excepciones

**Cuando romper el budget:**

```
Framework de decisión:

1. ¿Qué valor de negocio aporta?
   - Conversiones estimadas
   - Revenue potencial
   - Engagement esperado

2. ¿Cuál es el costo real?
   - Milisegundos de delay
   - Impacto en Core Web Vitals
   - Usuarios afectados (% con conexión lenta)

3. ¿Hay alternativa más ligera?
   - Librería alternativa
   - Implementación custom
   - Lazy load

4. ¿Es temporal o permanente?
   - Feature experimental: OK temporalmente
   - Core feature: Buscar optimización

5. Calcular ROI:
   ROI = (Valor de negocio - Costo de performance) / Costo de implementación
   
   Si ROI > 2: Considerar excepción
   Si ROI < 1: Rechazar o buscar alternativa

Ejemplo real:
Feature: Video hero que aumenta conversiones 15%
Costo: +500 KB, LCP +800ms
Alternativa: Lazy load del video, poster image
Decisión: Implementar con lazy load = Win-win
```

## Checklist de performance budget

```
DEFINICIÓN:
☑ Medido baseline actual
☑ Analizado competencia
☑ Definido targets por métrica
☑ Calculado budgets con herramientas
☑ Documentado en README o wiki
☑ Comunicado a todo el equipo

IMPLEMENTACIÓN:
☑ Lighthouse CI configurado
☑ Bundle analyzer instalado
☑ Performance budgets en build config
☑ Size-limit configurado (opcional)
☑ Pre-commit hooks (opcional)
☑ CI/CD integrado

MONITOREO:
☑ RUM implementado (Google Analytics/Sentry)
☑ Dashboard de métricas
☑ Alertas configuradas
☑ Review semanal/mensual
☑ Tracking de tendencias

CULTURA:
☑ Performance en definition of done
☑ Design review incluye performance
☑ Code review verifica bundle size
☑ Product decisions consideran tradeoffs
☑ Retrospectivas incluyen performance
☑ Documentación actualizada

OPTIMIZACIÓN CONTINUA:
☑ Auditorías trimestrales
☑ Actualizar targets según mejoras
☑ Revisar librerías alternativas
☑ A/B testing de optimizaciones
☑ Compartir learnings con equipo
```

## Recursos y herramientas

```
📚 Documentación:
- Web.dev Performance: https://web.dev/performance/
- Core Web Vitals: https://web.dev/vitals/
- MDN Web Performance: https://developer.mozilla.org/en-US/docs/Web/Performance

🛠️ Herramientas de medición:
- Lighthouse: https://github.com/GoogleChrome/lighthouse
- WebPageTest: https://www.webpagetest.org/
- PageSpeed Insights: https://pagespeed.web.dev/
- Chrome DevTools Performance tab

🛠️ Budget tools:
- Performance Budget Calculator: https://www.performancebudget.io/
- Lighthouse CI: https://github.com/GoogleChrome/lighthouse-ci
- Size Limit: https://github.com/ai/size-limit
- Bundle Phobia: https://bundlephobia.com/

📊 Monitoring:
- Google Analytics 4 + web-vitals
- Sentry Performance
- New Relic Browser
- Datadog RUM

🎓 Cursos y guías:
- Web.dev Performance Course
- Google's Performance Best Practices
- Frontend Masters Performance courses
- Smashing Magazine Performance articles
```

## Conclusión

Los performance budgets son una herramienta esencial para mantener aplicaciones web rápidas a lo largo del tiempo:

**✅ Beneficios clave:**

1. **Visibilidad:**
   - Toda la organización entiende el impacto de decisiones
   - Métricas objetivas vs opiniones subjetivas
   - Tendencias claras en dashboards

2. **Prevención:**
   - Detectar problemas antes de producción
   - Automatización con CI/CD
   - Código lento no llega a usuarios

3. **Cultura:**
   - Performance es prioridad compartida
   - Decisiones conscientes sobre tradeoffs
   - Balance entre features y velocidad

**✅ Tipos de budgets:**

- **Milestone:** LCP < 2.5s, FID < 100ms, CLS < 0.1 (Core Web Vitals)
- **Quantity:** JS < 170 KB, CSS < 50 KB, Total < 2.5 MB
- **Rules:** Lighthouse score ≥ 90/100

**✅ Implementación:**

- Lighthouse CI para automatización
- webpack-bundle-analyzer para visualizar
- Size-limit para enforcement estricto
- RUM para monitoreo continuo

**✅ No es inamovible:**

Los budgets son guías, no límites absolutos. Pueden romperse cuando:
- El valor de negocio justifica el costo
- Es temporal durante experimentación
- Existe plan de optimización posterior

La clave es tomar decisiones **conscientes** y **medibles**, no reactivas.

**Última reflexión:**

```
"Performance is a feature, not a nice-to-have"

Cada 100ms de mejora:
- 1% más conversiones (Amazon)
- Mejor ranking en Google
- Usuarios más felices
- Menos abandono

Start today:
1. Medir baseline
2. Definir targets
3. Implementar automation
4. Monitor y iterate
```

---

**Fecha:** 09-2021  
**Referencia:** [Performance budgets para aplicaciones web](https://www.youtube.com)