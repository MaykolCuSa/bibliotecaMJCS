# Compilar y desplegar Angular en servidor compartido

Guía completa para preparar, compilar y desplegar aplicaciones Angular en servidores compartidos (shared hosting) con cPanel, Plesk o similar. Incluye configuración de .htaccess, optimización de build, resolución de problemas comunes y mejores prácticas para producción.

## Introducción

Desplegar una aplicación Angular en un servidor compartido (shared hosting) es diferente a desplegarla en servicios especializados como Netlify o Vercel. Los servidores compartidos generalmente solo sirven archivos estáticos, lo que requiere configuración especial para que el enrutamiento de Angular funcione correctamente.

**Ventajas del servidor compartido:**

```
✅ Económico ($3-$10 USD/mes)
✅ cPanel/Plesk fácil de usar
✅ Email hosting incluido
✅ Dominio a menudo incluido
✅ Backups automáticos
✅ SSL gratuito (Let's Encrypt)
```

**Desventajas:**

```
❌ No tiene Node.js (solo archivos estáticos)
❌ No hay CI/CD integrado
❌ Deployment manual (FTP/File Manager)
❌ Recursos limitados compartidos
❌ No ideal para apps server-side (SSR)
```

**Casos de uso ideales:**

```
✅ Landing pages y sitios corporativos
✅ Portfolios personales
✅ Apps SPA (Single Page Application)
✅ Blogs y contenido estático
✅ Proyectos pequeños/medianos
```

## Requisitos previos

**En tu máquina local:**

```
Node.js: 14.x o superior
npm: 6.x o superior
Angular CLI: Instalado globalmente
Proyecto Angular: Funcional en desarrollo

Verificar versiones:
node --version
npm --version
ng version
```

**En el servidor compartido:**

```
Acceso: cPanel, Plesk, o FTP
Dominio: Configurado apuntando al servidor
SSL: Recomendado (Let's Encrypt gratuito)
Permisos: Acceso a public_html o carpeta web
```

## Paso 1: Preparar el proyecto para producción

### 1.1 Revisar configuración de rutas

**app-routing.module.ts:**

```typescript
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { AboutComponent } from './pages/about/about.component';
import { ContactComponent } from './pages/contact/contact.component';

const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'about', component: AboutComponent },
  { path: 'contact', component: ContactComponent },
  { path: '**', redirectTo: '' } // Wildcard para 404
];

@NgModule({
  imports: [RouterModule.forRoot(routes, {
    useHash: false, // IMPORTANTE: false para URLs limpias
    scrollPositionRestoration: 'enabled'
  })],
  exports: [RouterModule]
})
export class AppRoutingModule { }
```

**⚠️ Nota sobre useHash:**

```typescript
// Opción 1: URLs limpias (RECOMENDADO)
useHash: false
URLs: midominio.com/about
Requiere: Configuración .htaccess

// Opción 2: URLs con hash (FALLBACK)
useHash: true
URLs: midominio.com/#/about
No requiere: .htaccess (funciona sin configuración)
```

### 1.2 Configurar base href

**angular.json:**

```json
{
  "projects": {
    "mi-app": {
      "architect": {
        "build": {
          "options": {
            "outputPath": "dist/mi-app",
            "index": "src/index.html",
            "main": "src/main.ts",
            "baseHref": "/",
            "deployUrl": "/"
          }
        }
      }
    }
  }
}
```

**Casos especiales:**

```bash
# Dominio principal: midominio.com
"baseHref": "/"

# Subdominio: app.midominio.com
"baseHref": "/"

# Subcarpeta: midominio.com/app/
"baseHref": "/app/"

# O especificar en el comando build:
ng build --base-href /app/
```

### 1.3 Optimizar assets y recursos

**angular.json (configuración de assets):**

