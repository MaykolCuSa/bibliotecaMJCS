# Crear proyecto CRUD con Ionic y Angular

Guía completa para crear y configurar un proyecto Ionic desde cero usando Angular como framework. Incluye instalación de dependencias, creación del proyecto con CLI, estructura de carpetas, configuración inicial, y primeros pasos para desarrollar aplicaciones móviles híbridas multiplataforma (iOS, Android y Web).

## Introducción

Ionic es un framework de código abierto para desarrollar aplicaciones móviles híbridas usando tecnologías web estándar (HTML, CSS, JavaScript/TypeScript). Con una sola base de código, puedes compilar para iOS, Android y Progressive Web Apps.

```
📱 ¿Qué es Ionic?

Framework: SDK completo para apps móviles
Tecnología: HTML, CSS, JavaScript/TypeScript
UI Components: 100+ componentes nativos
Plataformas: iOS, Android, Web (PWA)
Frameworks: Angular, React, Vue, Vanilla JS

✅ Ventajas:
+ Una sola base de código para múltiples plataformas
+ Componentes UI nativos (iOS/Android styling)
+ Gran ecosistema y comunidad
+ Hot reload para desarrollo rápido
+ Acceso a APIs nativas vía Capacitor/Cordova
+ Fácil de aprender si conoces web

⚠️ Consideraciones:
- No es tan rápido como apps nativas
- Depende de WebView
- Algunas funcionalidades nativas limitadas
- Mayor tamaño de app comparado con nativo
```

**Ionic vs alternativas:**

```
🔄 Ionic vs Flutter:
Ionic:
+ Usa tecnologías web (HTML/CSS/JS)
+ Múltiples frameworks (Angular/React/Vue)
+ Ecosistema web completo
- Depende de WebView

Flutter:
+ Rendering nativo (Skia engine)
+ Mejor performance
+ Dart como lenguaje
- Curva de aprendizaje mayor

🔄 Ionic vs React Native:
Ionic:
+ Puede usar React, Angular o Vue
+ Componentes web estándar
+ Más fácil para desarrolladores web

React Native:
+ Componentes nativos reales
+ Mejor performance
+ Mayor adopción enterprise
- Solo React

Recomendación:
- Equipo web existente → Ionic
- Performance crítica → Flutter/React Native
- Prototipo rápido → Ionic
- App compleja nativa → Flutter/React Native
```

## Requisitos previos

### 1. Node.js y npm

Ionic funciona sobre el ecosistema de Node.js.

```bash
# Verificar si Node.js está instalado
node --version
# Debería mostrar: v18.x.x o superior

npm --version
# Debería mostrar: 9.x.x o superior

# Si no está instalado, descargar desde:
# https://nodejs.org/ (LTS recomendado)
```

**Versiones recomendadas:**

```
Node.js: v18.x.x o v20.x.x (LTS)
npm: 9.x.x o superior (viene con Node)

⚠️ Evitar versiones impares de Node (v17, v19, v21)
Son releases no-LTS con menos estabilidad
```

### 2. NVM (Node Version Manager) - Opcional pero recomendado

Si trabajas con múltiples proyectos que requieren diferentes versiones de Node:

```bash
# Instalar NVM (macOS/Linux)
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash

# O con wget:
wget -qO- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash

# Para Windows: usar nvm-windows
# Descargar desde: https://github.com/coreybutler/nvm-windows/releases
```

**Uso de NVM:**

```bash
# Listar versiones disponibles
nvm list available

# Instalar versión específica
nvm install 18.19.0

# Usar versión específica
nvm use 18.19.0

# Establecer versión por defecto
nvm alias default 18.19.0

# Verificar versión actual
nvm current

# Listar versiones instaladas
nvm list

# Crear .nvmrc en proyecto (opcional)
echo "18.19.0" > .nvmrc
# Luego en ese proyecto: nvm use
```

### 3. Editor de código

```
Recomendados:

1. Visual Studio Code (más popular)
   - Extensión: Ionic (official)
   - Extensión: Angular Language Service
   - Extensión: ESLint
   - Extensión: Prettier
   - Descargar: https://code.visualstudio.com/

2. WebStorm (IDE completo)
   - Support nativo para Angular
   - Refactoring avanzado
   - Licencia de pago

3. Android Studio (para desarrollo Android)
   - Necesario para build Android
   - Emuladores integrados
```

### 4. Conocimientos previos recomendados

