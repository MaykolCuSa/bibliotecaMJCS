# Iniciar y detener un proyecto Angular

Guía completa sobre cómo gestionar el servidor de desarrollo de Angular, incluyendo comandos básicos, opciones avanzadas, configuración personalizada y resolución de problemas comunes.

## Introducción

El **servidor de desarrollo de Angular** es una herramienta fundamental que compila tu aplicación, la sirve localmente y recarga automáticamente los cambios. Saber controlarlo correctamente es esencial para un flujo de trabajo eficiente.

**Características del servidor de desarrollo:**

```
✅ Live reloading automático
✅ Compilación incremental
✅ Source maps para debugging
✅ Hot Module Replacement (HMR)
✅ Proxy para APIs externas
✅ HTTPS local
✅ Configuración de puertos personalizados
```

**Requisitos previos:**

```bash
# Verificar instalaciones
node -v          # Node.js 14.x o superior
npm -v           # npm 6.x o superior
ng version       # Angular CLI instalado globalmente
```

## Iniciar el proyecto Angular

### Comando básico

```bash
# Navegar al directorio del proyecto
cd mi-proyecto-angular

# Iniciar el servidor de desarrollo
ng serve

# Resultado en consola:
# ✔ Browser application bundle generation complete.
# Initial Chunk Files   | Names         |  Raw Size
# polyfills.js          | polyfills     | 314.27 kB | 
# main.js               | main          | 50.90 kB  | 
# styles.css            | styles        | 95 bytes  | 
# ** Angular Live Development Server is listening on localhost:4200 **
# ✔ Compiled successfully.
```

**URL por defecto:**

```
http://localhost:4200
```

### Opciones comunes del comando ng serve

```bash
# Abrir automáticamente en el navegador
ng serve --open
# Alias corto
ng serve -o

# Puerto personalizado
ng serve --port 4300
ng serve -p 4300

# Host personalizado (accesible desde red local)
ng serve --host 0.0.0.0

# Puerto y host combinados
ng serve --host 0.0.0.0 --port 4300

# Modo de producción
ng serve --configuration production
ng serve -c production

# Deshabilitar live reload
ng serve --live-reload false

# Polling (útil en algunos sistemas de archivos)
ng serve --poll 2000

# HTTPS local
ng serve --ssl true
ng serve --ssl-cert "path/to/cert.pem" --ssl-key "path/to/key.pem"

# Verbose (más información de compilación)
ng serve --verbose

# Optimización
ng serve --optimization
ng serve --source-map false
ng serve --aot

# Configuración específica
ng serve --configuration development
ng serve --configuration staging
```

### Combinaciones útiles

```bash
# Desarrollo optimizado
ng serve --open --port 4300 --verbose

# Acceso desde red local
ng serve --host 0.0.0.0 --disable-host-check

# Producción local (preview)
ng serve --configuration production --port 8080

# Con proxy para APIs
ng serve --proxy-config proxy.conf.json

# Hot Module Replacement (HMR)
ng serve --hmr

# Build en memoria optimizado
ng serve --optimization --source-map=false --vendor-chunk=false
```

## Detener el proyecto Angular

### Método principal: Ctrl + C

```bash
# En la terminal donde corre ng serve:
# Presionar: Ctrl + C

# Confirmación en consola:
# ^C
# Terminate batch job (Y/N)? Y
# (en Windows, puede pedir confirmación)

# En macOS/Linux se detiene inmediatamente
```

### Métodos alternativos

#### 1. Cerrar la terminal

```bash
# Simplemente cerrar la ventana/pestaña de la terminal
# El proceso se termina automáticamente
```

#### 2. Matar el proceso por PID (si se quedó colgado)

```bash
# En Linux/macOS
# Encontrar el proceso
lsof -i :4200
# O
ps aux | grep "ng serve"

# Matar el proceso
kill -9 <PID>

# En Windows (PowerShell)
# Encontrar el proceso en el puerto 4200
Get-NetTCPConnection -LocalPort 4200

# Matar el proceso
Stop-Process -Id <PID> -Force

# O usando netstat
netstat -ano | findstr :4200
taskkill /PID <PID> /F
```

#### 3. Matar todos los procesos Node

```bash
# Linux/macOS (usar con precaución)
killall node

# Windows (PowerShell)
Get-Process node | Stop-Process -Force
```

## Configuración del proxy para APIs

### Crear archivo de configuración

```json
// proxy.conf.json
{
  "/api": {
    "target": "http://localhost:3000",
    "secure": false,
    "changeOrigin": true,
    "logLevel": "debug",
    "pathRewrite": {
      "^/api": ""
    }
  },
  "/auth": {
    "target": "http://localhost:3001",
    "secure": false
  }
}
```