```json
{
  "projects": {
    "mi-app": {
      "architect": {
        "build": {
          "options": {
            "assets": [
              "src/favicon.ico",
              "src/assets",
              "src/robots.txt",
              "src/sitemap.xml",
              {
                "glob": "**/*",
                "input": "src/assets",
                "output": "/assets/"
              }
            ],
            "styles": [
              "src/styles.css"
            ],
            "scripts": []
          }
        }
      }
    }
  }
}
```

**Optimizar imágenes antes de build:**

```bash
# Usar herramientas de optimización
npm install --save-dev imagemin-cli

# Optimizar imágenes
imagemin src/assets/images/* --out-dir=src/assets/images

# O manualmente con herramientas online:
# - TinyPNG (PNG/JPG)
# - Squoosh (WebP)
# - SVGOMG (SVG)
```

## Paso 2: Compilar la aplicación

### 2.1 Build de producción

**Comando moderno (Angular 12+):**

```bash
ng build --configuration production

# O abreviado:
ng build --prod
```

**Comando legacy (Angular <12):**

```bash
ng build --prod
```

**Opciones adicionales útiles:**

```bash
# Build con base href personalizado
ng build --configuration production --base-href /app/

# Build con source maps (para debugging)
ng build --configuration production --source-map

# Build con stats para análisis
ng build --configuration production --stats-json

# Build sin source maps (más pequeño)
ng build --configuration production --source-map=false
```

**Configuraciones avanzadas (angular.json):**

```json
{
  "projects": {
    "mi-app": {
      "architect": {
        "build": {
          "configurations": {
            "production": {
              "optimization": true,
              "outputHashing": "all",
              "sourceMap": false,
              "namedChunks": false,
              "extractLicenses": true,
              "vendorChunk": false,
              "buildOptimizer": true,
              "budgets": [
                {
                  "type": "initial",
                  "maximumWarning": "2mb",
                  "maximumError": "5mb"
                },
                {
                  "type": "anyComponentStyle",
                  "maximumWarning": "6kb",
                  "maximumError": "10kb"
                }
              ],
              "fileReplacements": [
                {
                  "replace": "src/environments/environment.ts",
                  "with": "src/environments/environment.prod.ts"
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

### 2.2 Verificar el output

**Estructura de dist/:**

```
dist/
└── mi-app/
    ├── index.html              # Archivo principal
    ├── favicon.ico             # Favicon
    ├── main.[hash].js          # Código principal
    ├── polyfills.[hash].js     # Polyfills de navegador
    ├── runtime.[hash].js       # Runtime de Angular
    ├── styles.[hash].css       # Estilos compilados
    ├── assets/                 # Assets estáticos
    │   ├── images/
    │   ├── fonts/
    │   └── data/
    └── 3rdpartylicenses.txt    # Licencias
```

**Verificar tamaño de archivos:**

```bash
# Ver tamaño de archivos compilados
ls -lh dist/mi-app/

# Analizar bundle sizes
npm install -g webpack-bundle-analyzer
ng build --stats-json
webpack-bundle-analyzer dist/mi-app/stats.json
```

**Output esperado:**

```
Initial Chunk Files               | Names         |  Size
main.[hash].js                    | main          | 200-500 KB
polyfills.[hash].js               | polyfills     | 35-50 KB
runtime.[hash].js                 | runtime       | 1-2 KB
styles.[hash].css                 | styles        | 10-100 KB

Total bundle size: 250-650 KB (gzipped: 80-200 KB)
```

### 2.3 Probar el build localmente

```bash
# Instalar servidor HTTP simple
npm install -g http-server

# Servir carpeta dist
cd dist/mi-app
http-server -p 8080

# Abrir navegador
# http://localhost:8080