```
Nivel básico:
✅ HTML5
✅ CSS3
✅ JavaScript (ES6+)

Nivel intermedio:
✅ TypeScript
✅ Angular (Components, Services, Routing)
✅ RxJS (Observables)
✅ Async/Await y Promises

Nivel avanzado (opcional):
○ Ionic Components API
○ Capacitor plugins
○ Android Studio / Xcode
○ Git y control de versiones
```

## Instalación de Ionic CLI

### Instalar Ionic CLI globalmente

```bash
# Instalar Ionic CLI
npm install -g @ionic/cli

# Verificar instalación
ionic --version
# Debería mostrar: 7.x.x

# Ver comandos disponibles
ionic --help

# Información del sistema
ionic info
```

**Output esperado de `ionic info`:**

```
Ionic:
   Ionic CLI: 7.2.0
   
Utility:
   cordova-res: not installed globally
   native-run: 2.0.1

System:
   NodeJS: v18.19.0
   npm: 10.2.3
   OS: macOS Sonoma
```

### Actualizar Ionic CLI

```bash
# Actualizar a última versión
npm update -g @ionic/cli

# O reinstalar
npm uninstall -g @ionic/cli
npm install -g @ionic/cli
```

## Crear el proyecto

### Opción 1: Mediante CLI (Recomendado)

```bash
# Navegar a carpeta de proyectos
cd ~/Proyectos

# Iniciar asistente interactivo
ionic start

# El CLI preguntará:
```

**Preguntas del asistente:**

```
1. "Pick a framework"
   Opciones: Angular, React, Vue
   Seleccionar: Angular ✅
   
2. "Project name"
   Ejemplo: mi-app-crud
   (sin espacios, minúsculas, guiones permitidos)
   
3. "Starter template"
   Opciones:
   - tabs: App con navegación por tabs (3 páginas)
   - sidemenu: App con menú lateral
   - blank: Proyecto vacío (recomendado para CRUD) ✅
   - list: Lista con detalle
   - my-first-app: Tutorial interactivo
   
   Seleccionar: blank ✅
   
4. "Create free Ionic account?"
   Opcional, presiona N si no quieres
   (La cuenta es útil para servicios como Appflow)

5. "Install dependencies with npm?"
   Presiona Y ✅
```

**Comando directo (sin asistente):**

```bash
# Sintaxis completa
ionic start [nombre] [template] --type=angular

# Ejemplo con template blank
ionic start mi-app-crud blank --type=angular

# Opciones adicionales:
ionic start mi-app-crud blank --type=angular --capacitor

# Sin instalar dependencias (manual después)
ionic start mi-app-crud blank --type=angular --no-deps

# Con Git inicializado
ionic start mi-app-crud blank --type=angular --git
```

### Opción 2: Mediante Ionic Studio / Dashboard (Web)

```
1. Ir a: https://ionic.io/start
2. Configurar:
   - Framework: Angular
   - Template: Blank
   - Project name: mi-app-crud
3. Descargar ZIP
4. Extraer y ejecutar:
   cd mi-app-crud
   npm install
```

**Comparación de métodos:**

```
CLI (Terminal):
✅ Más rápido
✅ Más control
✅ Automatizado
✅ Ideal para CI/CD

Web Dashboard:
✅ Visual
✅ Preview del template
✅ Bueno para principiantes
⚠️ Requiere descarga manual
```

## Estructura del proyecto

### Árbol de carpetas generado

```
mi-app-crud/
├── android/              (generado con: ionic cap add android)
├── ios/                  (generado con: ionic cap add ios)
├── node_modules/         (dependencias npm)
├── src/                  ⭐ Código fuente principal
│   ├── app/
│   │   ├── home/         (página inicial)
│   │   │   ├── home.page.html
│   │   │   ├── home.page.scss
│   │   │   ├── home.page.ts
│   │   │   └── home.page.spec.ts
│   │   ├── app-routing.module.ts
│   │   ├── app.component.html
│   │   ├── app.component.scss
│   │   ├── app.component.ts
│   │   └── app.module.ts
│   ├── assets/           (imágenes, fonts, etc)
│   ├── environments/     (configuración por ambiente)
│   ├── theme/            (variables CSS globales)
│   ├── global.scss       (estilos globales)
│   ├── index.html        (HTML principal)
│   ├── main.ts           (entry point)
│   └── polyfills.ts      (compatibilidad navegadores)
├── www/                  (build de producción)
├── .editorconfig
├── .gitignore
├── angular.json          (configuración Angular)
├── capacitor.config.ts   (configuración Capacitor)
├── ionic.config.json     (configuración Ionic)
├── package.json          (dependencias y scripts)
├── tsconfig.json         (configuración TypeScript)
└── README.md
```