### Usar el proxy

```bash
# Con archivo de configuración
ng serve --proxy-config proxy.conf.json

# En package.json (script personalizado)
{
  "scripts": {
    "start": "ng serve",
    "start:proxy": "ng serve --proxy-config proxy.conf.json"
  }
}

# Ejecutar
npm run start:proxy
```

### Configuración avanzada de proxy

```javascript
// proxy.conf.js
const PROXY_CONFIG = [
  {
    context: [
      "/api",
      "/auth",
      "/uploads"
    ],
    target: "http://localhost:3000",
    secure: false,
    changeOrigin: true,
    logLevel: "debug",
    onProxyReq: function(proxyReq, req, res) {
      // Modificar headers antes de enviar
      proxyReq.setHeader('X-Custom-Header', 'value');
    },
    onProxyRes: function(proxyRes, req, res) {
      // Modificar respuesta del servidor
      console.log('Proxy response:', proxyRes.statusCode);
    }
  }
];

module.exports = PROXY_CONFIG;
```

```bash
# Usar configuración JavaScript
ng serve --proxy-config proxy.conf.js
```

## Configuraciones personalizadas en angular.json

### Crear configuraciones de entorno

```json
// angular.json
{
  "projects": {
    "mi-app": {
      "architect": {
        "serve": {
          "configurations": {
            "production": {
              "browserTarget": "mi-app:build:production"
            },
            "development": {
              "browserTarget": "mi-app:build:development"
            },
            "staging": {
              "browserTarget": "mi-app:build:staging",
              "port": 4300,
              "proxyConfig": "proxy.staging.json"
            },
            "local": {
              "host": "0.0.0.0",
              "port": 4500,
              "open": true,
              "ssl": false,
              "proxyConfig": "proxy.local.json"
            }
          },
          "defaultConfiguration": "development"
        }
      }
    }
  }
}
```

### Usar configuraciones

```bash
# Usar configuración staging
ng serve --configuration staging
ng serve -c staging

# Usar configuración local
ng serve --configuration local
```

## Scripts personalizados en package.json

### Configurar scripts útiles

```json
{
  "name": "mi-proyecto-angular",
  "version": "1.0.0",
  "scripts": {
    "ng": "ng",
    "start": "ng serve",
    "start:open": "ng serve --open",
    "start:prod": "ng serve --configuration production",
    "start:staging": "ng serve --configuration staging",
    "start:https": "ng serve --ssl true",
    "start:network": "ng serve --host 0.0.0.0 --port 4200",
    "start:proxy": "ng serve --proxy-config proxy.conf.json",
    "start:hmr": "ng serve --hmr",
    "start:custom": "ng serve --port 4300 --open --proxy-config proxy.conf.json",
    "build": "ng build",
    "build:prod": "ng build --configuration production",
    "watch": "ng build --watch --configuration development",
    "test": "ng test",
    "lint": "ng lint"
  }
}
```

### Ejecutar scripts

```bash
# Desarrollo normal
npm start

# Abrir automáticamente
npm run start:open

# Modo producción
npm run start:prod

# Con proxy
npm run start:proxy

# Acceso desde red
npm run start:network

# Script personalizado
npm run start:custom
```

## Live reloading y Hot Module Replacement

### Live Reloading (por defecto)

El servidor de desarrollo de Angular recarga la página completa cuando detecta cambios en los archivos.

**Cómo funciona:**

```
1. Guardas un archivo (Ctrl + S)
2. Angular CLI detecta el cambio
3. Recompila los archivos afectados
4. Envía señal al navegador
5. El navegador recarga la página
```

**Archivos observados:**

```
✅ TypeScript (.ts)
✅ HTML templates (.html)
✅ CSS/SCSS/SASS (.css, .scss, .sass)
✅ JSON (archivos de configuración)
✅ Assets (si están referenciados)
```

### Hot Module Replacement (HMR)

HMR permite actualizar módulos sin recargar la página completa, preservando el estado de la aplicación.

```bash
# Habilitar HMR
ng serve --hmr

# Con configuración
ng serve --configuration hmr
```

**Configurar HMR en angular.json:**

```json
{
  "projects": {
    "mi-app": {
      "architect": {
        "serve": {
          "configurations": {
            "hmr": {
              "hmr": true,
              "browserTarget": "mi-app:build:development"
            }
          }
        }
      }
    }
  }
}
```

**Script en package.json:**

```json
{
  "scripts": {
    "hmr": "ng serve --hmr --configuration hmr"
  }
}
```

### Deshabilitar live reload

```bash
# Si necesitas compilar sin recarga automática
ng serve --live-reload false

# O watch sin servir
ng build --watch --configuration development
```

