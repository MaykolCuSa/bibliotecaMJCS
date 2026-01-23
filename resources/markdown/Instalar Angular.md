# Cómo instalar Angular: guía completa para configurar tu entorno de desarrollo

Guía paso a paso para instalar y configurar Angular en tu sistema, desde los requisitos previos hasta la ejecución de tu primer proyecto.

## ¿Qué es Angular?

Angular es un framework de desarrollo web de código abierto creado por Google, utilizado para construir aplicaciones web modernas, dinámicas y escalables. Basado en TypeScript, permite crear Single Page Applications (SPA) con una arquitectura robusta y herramientas integradas.

### Características principales

- **TypeScript**: Lenguaje tipado que mejora la calidad del código
- **Arquitectura basada en componentes**: Reutilización y modularidad
- **Two-way data binding**: Sincronización automática entre modelo y vista
- **Dependency Injection**: Gestión eficiente de dependencias
- **CLI poderoso**: Herramientas de línea de comandos para desarrollo
- **Routing integrado**: Navegación entre vistas sin recargar la página
- **Testing**: Herramientas integradas para pruebas unitarias y e2e

---

## Requisitos previos

Antes de instalar Angular, asegúrate de tener:

- **Sistema operativo**: Windows 10/11, macOS 10.13+, o Linux
- **Espacio en disco**: Al menos 2GB libres
- **Editor de código**: Visual Studio Code (recomendado), WebStorm, o Sublime Text
- **Conexión a internet**: Para descargar paquetes y dependencias

---

## Paso 1: Instalación de Node.js y npm

### ¿Por qué Node.js?

Angular requiere Node.js porque:
- **npm (Node Package Manager)**: Gestiona las dependencias del proyecto
- **Herramientas de compilación**: Ejecuta scripts y tareas de desarrollo
- **Servidor de desarrollo**: Sirve la aplicación localmente

### Descarga e instalación

#### Windows