# Verificar:
# ✅ App carga correctamente
# ✅ Rutas funcionan
# ✅ Assets se cargan
# ✅ No hay errores en consola
```

## Paso 3: Preparar archivos para servidor

### 3.1 Crear archivo .htaccess

Este archivo es CRÍTICO para que Angular funcione en Apache (la mayoría de shared hosting usa Apache).

**.htaccess (versión completa):**

```apache
# Habilitar mod_rewrite
<IfModule mod_rewrite.c>
  RewriteEngine On
  
  # Redireccionar todo el tráfico a HTTPS
  RewriteCond %{HTTPS} off
  RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
  
  # Si el archivo o directorio existe, servir directamente
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  
  # De lo contrario, redirigir a index.html
  RewriteRule ^(.*)$ /index.html [L]
</IfModule>

# Habilitar compresión GZIP
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html
  AddOutputFilterByType DEFLATE text/css
  AddOutputFilterByType DEFLATE text/javascript
  AddOutputFilterByType DEFLATE application/javascript
  AddOutputFilterByType DEFLATE application/x-javascript
  AddOutputFilterByType DEFLATE application/json
  AddOutputFilterByType DEFLATE application/xml
  AddOutputFilterByType DEFLATE image/svg+xml
</IfModule>

# Cachear archivos estáticos
<IfModule mod_expires.c>
  ExpiresActive On
  
  # Imágenes
  ExpiresByType image/jpg "access plus 1 year"
  ExpiresByType image/jpeg "access plus 1 year"
  ExpiresByType image/gif "access plus 1 year"
  ExpiresByType image/png "access plus 1 year"
  ExpiresByType image/svg+xml "access plus 1 year"
  ExpiresByType image/webp "access plus 1 year"
  
  # CSS y JavaScript
  ExpiresByType text/css "access plus 1 month"
  ExpiresByType application/javascript "access plus 1 month"
  ExpiresByType text/javascript "access plus 1 month"
  
  # Fuentes
  ExpiresByType font/woff "access plus 1 year"
  ExpiresByType font/woff2 "access plus 1 year"
  ExpiresByType application/font-woff "access plus 1 year"
  ExpiresByType application/font-woff2 "access plus 1 year"
  
  # HTML (no cachear para que actualizaciones sean inmediatas)
  ExpiresByType text/html "access plus 0 seconds"
</IfModule>

# Headers de seguridad
<IfModule mod_headers.c>
  # Prevenir clickjacking
  Header always set X-Frame-Options "SAMEORIGIN"
  
  # XSS protection
  Header always set X-XSS-Protection "1; mode=block"
  
  # Prevenir MIME sniffing
  Header always set X-Content-Type-Options "nosniff"
  
  # Referrer Policy
  Header always set Referrer-Policy "strict-origin-when-cross-origin"
  
  # Cache control para HTML
  <FilesMatch "\.(html|htm)$">
    Header set Cache-Control "no-cache, no-store, must-revalidate"
    Header set Pragma "no-cache"
    Header set Expires "0"
  </FilesMatch>
</IfModule>

# Bloquear acceso a archivos sensibles
<FilesMatch "^\.">
  Order allow,deny
  Deny from all
</FilesMatch>

# Mostrar página de error personalizada
ErrorDocument 404 /index.html
```

**.htaccess (versión minimalista):**

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule ^(.*)$ /index.html [L]
</IfModule>
```

**Para subcarpeta (.htaccess en /app/):**

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /app/
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule ^(.*)$ /app/index.html [L]
</IfModule>
```

### 3.2 Crear archivo robots.txt

**robots.txt (permitir todo):**

```txt
User-agent: *
Allow: /

Sitemap: https://midominio.com/sitemap.xml
```

**robots.txt (bloquear crawlers):**

```txt
User-agent: *
Disallow: /admin/
Disallow: /api/
Disallow: /private/

Allow: /

Sitemap: https://midominio.com/sitemap.xml
```

### 3.3 Comprimir archivos

**Crear archivo ZIP (Linux/Mac):**

```bash
cd dist/mi-app

# Comprimir todo el contenido
zip -r ../mi-app.zip .

# Verificar contenido
unzip -l ../mi-app.zip