## Optimización del servidor de desarrollo

### Reducir tiempo de compilación inicial

```bash
# Deshabilitar optimizaciones innecesarias en desarrollo
ng serve --optimization=false --source-map=true --vendor-chunk=true

# AOT compilation (más rápido en cambios pequeños)
ng serve --aot=true

# Incremental build
ng serve --build-optimizer=false
```

### Configuración en angular.json

```json
{
  "projects": {
    "mi-app": {
      "architect": {
        "build": {
          "configurations": {
            "development": {
              "buildOptimizer": false,
              "optimization": false,
              "vendorChunk": true,
              "extractLicenses": false,
              "sourceMap": true,
              "namedChunks": true
            }
          }
        }
      }
    }
  }
}
```

### Aumentar memoria de Node.js

```bash
# Si tienes proyectos grandes
export NODE_OPTIONS="--max-old-space-size=8192"
ng serve

# En Windows (PowerShell)
$env:NODE_OPTIONS="--max-old-space-size=8192"
ng serve

# En package.json
{
  "scripts": {
    "start": "node --max-old-space-size=8192 node_modules/@angular/cli/bin/ng serve"
  }
}
```

## Acceso desde red local

### Configuración para acceso externo

```bash
# Servidor accesible desde otros dispositivos en la red
ng serve --host 0.0.0.0

# Con puerto personalizado
ng serve --host 0.0.0.0 --port 4200

# Deshabilitar verificación de host (necesario en algunos casos)
ng serve --host 0.0.0.0 --disable-host-check
```

### Obtener IP local

```bash
# En Linux/macOS
ifconfig | grep "inet " | grep -v 127.0.0.1

# En Windows (PowerShell)
ipconfig | Select-String -Pattern "IPv4"

# En Node.js (alternativa)
node -e "const os = require('os'); const nets = os.networkInterfaces(); for (const name of Object.keys(nets)) { for (const net of nets[name]) { if (net.family === 'IPv4' && !net.internal) { console.log(net.address); }}}"
```

### Acceder desde otro dispositivo

```
http://192.168.1.100:4200
(Reemplaza con tu IP local)
```

## Servidor HTTPS local

### Generar certificados auto-firmados

```bash
# Usando OpenSSL
openssl req -newkey rsa:2048 -new -nodes -x509 -days 3650 -keyout key.pem -out cert.pem

# Responder las preguntas o usar valores por defecto
```

### Configurar HTTPS

```bash
# Con certificados
ng serve --ssl true --ssl-cert cert.pem --ssl-key key.pem

# Angular genera certificados automáticamente
ng serve --ssl true

# Acceso
https://localhost:4200
```

### Configuración en angular.json

```json
{
  "projects": {
    "mi-app": {
      "architect": {
        "serve": {
          "configurations": {
            "ssl": {
              "ssl": true,
              "sslCert": "./ssl/cert.pem",
              "sslKey": "./ssl/key.pem"
            }
          }
        }
      }
    }
  }
}
```

## Polling para sistemas de archivos especiales

En entornos como Docker, WSL, o sistemas de archivos de red, el file watching puede no funcionar correctamente.

```bash
# Habilitar polling (verificar cambios cada 2 segundos)
ng serve --poll 2000

# Configuración más frecuente (cada segundo)
ng serve --poll 1000

# En angular.json
{
  "projects": {
    "mi-app": {
      "architect": {
        "serve": {
          "options": {
            "poll": 2000
          }
        }
      }
    }
  }
}
```

## Troubleshooting

### Problema 1: Puerto 4200 ya en uso

```bash
# Error:
# Port 4200 is already in use.

# Solución 1: Usar otro puerto
ng serve --port 4300

# Solución 2: Matar el proceso en el puerto
# Linux/macOS
lsof -ti:4200 | xargs kill -9

# Windows (PowerShell)
Get-Process -Id (Get-NetTCPConnection -LocalPort 4200).OwningProcess | Stop-Process -Force
```

### Problema 2: Cambios no se reflejan

```bash
# Solución 1: Forzar recompilación
# Ctrl + C para detener
# ng serve para reiniciar

# Solución 2: Limpiar caché
rm -rf node_modules/.cache
ng serve

# Solución 3: Habilitar polling
ng serve --poll 2000

# Solución 4: Verificar que el archivo está siendo observado
ng serve --verbose
```

### Problema 3: Error "Cannot find module"

```bash
# Solución: Reinstalar dependencias
rm -rf node_modules package-lock.json
npm install
ng serve
```

### Problema 4: Compilación muy lenta