1. Ve a [nodejs.org](https://nodejs.org/)
2. Descarga la versión **LTS (Long Term Support)** recomendada
3. Ejecuta el instalador descargado
4. Sigue el asistente de instalación:
   - Acepta los términos de licencia
   - Selecciona la ruta de instalación (usa la predeterminada)
   - Asegúrate de marcar "Automatically install necessary tools"
   - Haz clic en "Install"

#### macOS

```bash
# Opción 1: Instalador desde nodejs.org
# Descarga el .pkg y ejecuta

# Opción 2: Con Homebrew (recomendado)
brew install node
```

#### Linux (Ubuntu/Debian)

```bash
# Instalar Node.js LTS
curl -fsSL https://deb.nodesource.com/setup_lts.x | sudo -E bash -
sudo apt-get install -y nodejs

# Verificar instalación
node -v
npm -v
```

### Verificar la instalación

Abre una terminal (CMD, PowerShell, Terminal) y ejecuta:

```bash
# Verificar versión de Node.js
node -v
# Salida esperada: v18.x.x o superior

# Verificar versión de npm
npm -v
# Salida esperada: 9.x.x o superior
```

Si ves las versiones correctamente, Node.js está instalado.

---

## Paso 2: Configuración de permisos en Windows

### Problema común en Windows

Windows PowerShell puede bloquear la ejecución de scripts de Angular por políticas de seguridad, mostrando errores como:

```
ng : File C:\Users\...\ng.ps1 cannot be loaded because running 
scripts is disabled on this system.
```

### Solución

**Opción 1: Cambiar política de ejecución (recomendado)**

```powershell
# Abrir PowerShell como Administrador
# Clic derecho en el menú Inicio → Windows PowerShell (Administrador)

# Ejecutar este comando
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser

# Confirmar con "S" o "Y"
```

**Qué hace este comando:**
- `RemoteSigned`: Permite ejecutar scripts locales sin firma digital
- `Scope CurrentUser`: Aplica solo al usuario actual (más seguro)

**Opción 2: Ejecutar con bypass temporal**

```powershell
# Para una sesión específica
Set-ExecutionPolicy -ExecutionPolicy Bypass -Scope Process
```

### Verificar la política actual

```powershell
Get-ExecutionPolicy -List
```

---

## Paso 3: Instalación de Angular CLI

### ¿Qué es Angular CLI?

Angular CLI (Command Line Interface) es una herramienta de línea de comandos que permite:
- Crear proyectos Angular
- Generar componentes, servicios, módulos
- Ejecutar el servidor de desarrollo
- Compilar la aplicación para producción
- Ejecutar tests

### Instalación global

```bash
# Instalar Angular CLI globalmente
npm install -g @angular/cli

# La instalación puede tardar 2-5 minutos
```

### Verificar instalación

```bash
# Verificar versión de Angular CLI
ng version

# Salida esperada:
# Angular CLI: 17.x.x
# Node: 18.x.x
# Package Manager: npm 9.x.x
```

### Solución de problemas comunes

#### Error: npm versión incompatible

Si obtienes un error indicando que la versión de npm no es compatible:

```bash
# Actualizar npm a la versión requerida
npm install -g npm@latest

# O a una versión específica
npm install -g npm@9.8.0

# Luego reinstalar Angular CLI
npm install -g @angular/cli
```

#### Error: Permisos en Linux/macOS

```bash
# Si obtienes errores EACCES, usa uno de estos métodos:

# Método 1: Usar sudo (no recomendado)
sudo npm install -g @angular/cli

# Método 2: Cambiar propietario del directorio de npm (recomendado)
mkdir ~/.npm-global
npm config set prefix '~/.npm-global'
echo 'export PATH=~/.npm-global/bin:$PATH' >> ~/.bashrc
source ~/.bashrc
npm install -g @angular/cli
```

#### Error: Command 'ng' not found

```bash
# Agregar npm global bin a PATH

# En Windows:
# Variables de entorno → Path → Agregar: %APPDATA%\npm

# En macOS/Linux:
echo 'export PATH="$PATH:$(npm config get prefix)/bin"' >> ~/.bashrc
source ~/.bashrc
```

---

## Paso 4: Creación de un proyecto Angular

### Preparar el espacio de trabajo

```bash
# Crear carpeta para proyectos (opcional pero recomendado)
mkdir angular-projects
cd angular-projects
```

### Crear nuevo proyecto

```bash
# Sintaxis básica
ng new nombre-del-proyecto

# Ejemplo real
ng new mi-primera-app
```

### Opciones de configuración

El CLI te hará varias preguntas:

#### 1. ¿Deseas agregar Angular routing?

```
? Would you like to add Angular routing? (y/N)
```

**Recomendación:** `Yes` (Y)
- Permite navegación entre páginas
- Esencial para aplicaciones con múltiples vistas

#### 2. ¿Qué formato de estilos prefieres?

```
? Which stylesheet format would you like to use?
  CSS
❯ SCSS   [ https://sass-lang.com/documentation/syntax#scss ]
  Sass   [ https://sass-lang.com/documentation/syntax#the-indented-syntax ]
  Less   [ http://lesscss.org ]
```

**Opciones:**
- **CSS**: Estándar, simple, universal
- **SCSS/Sass**: Preprocesador con variables, anidación, mixins (recomendado)
- **Less**: Similar a Sass, menos popular en Angular

**Recomendación:** `SCSS` para proyectos medianos/grandes, `CSS` para proyectos pequeños.

### Estructura del proyecto generado

```
mi-primera-app/
├── node_modules/          # Dependencias instaladas
├── src/                   # Código fuente
│   ├── app/              # Componentes de la aplicación
│   │   ├── app.component.ts
│   │   ├── app.component.html
│   │   ├── app.component.css
│   │   ├── app.component.spec.ts
│   │   └── app.module.ts
│   ├── assets/           # Imágenes, iconos, etc.
│   ├── environments/     # Configuración por entorno
│   ├── index.html        # Página HTML principal
│   ├── main.ts           # Punto de entrada
│   └── styles.css        # Estilos globales
├── angular.json          # Configuración de Angular CLI
├── package.json          # Dependencias del proyecto
├── tsconfig.json         # Configuración de TypeScript
└── README.md            # Documentación del proyecto
```

---

## Paso 5: Ejecución del proyecto

### Abrir el proyecto en VS Code

```bash
# Abrir VS Code desde la terminal
code mi-primera-app

# O manualmente:
# File → Open Folder → Seleccionar la carpeta del proyecto
```

### Iniciar el servidor de desarrollo

```bash
# En la terminal integrada de VS Code (Ctrl + `)
ng serve

# O con apertura automática del navegador
ng serve -o

# O especificando puerto personalizado
ng serve --port 4300
```

**Opciones útiles de ng serve:**

```bash
# Servidor con live reload y hot module replacement
ng serve --hmr

# Compilación en modo producción
ng serve --prod

# Abrir en navegador específico
ng serve --open --browser chrome

# Cambiar host (acceso desde otros dispositivos)
ng serve --host 0.0.0.0 --port 4200
```

### Salida esperada

```
✔ Browser application bundle generation complete.

Initial Chunk Files   | Names         |  Raw Size
vendor.js             | vendor        |   2.05 MB | 
polyfills.js          | polyfills     | 315.26 kB | 
styles.css, styles.js | styles        | 179.67 kB | 
main.js               | main          |  48.56 kB | 
runtime.js            | runtime       |   6.51 kB | 

                      | Initial Total |   2.59 MB

Build at: 2025-01-23T10:30:45.123Z - Hash: a1b2c3d4e5f6
** Angular Live Development Server is listening on localhost:4200 **

✔ Compiled successfully.
```

### Acceder a la aplicación

Abre tu navegador y visita:

```
http://localhost:4200
```

Verás la página de bienvenida de Angular con el logo y enlaces a recursos.

---

## Comandos esenciales de Angular CLI

### Generación de elementos

```bash
# Generar componente
ng generate component nombre-componente
ng g c nombre-componente  # Forma abreviada