# El ZIP debe contener archivos en la raíz:
# index.html
# main.[hash].js
# assets/
# etc.
```

**Crear archivo ZIP (Windows):**

```
1. Navegar a dist/mi-app
2. Seleccionar TODO el contenido (Ctrl+A)
3. Click derecho → Enviar a → Carpeta comprimida
4. Renombrar a mi-app.zip

⚠️ NO comprimir la carpeta mi-app
⚠️ Comprimir solo el CONTENIDO
```

**Verificar estructura del ZIP:**

```
mi-app.zip
├── index.html          ← CORRECTO (raíz del ZIP)
├── main.[hash].js
├── assets/
└── ...

NO debe ser:
mi-app.zip
└── mi-app/             ← INCORRECTO (carpeta extra)
    ├── index.html
    └── ...
```

## Paso 4: Desplegar en cPanel

### 4.1 Acceder a cPanel

```
1. Abrir navegador
2. Ir a: https://midominio.com:2083
   O: https://midominio.com/cpanel
3. Login con credenciales de hosting
4. Buscar "Administrador de archivos" o "File Manager"
```

### 4.2 Navegar a directorio correcto

**Ubicaciones comunes:**

```
Dominio principal:
/home/usuario/public_html/

Subdominio (app.midominio.com):
/home/usuario/public_html/app/

Addon domain:
/home/usuario/public_html/otrodominio.com/

⚠️ Verificar en cPanel → Dominios
   para ver la ruta exacta
```

### 4.3 Limpiar archivos antiguos (opcional)

```
Si ya existe una versión anterior:

1. Seleccionar todos los archivos en public_html
2. Click en "Delete" o "Eliminar"
3. Confirmar eliminación

⚠️ Hacer backup primero si es importante
```

### 4.4 Subir y extraer ZIP

**Método 1: Upload en File Manager**

```
1. Click en "Upload" o "Cargar"
2. Arrastrar mi-app.zip
3. Esperar a que termine (barra 100%)
4. Volver a File Manager
5. Click derecho en mi-app.zip
6. Seleccionar "Extract" o "Extraer"
7. Confirmar ruta de extracción
8. Esperar a que termine
9. Eliminar mi-app.zip
```

**Método 2: FTP (FileZilla)**

```
Configuración FTP:
Host: ftp.midominio.com
Puerto: 21
Usuario: tu_usuario_cpanel
Contraseña: tu_contraseña

Pasos:
1. Conectar con FileZilla
2. Navegar a /public_html/
3. Arrastrar archivos desde dist/mi-app/
   (NO el ZIP, los archivos directamente)
4. Esperar subida completa
5. Verificar permisos (755 carpetas, 644 archivos)
```

**Método 3: Git Deploy (avanzado)**

```bash
# En servidor (si tienes acceso SSH)
cd /home/usuario/public_html/
git clone https://github.com/tu-usuario/tu-repo.git .

# Después de cada actualización
git pull origin main
```

### 4.5 Copiar .htaccess

```
Opción A: Crear en File Manager
1. Click derecho → "New File"
2. Nombre: .htaccess
3. Click derecho → "Edit"
4. Pegar contenido del .htaccess
5. Guardar

Opción B: Subir archivo
1. Crear .htaccess local
2. Subir vía File Manager o FTP
3. Verificar que esté en raíz de public_html

⚠️ IMPORTANTE:
- Nombre exacto: .htaccess (con punto al inicio)
- Debe estar en la misma carpeta que index.html
- Permisos: 644
```

### 4.6 Verificar permisos

```
Permisos correctos:

Carpetas: 755
- public_html/
- assets/
- Todas las subcarpetas

Archivos: 644
- index.html
- .htaccess
- *.js
- *.css
- Todos los archivos

Cómo cambiar:
1. Seleccionar archivo/carpeta
2. Click derecho → "Permissions" o "Change Permissions"
3. Establecer 755 o 644
4. Si es carpeta, marcar "Recurse into subdirectories"
5. Apply
```

## Paso 5: Verificar deployment

### 5.1 Verificar en navegador

```
Abrir en navegador:
https://midominio.com

