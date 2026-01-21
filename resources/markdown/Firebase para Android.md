# Firebase para Android

A continuación, presento un resumen estructurado de los módulos clave del curso:

### 1. Introducción e Integración Inicial [[06:35](http://www.youtube.com/watch?v=KYPc7CAYJOw&t=395)]

* **Firebase:** Es una plataforma de Google para el desarrollo rápido de aplicaciones móviles y web.
* **Consola:** Se explica cómo crear un proyecto en la consola de Firebase, configurar Google Analytics y descargar el archivo `google-services.json`.
* **Android Studio:** Pasos para integrar el SDK de Firebase mediante archivos Gradle (`build.gradle`), configurando los repositorios de Google y añadiendo el plugin de servicios de Google [[09:18](http://www.youtube.com/watch?v=KYPc7CAYJOw&t=558)].

### 2. Autenticación (Firebase Auth) [[13:24](http://www.youtube.com/watch?v=KYPc7CAYJOw&t=804)]

El curso muestra cómo gestionar usuarios sin necesidad de un backend propio.

* **Email y Contraseña [[14:50](http://www.youtube.com/watch?v=KYPc7CAYJOw&t=890)]:** Habilitación del servicio en la consola y creación de una interfaz en Android con campos de texto y botones. Se usan funciones como `createUserWithEmailAndPassword()` para el registro y `signInWithEmailAndPassword()` para el acceso.
* **Google Sign-In [[30:16](http://www.youtube.com/watch?v=KYPc7CAYJOw&t=1816)]:** Configuración de los permisos y el token de ID de Google. Es vital registrar la huella digital **SHA-1** del proyecto en la consola de Firebase para que este login funcione correctamente [[44:22](http://www.youtube.com/watch?v=KYPc7CAYJOw&t=2662)].
* **Facebook Login [[46:30](http://www.youtube.com/watch?v=KYPc7CAYJOw&t=2790)]:** Integración con la plataforma de desarrolladores de Facebook, configuración de la URL de redireccionamiento y uso del SDK de Facebook junto con Firebase.

### 3. Notificaciones Push (Cloud Messaging - FCM) [[01:02:08](http://www.youtube.com/watch?v=KYPc7CAYJOw&t=3728)]

* **Implementación:** Se extiende la clase `FirebaseMessagingService` para manejar los mensajes entrantes [[01:04:32](http://www.youtube.com/watch?v=KYPc7CAYJOw&t=3872)].
* **Segmentación:** Brais enseña a enviar notificaciones a todos los usuarios, a dispositivos específicos mediante un **Token de registro** [[01:08:16](http://www.youtube.com/watch?v=KYPc7CAYJOw&t=4096)] o a grupos suscritos a un **Tema (Topic)** específico [[01:09:08](http://www.youtube.com/watch?v=KYPc7CAYJOw&t=4148)].
* **Datos adicionales:** Cómo enviar "pares clave-valor" dentro de la notificación para que la app realice acciones específicas al abrirse [[01:12:27](http://www.youtube.com/watch?v=KYPc7CAYJOw&t=4347)].

### 4. Detección de Errores (Crashlytics) [[01:15:05](http://www.youtube.com/watch?v=KYPc7CAYJOw&t=4505)]

* Herramienta esencial para monitorizar fallos en la app cuando ya está en manos de los usuarios.
* Muestra cómo forzar errores para ver los informes en tiempo real en la consola, incluyendo detalles de la línea exacta de código donde falló y el modelo de dispositivo del usuario [[01:21:03](http://www.youtube.com/watch?v=KYPc7CAYJOw&t=4863)].

### 5. Configuración Remota (Remote Config) [[01:26:35](http://www.youtube.com/watch?v=KYPc7CAYJOw&t=5195)]

* Permite cambiar el comportamiento o apariencia de la app (textos, colores, visibilidad de botones) desde la consola de Firebase **sin necesidad de subir una nueva actualización a la Play Store** [[01:28:45](http://www.youtube.com/watch?v=KYPc7CAYJOw&t=5325)].
* Se definen valores por defecto en la app y se sincronizan con los valores remotos definidos en la nube.

### 6. Bases de Datos (Cloud Firestore) [[01:37:50](http://www.youtube.com/watch?v=KYPc7CAYJOw&t=5870)]

* Firebase ofrece dos bases de datos: Realtime Database y Cloud Firestore (más moderna y escalable).
* **Operaciones CRUD [[01:48:34](http://www.youtube.com/watch?v=KYPc7CAYJOw&t=6514)]:** El tutorial enseña a:
* **Guardar/Actualizar:** Crear colecciones y documentos (ej. una colección `users` donde cada documento es el email del usuario).
* **Recuperar:** Consultar los datos guardados para rellenar campos en la interfaz [[01:51:30](http://www.youtube.com/watch?v=KYPc7CAYJOw&t=6690)].
* **Eliminar:** Borrar registros específicos de la base de datos de forma remota [[01:52:45](http://www.youtube.com/watch?v=KYPc7CAYJOw&t=6765)].



**Conclusión:** Firebase es una herramienta "todo en uno" que permite a los desarrolladores de Android centrarse en la experiencia de usuario y la lógica de la app, delegando la complejidad de la infraestructura del servidor a Google.