# Generar servicio
ng generate service nombre-servicio
ng g s nombre-servicio

# Generar módulo
ng generate module nombre-modulo
ng g m nombre-modulo

# Generar directiva
ng generate directive nombre-directiva
ng g d nombre-directiva

# Generar pipe
ng generate pipe nombre-pipe
ng g p nombre-pipe

# Generar guard
ng generate guard nombre-guard
ng g g nombre-guard

# Generar interface
ng generate interface nombre-interface
ng g i nombre-interface
```

### Compilación y despliegue

```bash
# Compilar para producción
ng build

# Compilar con optimizaciones
ng build --configuration production

# Compilar con AOT (Ahead of Time compilation)
ng build --aot

# Compilar y analizar tamaño de bundles
ng build --stats-json
npm install -g webpack-bundle-analyzer
webpack-bundle-analyzer dist/mi-app/stats.json
```

### Testing

```bash
# Ejecutar tests unitarios (Karma)
ng test

# Ejecutar tests e2e (Protractor/Cypress)
ng e2e

# Tests con cobertura
ng test --code-coverage
```

### Análisis de código

```bash
# Ejecutar linter
ng lint

# Actualizar dependencias
ng update

# Ver todas las opciones disponibles
ng help
```

---

## Extensiones recomendadas para VS Code

### Extensiones esenciales

1. **Angular Language Service**
   - ID: `Angular.ng-template`
   - Autocompletado y diagnóstico en templates

2. **Angular Snippets**
   - ID: `johnpapa.Angular2`
   - Atajos para código Angular común

3. **TSLint / ESLint**
   - ID: `ms-vscode.vscode-typescript-tslint-plugin`
   - Análisis de código TypeScript

4. **Prettier - Code formatter**
   - ID: `esbenp.prettier-vscode`
   - Formateo automático de código

5. **Auto Rename Tag**
   - ID: `formulahendry.auto-rename-tag`
   - Renombra etiquetas HTML automáticamente

### Configuración de VS Code para Angular

```json
// .vscode/settings.json
{
  "editor.formatOnSave": true,
  "editor.codeActionsOnSave": {
    "source.organizeImports": true
  },
  "[typescript]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  },
  "[html]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  },
  "typescript.preferences.importModuleSpecifier": "relative"
}
```

---

## Solución de problemas comunes

### 1. Error: Port 4200 is already in use

```bash
# Encontrar proceso usando el puerto
# Windows
netstat -ano | findstr :4200
taskkill /PID <PID> /F

# macOS/Linux
lsof -ti:4200
kill -9 $(lsof -ti:4200)

# O usar otro puerto
ng serve --port 4300
```

### 2. Error: Cannot find module '@angular/...'

```bash
# Reinstalar node_modules
rm -rf node_modules package-lock.json
npm install

# O limpiar caché de npm
npm cache clean --force
npm install
```

### 3. Error: This is probably not a problem with npm

```bash
# Verificar versiones compatibles
ng version

# Actualizar Angular CLI
npm uninstall -g @angular/cli
npm cache clean --force
npm install -g @angular/cli@latest

# Actualizar proyecto
ng update @angular/cli @angular/core
```

### 4. Error: Module build failed (TypeScript errors)

```bash
# Verificar tsconfig.json
# Asegurarse de que "strict" no esté causando problemas

# Limpiar compilación
rm -rf dist/
ng serve

# Verificar versión de TypeScript
npm list typescript
```

---

## Recursos adicionales

### Documentación oficial

- **Angular Docs**: [angular.io/docs](https://angular.io/docs)
- **Angular CLI**: [angular.io/cli](https://angular.io/cli)
- **TypeScript**: [typescriptlang.org/docs](https://www.typescriptlang.org/docs/)

### Tutoriales y guías

- **Tour of Heroes**: Tutorial oficial de Angular
- **Angular University**: Cursos y tutoriales avanzados
- **Angular In Depth**: Artículos técnicos profundos

### Comunidad

- **Stack Overflow**: Etiqueta `angular`
- **GitHub**: [angular/angular](https://github.com/angular/angular)
- **Discord/Slack**: Comunidades de Angular en español

---

## Próximos pasos

Una vez instalado Angular, puedes:

1. **Seguir el tutorial oficial**: Tour of Heroes
2. **Crear componentes**: Experimenta con `ng generate component`
3. **Aprender routing**: Navegación entre vistas
4. **Consumir APIs**: Usando HttpClient
5. **Implementar formularios**: Reactive Forms y Template-driven Forms
6. **Agregar Material Design**: `ng add @angular/material`
7. **Desplegar tu app**: Firebase Hosting, Netlify, Vercel

---

**Fecha:** 03-2022  
**Referencia:** [Cómo instalar Angular paso a paso](http://www.youtube.com/watch?v=TE5LzcSyKWg)