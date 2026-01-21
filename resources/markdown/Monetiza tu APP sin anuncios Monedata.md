# Monetiza tu APP sin anuncios Monedata

En este tutorial, Aris explica cómo utilizar **Monedata**, una plataforma que permite generar ingresos adicionales en tus aplicaciones móviles mediante la recopilación y venta de datos anonimizados, lo cual puede complementar o incluso sustituir a los anuncios tradicionales (como AdMob) sin molestar al usuario [[00:12](http://www.youtube.com/watch?v=XSWhr6ZgSd8&t=12)].

### ¿Cómo funciona Monedata? [[01:08](http://www.youtube.com/watch?v=XSWhr6ZgSd8&t=68)]

La empresa recopila información del usuario (como la localización) a través de un SDK y vende estos datos a proveedores. Es una práctica común en grandes empresas para monetizar apps gratuitas [[01:14](http://www.youtube.com/watch?v=XSWhr6ZgSd8&t=74)]. El SDK está disponible para **Kotlin, React Native, Unity, Java y Flutter** [[02:02](http://www.youtube.com/watch?v=XSWhr6ZgSd8&t=122)].

### Pasos para la Integración en Android (Kotlin):

1. **Registro y Configuración en el Dashboard [[02:16](http://www.youtube.com/watch?v=XSWhr6ZgSd8&t=136)]:**
* Regístrate en Monedata y añade tu aplicación (manual o mediante link de Play Store).
* Obtén las credenciales (API Key, usuario y contraseña para el repositorio Maven).


2. **Configuración del Proyecto (Gradle) [[04:12](http://www.youtube.com/watch?v=XSWhr6ZgSd8&t=252)]:**
* Establece el `compileSdk` y `targetSdk` al menos en la versión **33**.
* Añade el repositorio Maven de Monedata en `settings.gradle` con las credenciales obtenidas [[05:06](http://www.youtube.com/watch?v=XSWhr6ZgSd8&t=306)].
* Implementa la dependencia del SDK en el archivo `build.gradle` del módulo app [[04:33](http://www.youtube.com/watch?v=XSWhr6ZgSd8&t=273)].


3. **Permisos en el Manifest [[06:35](http://www.youtube.com/watch?v=XSWhr6ZgSd8&t=395)]:**
* Es necesario solicitar permisos de **Internet** y de **Localización** (`ACCESS_FINE_LOCATION`, `ACCESS_COARSE_LOCATION`).
* *Opcional pero recomendado:* El permiso de localización en segundo plano (`ACCESS_BACKGROUND_LOCATION`) aumenta considerablemente los ingresos, aunque requiere una gestión más delicada con el usuario [[07:07](http://www.youtube.com/watch?v=XSWhr6ZgSd8&t=427)].


4. **Gestión de Permisos y RGPD (AdMob UMP) [[07:33](http://www.youtube.com/watch?v=XSWhr6ZgSd8&t=453)]:**
* Debes implementar una lógica para solicitar los permisos al usuario.
* Debido a las normativas de protección de datos (como el RGPD en Europa), es obligatorio mostrar un diálogo de consentimiento. Aris muestra cómo configurar el **UMP (User Message Platform)** de Google desde la consola de AdMob para que el usuario acepte el uso de sus datos [[18:05](http://www.youtube.com/watch?v=XSWhr6ZgSd8&t=1085)].


5. **Inicialización del SDK [[23:55](http://www.youtube.com/watch?v=XSWhr6ZgSd8&t=1435)]:**
* Crea una clase `Application` e inicializa el SDK con tu API Key: `Monedata.initialize(this, "TU_API_KEY", true)`.
* Una vez que el usuario acepta el consentimiento de datos, se debe notificar al SDK: `Monedata.setConsentStatus(context, true)` [[24:48](http://www.youtube.com/watch?v=XSWhr6ZgSd8&t=1488)].



### Ventajas:

* **Ingresos extra:** Puedes usarlo junto con anuncios para maximizar ganancias.
* **Menos intrusivo:** El usuario no ve banners ni videos, por lo que la experiencia de uso no se degrada.
* **Transparencia:** Todo el proceso de privacidad está regulado y el usuario debe dar su consentimiento explícito [[01:55](http://www.youtube.com/watch?v=XSWhr6ZgSd8&t=115)].

Aris concluye que es una excelente opción para desarrolladores que buscan diversificar sus fuentes de ingresos en aplicaciones móviles [[26:41](http://www.youtube.com/watch?v=XSWhr6ZgSd8&t=1601)].