Checklist:
✅ Página principal carga
✅ CSS se aplica correctamente
✅ JavaScript funciona
✅ Imágenes se muestran
✅ Favicon aparece

Probar rutas:
✅ https://midominio.com/about
✅ https://midominio.com/contact
✅ Recargar página (F5) no da 404

Probar en diferentes navegadores:
✅ Chrome
✅ Firefox
✅ Safari
✅ Edge
```

### 5.2 Verificar en consola del navegador

```
F12 → Console:

✅ No debe haber errores rojos
⚠️ Warnings amarillas son generalmente OK

Errores comunes:
❌ Failed to load resource: 404
   → Revisar rutas de assets
   → Verificar base-href

❌ Refused to execute inline script
   → Problema de CSP (Content Security Policy)
   → Revisar headers

❌ Mixed content
   → Recursos HTTP en página HTTPS
   → Cambiar a HTTPS o protocolos relativos
```

### 5.3 Verificar performance

```
Herramientas:

1. Chrome DevTools → Network:
   - Ver tamaño de archivos transferidos
   - Ver tiempo de carga
   - Meta: <3 segundos carga inicial

2. Google PageSpeed Insights:
   https://pagespeed.web.dev/
   - Pegar URL
   - Esperar análisis
   - Meta: Score >80

3. GTmetrix:
   https://gtmetrix.com/
   - Análisis detallado
   - Recomendaciones específicas
```

## Paso 6: Configuración SSL

### 6.1 Instalar certificado SSL

**En cPanel:**

```
1. Buscar "SSL/TLS Status"
2. Click en tu dominio
3. Si aparece "AutoSSL" o "Let's Encrypt":
   - Click "Run AutoSSL"
   - Esperar instalación
   - Certificado se instala automáticamente

4. Verificar:
   - Icono de candado en navegador
   - https:// en URL
```

**Si AutoSSL no está disponible:**

```
Alternativa: Cloudflare

1. Crear cuenta en cloudflare.com
2. Agregar sitio
3. Cambiar nameservers en registrador de dominio
4. En Cloudflare → SSL/TLS:
   - Seleccionar "Full" o "Flexible"
5. Esperar propagación (hasta 24 horas)
6. SSL funcionará vía Cloudflare
```

### 6.2 Forzar HTTPS

**Opción 1: En .htaccess**

```apache
# Ya incluido en .htaccess anterior
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteCond %{HTTPS} off
  RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
</IfModule>
```

**Opción 2: En cPanel**

```
1. cPanel → Dominios
2. Click en tu dominio
3. Activar "Force HTTPS Redirect"
4. Guardar
```

## Problemas comunes y soluciones

### Problema 1: Error 404 al recargar página

```
Síntoma:
- Página principal funciona
- Navegación interna funciona
- Recargar (F5) en ruta /about da 404

Causa: 
Servidor busca archivo físico /about y no existe

Solución:
✅ Verificar que .htaccess existe
✅ Verificar que está en la carpeta correcta
✅ Verificar contenido del .htaccess
✅ Verificar que mod_rewrite está habilitado

Verificar mod_rewrite (en phpinfo):
1. Crear archivo info.php con: <?php phpinfo(); ?>
2. Subir a public_html
3. Abrir midominio.com/info.php
4. Buscar "mod_rewrite"
5. Debe estar "Loaded"
6. Si no está, contactar hosting
7. ¡ELIMINAR info.php después!
```

### Problema 2: Assets no cargan (404)

```
Síntoma:
- HTML carga
- CSS/JS no funcionan
- Imágenes no aparecen

Causa:
Rutas incorrectas o base-href mal configurado

Solución:
✅ Verificar base-href en index.html:
   <base href="/">
   
✅ Si está en subcarpeta:
   <base href="/app/">
   
✅ Recompilar con base-href correcto:
   ng build --base-href /app/
   
✅ Verificar que assets/ existe en servidor
   