```bash
# Solución 1: Deshabilitar source maps
ng serve --source-map=false

# Solución 2: Aumentar memoria
export NODE_OPTIONS="--max-old-space-size=8192"
ng serve

# Solución 3: Usar solo compilación JIT en desarrollo
ng serve --aot=false

# Solución 4: Revisar archivos excluidos
# Asegurar que node_modules está en .gitignore y no se observa
```

### Problema 5: CORS en desarrollo

```bash
# Solución: Configurar proxy
# Crear proxy.conf.json
{
  "/api": {
    "target": "http://localhost:3000",
    "secure": false,
    "changeOrigin": true
  }
}

# Usar con ng serve
ng serve --proxy-config proxy.conf.json
```

### Problema 6: Error de certificado SSL en HTTPS

```bash
# Solución: Aceptar certificado auto-firmado en el navegador
# Chrome: Escribir "thisisunsafe" en la página de advertencia
# O agregar excepción de seguridad

# Alternativa: Generar certificado confiable
# Usar mkcert: https://github.com/FiloSottile/mkcert
mkcert -install
mkcert localhost 127.0.0.1 ::1
ng serve --ssl true --ssl-cert localhost+2.pem --ssl-key localhost+2-key.pem
```

### Problema 7: Build se queda colgado

```bash
# Solución 1: Verificar procesos Node
ps aux | grep node
kill -9 <PID>

# Solución 2: Limpiar todo y reinstalar
rm -rf node_modules package-lock.json dist .angular
npm cache clean --force
npm install
ng serve

# Solución 3: Verificar versiones compatibles
ng version
npm list @angular/cli
```

## Mejores prácticas

### 1. Usar scripts en package.json

```json
{
  "scripts": {
    "start": "ng serve",
    "dev": "ng serve --open --port 4300",
    "dev:network": "ng serve --host 0.0.0.0 --disable-host-check",
    "dev:prod": "ng serve -c production"
  }
}
```

### 2. Configuraciones separadas por entorno

```json
// angular.json
{
  "configurations": {
    "development": { /* opciones dev */ },
    "staging": { /* opciones staging */ },
    "production": { /* opciones prod */ }
  }
}
```

### 3. Deshabilitar optimizaciones innecesarias en desarrollo

```bash
# Más rápido para desarrollo local
ng serve --optimization=false --build-optimizer=false
```

### 4. Usar HMR para preservar estado

```bash
# Evita perder el estado de la aplicación en cada cambio
ng serve --hmr
```

### 5. Polling solo cuando sea necesario

```bash
# Solo en Docker, WSL, o sistemas de archivos de red
ng serve --poll 2000
```

### 6. Proxy para evitar CORS

```bash
# Siempre usar proxy en desarrollo para APIs externas
ng serve --proxy-config proxy.conf.json
```

## Comandos relacionados

### Construcción (build)

```bash
# Build de desarrollo
ng build

# Build de producción
ng build --configuration production
ng build --prod

# Build con watch (sin servidor)
ng build --watch

# Build en directorio personalizado
ng build --output-path dist/mi-app
```

### Testing

```bash
# Ejecutar tests
ng test

# Tests con coverage
ng test --code-coverage

# Tests en modo headless (CI)
ng test --watch=false --browsers=ChromeHeadless
```

### Análisis del bundle

```bash
# Generar estadísticas
ng build --stats-json

# Analizar con webpack-bundle-analyzer
npm install -g webpack-bundle-analyzer
webpack-bundle-analyzer dist/mi-app/stats.json
```

## Conclusión

Dominar el servidor de desarrollo de Angular es fundamental para:

**✅ Beneficios:**
- Desarrollo eficiente con live reload
- Debugging facilitado con source maps
- Pruebas rápidas de cambios
- Configuración flexible por entorno
- Integración con APIs mediante proxy
- Acceso desde múltiples dispositivos
- Optimización del tiempo de compilación

**✅ Comandos esenciales:**
```bash
ng serve                    # Iniciar servidor básico
ng serve -o                 # Abrir navegador automáticamente
ng serve -p 4300            # Puerto personalizado
ng serve --host 0.0.0.0     # Acceso desde red local
ng serve --proxy-config     # Configurar proxy para APIs
```

**✅ Control del servidor:**
```bash
Ctrl + C                    # Detener servidor
killall node                # Matar todos los procesos Node (emergencia)
lsof -ti:4200 | xargs kill  # Liberar puerto específico
```

**✅ Cuándo detener el servidor:**
- Cambiar de rama en Git
- Instalar nuevas dependencias
- Modificar configuraciones de Angular
- Liberar recursos del sistema
- Proyectos muy grandes (ediciones extensas)

---

**Fecha:** 08-2021  
**Referencia:** [Servidor de desarrollo Angular CLI](https://www.youtube.com)