### Archivos clave explicados

**package.json - Dependencias y scripts:**

```json
{
  "name": "mi-app-crud",
  "version": "0.0.1",
  "scripts": {
    "ng": "ng",
    "start": "ng serve",
    "build": "ng build",
    "test": "ng test",
    "lint": "ng lint"
  },
  "dependencies": {
    "@angular/animations": "^17.0.0",
    "@angular/common": "^17.0.0",
    "@angular/core": "^17.0.0",
    "@angular/forms": "^17.0.0",
    "@angular/platform-browser": "^17.0.0",
    "@angular/platform-browser-dynamic": "^17.0.0",
    "@angular/router": "^17.0.0",
    "@ionic/angular": "^7.5.0",
    "rxjs": "~7.8.0",
    "tslib": "^2.3.0",
    "zone.js": "~0.14.2"
  },
  "devDependencies": {
    "@angular-devkit/build-angular": "^17.0.0",
    "@angular/cli": "^17.0.0",
    "@angular/compiler": "^17.0.0",
    "@angular/compiler-cli": "^17.0.0",
    "@ionic/angular-toolkit": "^10.0.0",
    "typescript": "~5.2.2"
  }
}
```

**ionic.config.json - Configuración de Ionic:**

```json
{
  "name": "mi-app-crud",
  "integrations": {
    "capacitor": {}
  },
  "type": "angular"
}
```

**capacitor.config.ts - Configuración de plataformas:**

```typescript
import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.ejemplo.miappcrud',
  appName: 'mi-app-crud',
  webDir: 'www',
  server: {
    androidScheme: 'https'
  }
};

export default config;
```

**angular.json - Configuración de Angular:**

```json
{
  "$schema": "./node_modules/@angular/cli/lib/config/schema.json",
  "version": 1,
  "newProjectRoot": "projects",
  "projects": {
    "app": {
      "projectType": "application",
      "root": "",
      "sourceRoot": "src",
      "architect": {
        "build": {
          "builder": "@angular-devkit/build-angular:browser",
          "options": {
            "outputPath": "www",
            "index": "src/index.html",
            "main": "src/main.ts",
            "polyfills": "src/polyfills.ts",
            "tsConfig": "tsconfig.app.json",
            "assets": [
              {
                "glob": "**/*",
                "input": "src/assets",
                "output": "assets"
              }
            ],
            "styles": [
              "src/theme/variables.scss",
              "src/global.scss"
            ]
          }
        }
      }
    }
  }
}
```

### Estructura de una página Ionic

```typescript
// home.page.ts
import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
})
export class HomePage {
  constructor() {}
}
```

```html
<!-- home.page.html -->
<ion-header [translucent]="true">
  <ion-toolbar>
    <ion-title>
      Mi App CRUD
    </ion-title>
  </ion-toolbar>
</ion-header>

<ion-content [fullscreen]="true">
  <ion-header collapse="condense">
    <ion-toolbar>
      <ion-title size="large">Mi App CRUD</ion-title>
    </ion-toolbar>
  </ion-header>

  <div id="container">
    <strong>Listo para comenzar</strong>
    <p>Inicia tu proyecto Ionic aquí</p>
  </div>
</ion-content>
```

```scss
// home.page.scss
#container {
  text-align: center;
  position: absolute;
  left: 0;
  right: 0;
  top: 50%;
  transform: translateY(-50%);
}

#container strong {
  font-size: 20px;
  line-height: 26px;
}

#container p {
  font-size: 16px;
  line-height: 22px;
  color: #8c8c8c;
  margin: 0;
}
```

## Ejecutar el proyecto

### En el navegador (desarrollo)

```bash
# Navegar a la carpeta del proyecto
cd mi-app-crud

# Iniciar servidor de desarrollo
ionic serve

# O con npm
npm start

# Con puerto específico
ionic serve --port=8200

# Con navegador específico
ionic serve --browser=chrome

# En red local (accesible desde otros dispositivos)
ionic serve --external
```

**Output esperado:**

