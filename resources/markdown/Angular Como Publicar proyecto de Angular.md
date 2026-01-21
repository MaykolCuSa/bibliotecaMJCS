# Cómo publicar un proyecto de Angular en producción

Guía rápida para generar los archivos de producción de una aplicación Angular y subirlos a un servidor web.

## Preparación del entorno

Asegúrate de tener instalado:
- Node.js y npm
- Angular CLI (`npm install -g @angular/cli`)
- Tu proyecto Angular configurado correctamente

## Proceso de compilación

### 1. Abrir la terminal en el proyecto

Navega a la carpeta raíz de tu proyecto Angular:

```bash
cd ruta/a/tu/proyecto-angular
```

### 2. Ejecutar el comando de compilación

Para versiones recientes de Angular (12+):

```bash
ng build
```

Para versiones anteriores de Angular:

```bash
ng build --prod
```

Para especificar explícitamente el modo producción:

```bash
ng build --configuration production
```

**¿Qué hace este comando?**
- Optimiza el código (tree-shaking, minificación)
- Elimina código muerto
- Compila TypeScript a JavaScript
- Genera hashes para cache busting
- Empaqueta todos los recursos en archivos más pequeños

### 3. Localizar los archivos generados

Una vez finalizado el proceso de compilación:

1. Se crea una carpeta llamada **`dist`** en la raíz del proyecto
2. Dentro de `dist`, encontrarás una subcarpeta con el **nombre de tu proyecto**
3. El contenido de esa subcarpeta contiene todos los archivos necesarios para producción

Estructura típica de `dist`:

```
dist/
└── nombre-proyecto/
    ├── index.html
    ├── main.[hash].js
    ├── polyfills.[hash].js
    ├── runtime.[hash].js
    ├── styles.[hash].css
    └── assets/
```

### 4. Subir al servidor

Copia **todo el contenido** de la carpeta `dist/nombre-proyecto/` a tu servidor web:

**Servidores comunes:**

- **Apache/Nginx:** Copia el contenido al directorio público (ej. `/var/www/html/`)
- **Hosting compartido:** Usa FTP/SFTP para subir los archivos
- **Servicios cloud:** 
  - Netlify: Arrastra la carpeta o usa CLI
  - Vercel: `vercel --prod`
  - Firebase Hosting: `firebase deploy`
  - GitHub Pages: Push a rama `gh-pages`

## Configuración para enrutamiento

Si tu aplicación usa rutas de Angular, configura tu servidor para que todas las rutas redirijan a `index.html`.

**Ejemplo para Apache (.htaccess):**

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

**Ejemplo para Nginx:**

```nginx
location / {
  try_files $uri $uri/ /index.html;
}
```

## Verificación

Después de subir los archivos:

1. Abre tu navegador en la URL de tu sitio
2. Verifica que la aplicación cargue correctamente
3. Prueba la navegación entre rutas
4. Revisa la consola del navegador para errores
5. Verifica que los recursos (imágenes, estilos) carguen correctamente

## Comandos útiles adicionales

```bash
# Ver el tamaño de los bundles
ng build --stats-json
npx webpack-bundle-analyzer dist/nombre-proyecto/stats.json

# Build con configuración específica
ng build --configuration=staging

# Build y servir localmente para probar
ng build && npx http-server dist/nombre-proyecto
```

## Optimizaciones opcionales

- **Lazy loading:** Implementa carga perezosa de módulos
- **AOT compilation:** Se activa por defecto en producción
- **Service Workers:** Para Progressive Web Apps (PWA)
- **Presupuestos de tamaño:** Configura budgets en `angular.json`

---

**Fecha:** 03-2023  
**Referencia:** [Tutorial en YouTube](http://www.youtube.com/watch?v=rdMS8st9awA)