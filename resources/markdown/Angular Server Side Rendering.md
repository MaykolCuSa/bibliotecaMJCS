# Server-Side Rendering (SSR) en Angular

Guía completa para implementar Server-Side Rendering en Angular, una técnica que mejora significativamente el rendimiento inicial y el SEO de aplicaciones web al renderizar el contenido en el servidor antes de enviarlo al navegador.

## ¿Qué es Server-Side Rendering?

Server-Side Rendering (SSR) es el proceso de renderizar las páginas web en el servidor (generalmente Node.js) antes de enviarlas al navegador del cliente. El servidor genera el HTML completo con los datos y estilos, y luego Angular "toma el control" (hydration) en el lado del cliente para convertir la página estática en una aplicación interactiva.

**Diferencia con Client-Side Rendering (CSR):**
- **CSR:** El navegador recibe un HTML mínimo y JavaScript construye la página dinámicamente
- **SSR:** El navegador recibe HTML completo ya renderizado, mejorando la primera carga

## ¿Por qué usar SSR?

### 1. Mejora del rendimiento

- **Faster First Contentful Paint (FCP):** Los usuarios ven contenido más rápido
- **Mejores Web Vitals:** Optimiza métricas como LCP (Largest Contentful Paint) y CLS (Cumulative Layout Shift)
- **Experiencia de usuario superior:** La página es visible inmediatamente, sin pantallas en blanco

### 2. Optimización SEO

- **Indexación completa:** Los motores de búsqueda reciben HTML completo con todo el contenido
- **Meta tags dinámicos:** Permite configurar títulos, descripciones y Open Graph tags por página
- **Mejor ranking:** Google y otros buscadores pueden analizar el contenido sin ejecutar JavaScript

### 3. Compatibilidad

- **Navegadores antiguos:** Funciona en navegadores con JavaScript deshabilitado o limitado
- **Web crawlers:** Bots de redes sociales pueden generar previews correctamente

## Requisitos previos

- Angular 17 o superior
- Node.js instalado
- Conocimientos básicos de Angular

## Implementación de SSR

### Opción 1: Proyecto nuevo con SSR

Crear un proyecto Angular con SSR habilitado desde el inicio:

```bash
ng new mi-proyecto-ssr --ssr
```

O responder "Sí" cuando el CLI pregunte:

```
? Do you want to enable Server-Side Rendering (SSR) and Static Site Generation (SSG/Prerendering)? Yes
```

### Opción 2: Agregar SSR a proyecto existente

Si ya tienes un proyecto Angular, agrega SSR con:

```bash
ng add @angular/ssr
```

Este comando:
- Instala las dependencias necesarias
- Genera los archivos de configuración del servidor
- Actualiza la configuración del proyecto

## Archivos generados por SSR

### 1. `main.server.ts`

Punto de entrada del servidor:

```typescript
import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { config } from './app/app.config.server';

const bootstrap = () => bootstrapApplication(AppComponent, config);

export default bootstrap;
```

### 2. `app.config.server.ts`

Configuración específica del servidor:

```typescript
import { mergeApplicationConfig, ApplicationConfig } from '@angular/core';
import { provideServerRendering } from '@angular/platform-server';
import { appConfig } from './app.config';

const serverConfig: ApplicationConfig = {
  providers: [
    provideServerRendering()
  ]
};

export const config = mergeApplicationConfig(appConfig, serverConfig);
```

### 3. `server.ts`

Servidor Express que maneja las peticiones:

```typescript
import 'zone.js/node';
import { APP_BASE_HREF } from '@angular/common';
import { CommonEngine } from '@angular/ssr';
import express from 'express';
import { fileURLToPath } from 'node:url';
import { dirname, join, resolve } from 'node:path';
import bootstrap from './src/main.server';

export function app(): express.Express {
  const server = express();
  const serverDistFolder = dirname(fileURLToPath(import.meta.url));
  const browserDistFolder = resolve(serverDistFolder, '../browser');
  const indexHtml = join(serverDistFolder, 'index.server.html');

  const commonEngine = new CommonEngine();

  server.set('view engine', 'html');
  server.set('views', browserDistFolder);

  // Servir archivos estáticos
  server.get('*.*', express.static(browserDistFolder, {
    maxAge: '1y'
  }));

  // Renderizar todas las rutas con Angular
  server.get('*', (req, res, next) => {
    const { protocol, originalUrl, baseUrl, headers } = req;

    commonEngine
      .render({
        bootstrap,
        documentFilePath: indexHtml,
        url: `${protocol}://${headers.host}${originalUrl}`,
        publicPath: browserDistFolder,
        providers: [{ provide: APP_BASE_HREF, useValue: baseUrl }],
      })
      .then((html) => res.send(html))
      .catch((err) => next(err));
  });

  return server;
}

function run(): void {
  const port = process.env['PORT'] || 4000;

  const server = app();
  server.listen(port, () => {
    console.log(`Node Express server listening on http://localhost:${port}`);
  });
}