```
[INFO] Development server running!

       Local: http://localhost:8100
       External: http://192.168.1.10:8100

       Use Ctrl+C to quit this process

[INFO] Browser window opened to http://localhost:8100!
```

**Características del dev server:**

```
✅ Hot reload automático
✅ Live reload al guardar archivos
✅ Source maps para debugging
✅ Error overlay en navegador
✅ Acceso desde red local

Teclas de atajo:
c - Clear console
q - Quit dev server
r - Restart dev server
```

### En dispositivo Android

```bash
# 1. Agregar plataforma Android
ionic cap add android

# 2. Build de la app
ionic build

# 3. Sincronizar con Capacitor
ionic cap sync android

# 4. Abrir en Android Studio
ionic cap open android

# Luego en Android Studio:
# - Conectar dispositivo o iniciar emulador
# - Click en Run (▶️)
```

**Requisitos para Android:**

```
Software necesario:
✅ Android Studio
✅ Android SDK (API 21+ recomendado)
✅ Java JDK 11 o superior
✅ Gradle (incluido en Android Studio)

Configurar variables de entorno:
export ANDROID_HOME=$HOME/Library/Android/sdk
export PATH=$PATH:$ANDROID_HOME/tools
export PATH=$PATH:$ANDROID_HOME/platform-tools
```

### En dispositivo iOS

```bash
# 1. Agregar plataforma iOS (solo en macOS)
ionic cap add ios

# 2. Build de la app
ionic build

# 3. Sincronizar con Capacitor
ionic cap sync ios

# 4. Abrir en Xcode
ionic cap open ios

# Luego en Xcode:
# - Seleccionar dispositivo o simulador
# - Click en Run (▶️)
```

**Requisitos para iOS:**

```
⚠️ Solo disponible en macOS

Software necesario:
✅ Xcode (última versión estable)
✅ Xcode Command Line Tools
✅ CocoaPods (gestor de dependencias)

Instalar CocoaPods:
sudo gem install cocoapods
```

### Live reload en dispositivo

```bash
# Android con live reload
ionic cap run android --livereload --external --address=0.0.0.0

# iOS con live reload
ionic cap run ios --livereload --external --address=0.0.0.0

# Beneficio:
# Los cambios en código se reflejan instantáneamente
# en el dispositivo sin recompilar
```

## Scripts útiles de npm

```json
{
  "scripts": {
    "start": "ionic serve",
    "build": "ionic build",
    "build:prod": "ionic build --prod",
    "test": "ng test",
    "lint": "ng lint",
    "e2e": "ng e2e",
    
    // Scripts personalizados útiles:
    "serve:prod": "ionic serve --prod",
    "android:build": "ionic cap build android",
    "android:sync": "ionic cap sync android",
    "android:open": "ionic cap open android",
    "ios:build": "ionic cap build ios",
    "ios:sync": "ionic cap sync ios",
    "ios:open": "ionic cap open ios",
    "clean": "rm -rf node_modules www .angular",
    "reinstall": "npm run clean && npm install"
  }
}
```

**Uso de scripts:**

```bash
# Desarrollo
npm start

# Build producción
npm run build:prod

# Android
npm run android:build
npm run android:open

# iOS
npm run ios:build
npm run ios:open

# Limpiar y reinstalar
npm run reinstall
```

## Configuración inicial recomendada

### 1. Variables de entorno

```typescript
// src/environments/environment.ts (desarrollo)
export const environment = {
  production: false,
  apiUrl: 'http://localhost:3000/api',
  appVersion: '1.0.0'
};

// src/environments/environment.prod.ts (producción)
export const environment = {
  production: true,
  apiUrl: 'https://api.miapp.com',
  appVersion: '1.0.0'
};
```

### 2. Theme personalizado

```scss
// src/theme/variables.scss
:root {
  /** primary **/
  --ion-color-primary: #3880ff;
  --ion-color-primary-rgb: 56, 128, 255;
  --ion-color-primary-contrast: #ffffff;
  --ion-color-primary-contrast-rgb: 255, 255, 255;
  --ion-color-primary-shade: #3171e0;
  --ion-color-primary-tint: #4c8dff;

  /** Personaliza los demás colores... **/
}

// Dark mode (opcional)
@media (prefers-color-scheme: dark) {
  body {
    --ion-color-primary: #428cff;
    // Más overrides...
  }
}
```

### 3. Configurar ESLint

