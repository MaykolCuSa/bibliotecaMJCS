# Ionic e iOS Compilación y despliegue en Apple Store

Este tutorial detalla el proceso completo para llevar una aplicación desarrollada con Ionic (utilizando Capacitor) desde el código hasta la tienda de aplicaciones de Apple.

### 1. Preparación y Configuración Inicial [[enlace sospechoso eliminado]]

* **Requisito indispensable:** Necesitas un entorno macOS (Mac) con **Xcode** instalado.
* **Compilación de Ionic:** Primero se debe generar el "build" de producción de la aplicación web con el comando:
`ionic build --prod` [[enlace sospechoso eliminado]].
* **Capacitor:** Se sincronizan los archivos web con el proyecto nativo de iOS:
`npx cap sync ios` [[enlace sospechoso eliminado]].

### 2. Configuración en Xcode [[enlace sospechoso eliminado]]

* Abre el proyecto en Xcode con el comando `npx cap open ios`.
* **Signing & Capabilities:** Es fundamental configurar el "Team" (cuenta de desarrollador de Apple) y el "Bundle Identifier". Apple requiere que el identificador sea único.
* **Iconos y Splash Screen:** Se explica cómo gestionar los recursos visuales para que la aplicación se vea correctamente en diferentes modelos de iPhone y iPad [[enlace sospechoso eliminado]].

### 3. App Store Connect y Certificados [[enlace sospechoso eliminado]]

* Debes crear el registro de la aplicación en **App Store Connect**.
* Se detalla la importancia de los certificados de distribución y los perfiles de aprovisionamiento (*Provisioning Profiles*) para permitir que la app se instale en dispositivos reales y se suba a la tienda [[enlace sospechoso eliminado]].

### 4. Archivo y Subida (Upload) [[enlace sospechoso eliminado]]

* En Xcode, se selecciona el dispositivo de destino como "Any iOS Device" y se realiza el **"Archive"** (empaquetado final).
* Una vez generado el archivo, se utiliza el asistente de Xcode para "Distribuir App", lo cual sube el binario a los servidores de Apple para su revisión [[enlace sospechoso eliminado]].

### 5. TestFlight y Revisión Final [[enlace sospechoso eliminado]]

* Una vez subida, la app aparece en **TestFlight**, donde puedes invitar a probadores externos antes del lanzamiento oficial.
* El video concluye mencionando que, tras completar la información de marketing (descripción, capturas de pantalla, política de privacidad), se envía la app a revisión por parte del equipo de Apple [[enlace sospechoso eliminado]].

Este proceso es clave para asegurar que tu desarrollo con Ionic cumpla con los estándares técnicos exigidos por el ecosistema de Apple.