✅ Verificar rutas en Network tab (F12)
```

### Problema 3: Página en blanco

```
Síntoma:
- Página completamente en blanco
- No hay errores visibles

Causa:
JavaScript no carga o tiene errores

Solución:
✅ Abrir consola (F12)
✅ Ver errores
✅ Común: CORS errors
✅ Común: Relative path errors

Verificar:
1. main.*.js carga correctamente
2. No hay errores en console
3. index.html existe y es correcto
4. Browser soporta ES6/7 (usar polyfills)
```

### Problema 4: Estilos no se aplican

```
Síntoma:
- Contenido aparece sin estilos
- Layout roto

Causa:
- CSS no carga
- Rutas incorrectas

Solución:
✅ Verificar que styles.*.css existe
✅ Verificar en Network tab que carga (200 OK)
✅ Verificar MIME type (debe ser text/css)
✅ Verificar permisos del archivo (644)

Si usa CSS externo (CDN):
✅ Verificar que URLs son HTTPS
✅ Verificar que CDN está accesible
```

### Problema 5: Performance lenta

```
Síntoma:
- App tarda mucho en cargar
- Experiencia lenta

Soluciones:
✅ Habilitar GZIP (en .htaccess)
✅ Cachear archivos estáticos (en .htaccess)
✅ Optimizar imágenes antes de build
✅ Lazy loading de módulos:

   // app-routing.module.ts
   {
     path: 'admin',
     loadChildren: () => import('./admin/admin.module')
       .then(m => m.AdminModule)
   }

✅ Usar Cloudflare CDN
✅ Minimizar dependencias
✅ Code splitting con Angular
```

### Problema 6: Límite de subida excedido

```
Síntoma:
Upload falla con error de tamaño

Solución:
Opción A: Subir por partes vía FTP
Opción B: Aumentar límite en php.ini

Crear/editar .user.ini en public_html:
upload_max_filesize = 100M
post_max_size = 100M
max_execution_time = 300

Opción C: Contactar soporte de hosting
```

## Optimizaciones avanzadas

### 1. Prerendering para SEO

```bash
# Instalar Angular Universal (SSR)
ng add @nguniversal/express-engine

# O usar herramienta de prerendering
npm install -g angular-cli-ghpages
ng add angular-cli-ghpages

# Prerender rutas
npm run prerender

# Resultado: HTML estático de cada ruta
# Mejor para SEO
```

### 2. Service Worker para PWA

```bash
# Agregar PWA support
ng add @angular/pwa

# Build con service worker
ng build --configuration production

# Verificar que ngsw-worker.js existe en dist
# Habilita cache offline y instalación
```

### 3. Lazy loading de imágenes

```typescript
// Usar ngx-lazy-load-images
npm install ngx-lazy-load-images

// En template:
<img 
  [lazyLoad]="image.url"
  [defaultImage]="placeholderImg"
  [errorImage]="errorImg"
  alt="descripción">
```

### 4. Configurar CDN para assets

```typescript
// angular.json
{
  "deployUrl": "https://cdn.midominio.com/"
}

// Build
ng build --deploy-url https://cdn.midominio.com/

// Subir assets a CDN
// index.html queda en servidor
// JS/CSS/images en CDN
```

## Automatización con scripts

### Script de deploy (deploy.sh)

```bash
#!/bin/bash

echo "🚀 Iniciando deployment..."

# Build
echo "📦 Compilando aplicación..."
ng build --configuration production

# Crear ZIP
echo "📦 Creando archivo ZIP..."
cd dist/mi-app
zip -r ../deploy.zip .
cd ../..

# Subir via FTP (requiere lftp instalado)
echo "📤 Subiendo a servidor..."
lftp -e "
  open ftp.midominio.com
  user usuario contraseña
  cd public_html
  put dist/deploy.zip
  bye
"

# Extraer en servidor (requiere SSH)
echo "📂 Extrayendo archivos..."
ssh usuario@midominio.com "cd public_html && unzip -o deploy.zip && rm deploy.zip"

