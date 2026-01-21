# Instalar Angular

Este tutorial explica el proceso completo para configurar tu entorno de desarrollo y poner en marcha tu primera aplicación Angular en Windows.

### 1. Instalación de Node.js [[00:24](http://www.youtube.com/watch?v=TE5LzcSyKWg&t=24)]

* **Requisito previo:** Para instalar Angular, primero necesitas **Node.js**.
* Debes descargar la versión recomendada (LTS) desde su sitio web oficial.
* El video muestra el proceso típico de instalación en Windows ("Siguiente", "Aceptar términos", "Instalar") [[01:07](http://www.youtube.com/watch?v=TE5LzcSyKWg&t=67)].
* Para verificar la instalación, abre la terminal y ejecuta `node -v` y `npm -v` [[02:08](http://www.youtube.com/watch?v=TE5LzcSyKWg&t=128)].

### 2. Configuración de permisos en PowerShell [[02:55](http://www.youtube.com/watch?v=TE5LzcSyKWg&t=175)]

* En algunos casos, Windows bloquea la ejecución de scripts de Angular.
* Se recomienda abrir PowerShell como administrador y ejecutar el comando:
`Set-ExecutionPolicy -ExecutionPolicy RemoteSigned` [[03:22](http://www.youtube.com/watch?v=TE5LzcSyKWg&t=202)].
* Esto permite que el sistema reconozca y ejecute los comandos de Angular CLI.

### 3. Instalación de Angular CLI [[04:21](http://www.youtube.com/watch?v=TE5LzcSyKWg&t=261)]

* Ve a la página de [angular.io](https://angular.io/cli) y copia el comando de instalación:
`npm install -g @angular/cli` [[04:30](http://www.youtube.com/watch?v=TE5LzcSyKWg&t=270)].
* **Solución de errores:** Si el instalador indica que la versión de NPM no es compatible, el video muestra cómo actualizar NPM a la versión sugerida (ej. `npm install -g npm@8.10.0`) antes de volver a intentar la instalación de Angular [[05:45](http://www.youtube.com/watch?v=TE5LzcSyKWg&t=345)].

### 4. Creación de un Proyecto Nuevo [[07:05](http://www.youtube.com/watch?v=TE5LzcSyKWg&t=425)]

* Crea una carpeta en tu disco duro para tus proyectos.
* Desde la terminal, navega a esa carpeta y ejecuta:
`ng new nombre-de-tu-proyecto` [[07:56](http://www.youtube.com/watch?v=TE5LzcSyKWg&t=476)].
* Responde a las preguntas del asistente:
* *¿Deseas Routing?* Sí.
* *¿Estilos?* CSS (u otro de tu preferencia) [[08:22](http://www.youtube.com/watch?v=TE5LzcSyKWg&t=502)].



### 5. Ejecución del Proyecto [[09:44](http://www.youtube.com/watch?v=TE5LzcSyKWg&t=584)]

* Abre la carpeta del proyecto en **Visual Studio Code**.
* Abre una terminal integrada y ejecuta:
`ng serve -o` [[10:09](http://www.youtube.com/watch?v=TE5LzcSyKWg&t=609)].
* El flag `-o` hace que la aplicación se abra automáticamente en tu navegador predeterminado una vez que termine de compilar.

**Resultado:** Verás la página de bienvenida de Angular ejecutándose en `http://localhost:4200`.