run();
```

## Configuración de HttpClient para SSR

Un problema común en SSR es que `XMLHttpRequest` no está disponible en Node.js. Solución: usar la API `fetch` nativa.

En `app.config.ts`:

```typescript
import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(
      withFetch() // ✅ Habilita fetch para SSR
    )
  ]
};
```

## Manejo de APIs específicas del navegador

Código que depende de `window`, `document` o `localStorage` fallará en SSR. Soluciones:

### 1. Verificar si estás en el navegador

```typescript
import { isPlatformBrowser } from '@angular/common';
import { Component, Inject, PLATFORM_ID } from '@angular/core';

@Component({
  selector: 'app-ejemplo',
  template: `<div>{{ mensaje }}</div>`
})
export class EjemploComponent {
  mensaje = '';

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    if (isPlatformBrowser(this.platformId)) {
      // Solo se ejecuta en el navegador
      this.mensaje = localStorage.getItem('usuario') || 'Invitado';
    } else {
      // Se ejecuta en el servidor
      this.mensaje = 'Usuario (servidor)';
    }
  }
}
```

### 2. Usar afterNextRender para código del navegador

```typescript
import { Component, afterNextRender } from '@angular/core';

@Component({
  selector: 'app-ejemplo',
  template: `<div id="contenedor"></div>`
})
export class EjemploComponent {
  constructor() {
    afterNextRender(() => {
      // Este código solo se ejecuta en el navegador
      const elemento = document.getElementById('contenedor');
      elemento.textContent = 'Renderizado en el cliente';
    });
  }
}
```

## Ejecutar la aplicación con SSR

### Desarrollo

```bash
npm run dev:ssr
```

### Producción

1. Compilar la aplicación:

```bash
npm run build:ssr
```

2. Servir la aplicación:

```bash
npm run serve:ssr
```

La aplicación estará disponible en `http://localhost:4000`

## Verificar que SSR funciona

### 1. Inspeccionar código fuente

Click derecho → "Ver código fuente de la página" o `Ctrl+U` (Cmd+U en Mac)

**Con SSR habilitado:**
```html
<!DOCTYPE html>
<html>
<head>...</head>
<body>
  <app-root>
    <div>
      <h1>Mi Aplicación</h1>
      <p>Este contenido está pre-renderizado</p>
      <!-- Todo el HTML ya está aquí -->
    </div>
  </app-root>
  <script type="application/json" id="ng-state">
    {"data": "..."}
  </script>
</body>
</html>
```

**Sin SSR:**
```html
<!DOCTYPE html>
<html>
<head>...</head>
<body>
  <app-root></app-root>
  <!-- Contenido vacío, se renderiza con JavaScript -->
</body>
</html>
```

### 2. Verificar transfer state

El script `ng-state` contiene los datos que se transfieren del servidor al cliente, evitando peticiones HTTP duplicadas.

### 3. Herramientas de análisis

- **Lighthouse:** Verifica mejoras en Performance y SEO
- **PageSpeed Insights:** Analiza Web Vitals
- **Chrome DevTools:** Pestaña Network para ver timing

## Prerendering (SSG)

Angular SSR también soporta Static Site Generation (Prerendering):

En `angular.json`:

```json
{
  "projects": {
    "tu-proyecto": {
      "architect": {
        "build": {
          "configurations": {
            "production": {
              "prerender": true,
              "prerenderRoutes": [
                "/",
                "/about",
                "/contact"
              ]
            }
          }
        }
      }
    }
  }
}
```

## Mejores prácticas

1. **Usa TransferState:** Evita peticiones HTTP duplicadas
2. **Evita dependencias del navegador:** Usa `isPlatformBrowser` cuando sea necesario
3. **Optimiza el servidor:** Implementa caché para rutas estáticas
4. **Monitorea el rendimiento:** Usa herramientas de análisis regularmente
5. **Meta tags dinámicos:** Configura SEO por cada ruta

## Solución de problemas comunes

### Error: "window is not defined"

```typescript
// ❌ Incorrecto
const width = window.innerWidth;

// ✅ Correcto
import { isPlatformBrowser } from '@angular/common';
import { PLATFORM_ID, Inject } from '@angular/core';

constructor(@Inject(PLATFORM_ID) private platformId: Object) {
  if (isPlatformBrowser(this.platformId)) {
    const width = window.innerWidth;
  }
}
```

### Error: "XMLHttpRequest is not defined"

Solución: Agregar `withFetch()` en `provideHttpClient()` (ver sección de configuración)

### Hydration errors

Asegúrate de que el HTML generado en el servidor coincida exactamente con el del cliente. Evita:
- Generación de IDs aleatorios
- Contenido basado en timestamp que cambia
- Diferencias en estructura DOM

---

**Fecha:** 02-2024  
**Referencia:** [28 Días aprendiendo Angular 17 - Día 9](https://www.youtube.com)