```bash
# Instalar ESLint y prettier
npm install --save-dev @typescript-eslint/eslint-plugin @typescript-eslint/parser eslint prettier

# Crear .eslintrc.json
```

```json
{
  "root": true,
  "parser": "@typescript-eslint/parser",
  "parserOptions": {
    "project": "./tsconfig.json"
  },
  "plugins": ["@typescript-eslint"],
  "extends": [
    "eslint:recommended",
    "plugin:@typescript-eslint/recommended"
  ],
  "rules": {
    "@typescript-eslint/no-explicit-any": "warn",
    "no-console": "warn"
  }
}
```

### 4. Configurar Prettier

```json
// .prettierrc
{
  "singleQuote": true,
  "trailingComma": "es5",
  "tabWidth": 2,
  "semi": true,
  "printWidth": 100
}
```

### 5. Git ignore

```bash
# .gitignore (ya viene incluido, verificar)
node_modules/
www/
platforms/
plugins/
.DS_Store
*.log
.angular/
.vscode/
android/
ios/
```

## Próximos pasos

### 1. Estructura de carpetas para CRUD

```bash
# Crear estructura modular
cd src/app

# Crear módulos/componentes
ionic generate page pages/lista-usuarios
ionic generate page pages/detalle-usuario
ionic generate page pages/crear-usuario
ionic generate service services/usuarios
ionic generate interface interfaces/usuario

# O con alias:
ionic g page pages/lista-usuarios
ionic g service services/usuarios
```

### 2. Instalar dependencias adicionales

```bash
# HTTP Client (ya incluido en Angular)
# Storage local
npm install @ionic/storage-angular

# Alertas/Toasts/Loading helpers
# (ya incluidos en @ionic/angular)

# Formularios reactivos (ya incluido)
# import { ReactiveFormsModule } from '@angular/forms';
```

### 3. Configurar HttpClient

```typescript
// app.module.ts
import { HttpClientModule } from '@angular/common/http';

@NgModule({
  imports: [
    BrowserModule,
    IonicModule.forRoot(),
    AppRoutingModule,
    HttpClientModule  // ✅ Agregar
  ]
})
export class AppModule {}
```

### 4. Crear servicio básico

```typescript
// src/app/services/usuarios.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface Usuario {
  id?: number;
  nombre: string;
  email: string;
}

@Injectable({
  providedIn: 'root'
})
export class UsuariosService {
  private apiUrl = `${environment.apiUrl}/usuarios`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<Usuario[]> {
    return this.http.get<Usuario[]>(this.apiUrl);
  }

  getById(id: number): Observable<Usuario> {
    return this.http.get<Usuario>(`${this.apiUrl}/${id}`);
  }

  create(usuario: Usuario): Observable<Usuario> {
    return this.http.post<Usuario>(this.apiUrl, usuario);
  }

  update(id: number, usuario: Usuario): Observable<Usuario> {
    return this.http.put<Usuario>(`${this.apiUrl}/${id}`, usuario);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
```

## Troubleshooting

### Problema 1: Error al instalar Ionic CLI

```
Error: EACCES: permission denied

Solución (no usar sudo):
# Configurar npm para instalar globales en home
mkdir ~/.npm-global
npm config set prefix '~/.npm-global'
echo 'export PATH=~/.npm-global/bin:$PATH' >> ~/.bashrc
source ~/.bashrc

# Ahora instalar sin sudo
npm install -g @ionic/cli
```

### Problema 2: Puerto 8100 ya en uso

```
Error: Port 8100 is already in use

Solución 1: Usar otro puerto
ionic serve --port=8200

Solución 2: Matar proceso
lsof -ti:8100 | xargs kill -9
```

### Problema 3: Error con node-sass

```
Error: Node Sass does not yet support your current environment

Solución:
npm rebuild node-sass
# O usar sass en lugar de node-sass (más moderno)
```

### Problema 4: Ionic CLI desactualizado

```
Síntoma:
[WARN] You are using an outdated version of Ionic CLI

Solución:
npm update -g @ionic/cli
```

### Problema 5: Android build falla

```
Error: Could not find or load main class org.gradle.wrapper.GradleWrapperMain

Solución:
cd android
./gradlew wrapper --gradle-version=8.2
cd ..
ionic cap sync android
```

## Comandos útiles de Ionic CLI

