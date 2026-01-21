# Socket.io Chat App Using Websockets

Este tutorial muestra cómo construir una aplicación de chat en tiempo real utilizando **Node.js**, **Express** y **Socket.io**. A continuación, se detallan los pasos clave y conceptos explicados:

### 1. Conceptos Básicos de Socket.io [[00:00](http://www.youtube.com/watch?v=tHbCkikFfDE&t=0)]

* **Comunicación bidireccional:** Socket.io permite que el servidor y el cliente se comuniquen en ambos sentidos en tiempo real a través de sockets TCP.
* **Eventos:** El servidor emite eventos y los clientes conectados los escuchan, y viceversa. Se pueden enviar objetos JSON serializables (cadenas, números, booleanos).

### 2. Configuración del Servidor (Node.js y Express) [[03:37](http://www.youtube.com/watch?v=tHbCkikFfDE&t=217)]

* Se utiliza `npm init` para crear el `package.json` y se instalan las dependencias `express` y `socket.io` [[03:12](http://www.youtube.com/watch?v=tHbCkikFfDE&t=192)].
* En `server.js`, se inicializa el servidor HTTP y se vincula Socket.io:
```javascript
const io = require('socket.io').listen(server);

```


* Se crean dos arreglos para gestionar los estados: uno para los usuarios (`users`) y otro para las conexiones activas (`connections`) [[05:01](http://www.youtube.com/watch?v=tHbCkikFfDE&t=301)].

### 3. Gestión de Conexiones [[07:10](http://www.youtube.com/watch?v=tHbCkikFfDE&t=430)]

* Se utiliza el evento `connection` para detectar cuándo un usuario entra al chat.
* Se implementa el evento `disconnect` para eliminar al usuario de la lista de conexiones y actualizar el conteo en la consola cada vez que alguien cierra la pestaña [[08:32](http://www.youtube.com/watch?v=tHbCkikFfDE&t=512)].

### 4. Interfaz de Usuario (HTML/CSS) [[10:06](http://www.youtube.com/watch?v=tHbCkikFfDE&t=606)]

* Se usa **Bootstrap** para el diseño: una barra lateral para usuarios en línea y un área principal para los mensajes.
* El chat está oculto por defecto (`display: none`) hasta que el usuario ingresa un nombre de usuario [[22:45](http://www.youtube.com/watch?v=tHbCkikFfDE&t=1365)].

### 5. Lógica de Mensajería en Tiempo Real [[16:49](http://www.youtube.com/watch?v=tHbCkikFfDE&t=1009)]

* **Enviar mensaje:** El cliente emite un evento `send message` con el contenido del texto.
* **Procesar en el servidor:** El servidor escucha `send message` y emite un nuevo evento `new message` a **todos** los clientes conectados (`io.sockets.emit`) [[17:20](http://www.youtube.com/watch?v=tHbCkikFfDE&t=1040)].
* **Mostrar en el cliente:** Cada cliente escucha `new message` y añade dinámicamente el texto al área de chat usando jQuery [[20:44](http://www.youtube.com/watch?v=tHbCkikFfDE&t=1244)].

### 6. Gestión de Usuarios y Nombres [[22:08](http://www.youtube.com/watch?v=tHbCkikFfDE&t=1328)]

* Se añade un formulario inicial para capturar el `username`.
* Al "loguearse", el cliente emite `new user`. El servidor guarda ese nombre en el socket (`socket.username`) y lo añade al arreglo de usuarios.
* Se crea la función `updateUsernames()` para que todos los clientes vean la lista actualizada de quién está conectado en la barra lateral [[28:21](http://www.youtube.com/watch?v=tHbCkikFfDE&t=1701)].

**Resultado final:** Una aplicación de chat funcional donde múltiples usuarios pueden ingresar un alias, ver quién más está conectado y enviarse mensajes instantáneamente sin recargar la página [[35:05](http://www.youtube.com/watch?v=tHbCkikFfDE&t=2105)].