echo "✅ Deployment completado!"
```

**Uso:**

```bash
chmod +x deploy.sh
./deploy.sh
```

## Checklist final de deployment

```
PRE-DEPLOYMENT:
☑ Proyecto funciona en localhost
☑ Todas las rutas testeadas
☑ No hay errores en consola
☑ Build exitoso sin warnings críticos
☑ .htaccess creado y probado localmente
☑ Imágenes optimizadas
☑ environment.prod.ts configurado

DEPLOYMENT:
☑ Archivos subidos a servidor
☑ .htaccess en lugar correcto
☑ Permisos configurados (755/644)
☑ Dominio apunta al servidor

POST-DEPLOYMENT:
☑ Página principal carga
☑ Todas las rutas funcionan
☑ Reload no da 404
☑ Assets cargan correctamente
☑ SSL configurado (HTTPS)
☑ Performance aceptable (<3 seg)
☑ Funciona en mobile
☑ Funciona en múltiples navegadores
☑ SEO básico configurado (meta tags)
☑ Analytics instalado (Google Analytics)

MAINTENANCE:
☑ Backups configurados
☑ Monitoring activo
☑ Plan de actualización documentado
```

## Recursos adicionales

```
📚 Documentación:
- Angular Deployment: https://angular.io/guide/deployment
- cPanel Docs: https://docs.cpanel.net/
- Apache mod_rewrite: https://httpd.apache.org/docs/current/mod/mod_rewrite.html

🛠️ Herramientas útiles:
- FileZilla: Cliente FTP gratuito
- WinSCP: FTP/SFTP para Windows
- PuTTY: Cliente SSH
- Cloudflare: CDN y SSL gratuito

📊 Testing:
- PageSpeed Insights: https://pagespeed.web.dev/
- GTmetrix: https://gtmetrix.com/
- WebPageTest: https://www.webpagetest.org/
- Lighthouse: Integrado en Chrome DevTools

🔒 Seguridad:
- SSL Labs: https://www.ssllabs.com/ssltest/
- Security Headers: https://securityheaders.com/
- Observatory: https://observatory.mozilla.org/
```

## Conclusión

Desplegar una aplicación Angular en servidor compartido es un proceso directo que requiere:

**✅ Pasos esenciales:**

1. **Compilar correctamente:**
   - `ng build --configuration production`
   - Verificar output en dist/
   - Configurar base-href si es subcarpeta

2. **Configurar .htaccess:**
   - Redirigir todas las rutas a index.html
   - Habilitar GZIP compression
   - Configurar cache headers
   - Forzar HTTPS

3. **Desplegar archivos:**
   - Subir vía File Manager o FTP
   - Extraer en directorio correcto (public_html)
   - Verificar permisos (755/644)
   - Incluir .htaccess en raíz

4. **Verificar funcionamiento:**
   - Probar todas las rutas
   - Verificar que reload funciona
   - Comprobar SSL (HTTPS)
   - Validar performance

**✅ Mejores prácticas:**

- Siempre probar build localmente antes de subir
- Hacer backup antes de sobrescribir deployment anterior
- Usar variables de entorno para configuración (environment.prod.ts)
- Optimizar assets (imágenes, lazy loading)
- Configurar SSL obligatorio
- Monitorear performance post-deployment

**✅ Alternativas modernas:**

Si tu proyecto crece y necesitas más funcionalidades:
- Netlify/Vercel: Deploy automático desde Git
- Firebase Hosting: Integración con Firebase services
- AWS S3 + CloudFront: Escalabilidad enterprise
- Digital Ocean App Platform: Balance precio/features

El servidor compartido es ideal para proyectos pequeños a medianos con presupuesto limitado. Para apps grandes o con SSR, considera servicios especializados.

---

**Fecha:** 06-2020  
**Referencia:** [Compilar y desplegar Angular en servidor compartido](https://www.youtube.com)