```bash
# Información del sistema
ionic info

# Actualizar Ionic
npm update -g @ionic/cli

# Generar componentes
ionic generate page nombre-pagina
ionic generate component components/mi-componente
ionic generate service services/mi-servicio
ionic generate interface interfaces/mi-interface
ionic generate guard guards/auth
ionic generate pipe pipes/mi-pipe

# Capacitor
ionic cap add android
ionic cap add ios
ionic cap sync
ionic cap copy
ionic cap update
ionic cap open android
ionic cap open ios
ionic cap run android --livereload
ionic cap run ios --livereload

# Build
ionic build
ionic build --prod
ionic build --configuration=production

# Serve
ionic serve
ionic serve --lab    # Ver iOS y Android lado a lado
ionic serve --port=8200
ionic serve --external

# Recursos (iconos y splash screens)
npm install -g cordova-res
cordova-res android --skip-config --copy
cordova-res ios --skip-config --copy

# Doctor (diagnosticar problemas)
ionic doctor check
ionic doctor treat

# Integrations
ionic integrations enable capacitor
ionic integrations list
```

## Recursos y documentación

```
📚 Documentación oficial:
- Ionic Framework: https://ionicframework.com/docs
- Ionic CLI: https://ionicframework.com/docs/cli
- Capacitor: https://capacitorjs.com/docs
- Angular: https://angular.io/docs

🎓 Tutoriales:
- Ionic Academy: https://ionicacademy.com/
- Ionic Blog: https://ionicframework.com/blog
- YouTube Ionic: https://www.youtube.com/c/IonicFramework

📱 UI Components:
- Component Library: https://ionicframework.com/docs/components
- Icon Library: https://ionic.io/ionicons

💻 Código de ejemplo:
- Ionic Starters: https://ionicframework.com/docs/developing/starter-templates
- Ionic Demos: https://github.com/ionic-team/ionic-demo-apps

🛠️ Herramientas:
- Ionic DevApp: App para preview en dispositivo
- Ionic Appflow: CI/CD para Ionic
- Capacitor Plugins: https://capacitorjs.com/docs/plugins
```

## Checklist de proyecto creado

```
INSTALACIÓN:
☑ Node.js instalado (v18+)
☑ npm actualizado (v9+)
☑ Ionic CLI instalado globalmente
☑ Editor de código configurado (VS Code)

PROYECTO:
☑ Proyecto Ionic creado con CLI
☑ Template blank seleccionado
☑ Dependencias instaladas
☑ Git inicializado (opcional)

CONFIGURACIÓN:
☑ ionic.config.json verificado
☑ capacitor.config.ts configurado
☑ environments/ configurado
☑ .gitignore apropiado

EJECUCIÓN:
☑ ionic serve funciona correctamente
☑ App se ve en http://localhost:8100
☑ Hot reload funciona
☑ Sin errores en consola

SIGUIENTES PASOS:
☑ Planear estructura de páginas
☑ Diseñar modelos de datos
☑ Configurar servicios HTTP
☑ Crear componentes CRUD
☑ Implementar navegación
☑ Agregar validaciones
```

## Conclusión

Has creado exitosamente un proyecto Ionic con Angular como framework. El proyecto está configurado con:

**✅ Configuración base:**

- Ionic CLI instalado y funcionando
- Proyecto creado con template blank
- Angular como framework
- Capacitor para acceso a APIs nativas
- Estructura de carpetas organizada

**✅ Herramientas de desarrollo:**

- Dev server con hot reload
- TypeScript para type safety
- SCSS para estilos modulares
- Angular CLI integrado
- Capacitor para builds nativos

**✅ Próximos pasos para CRUD:**

1. Crear páginas: Lista, Detalle, Crear, Editar
2. Implementar servicios HTTP
3. Configurar routing y navegación
4. Diseñar formularios con validación
5. Implementar operaciones CRUD
6. Agregar Storage local
7. Testear en dispositivos

**✅ Comandos esenciales:**

```bash
ionic serve              # Desarrollo en navegador
ionic build             # Compilar para producción
ionic cap add android   # Agregar plataforma Android
ionic cap sync          # Sincronizar cambios
ionic generate page     # Crear nueva página
```

El proyecto está listo para comenzar a desarrollar la funcionalidad CRUD. En la siguiente parte de la serie se implementará el login y la estructura de navegación completa.

---

**Fecha:** 06-2021
**Referencia:** [Crear proyecto CRUD con Ionic y Angular](https://www.youtube.com/watch?v=YJhgm5D4IyU)