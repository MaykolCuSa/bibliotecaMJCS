# XMPP Tutorial The Friendly Introduction

Este tutorial introduce los conceptos fundamentales de **XMPP** (Extensible Messaging and Presence Protocol), un estándar abierto para mensajería instantánea y datos en tiempo real.

### 1. ¿Qué es XMPP? [[01:12](http://www.youtube.com/watch?v=6YhMOFS04kA&t=72)]

* **Extensible:** Gracias a que utiliza XML, el protocolo puede ser ampliado para realizar funciones para las que no fue diseñado originalmente (como el IoT).
* **Messaging:** Permite el intercambio de mensajes entre dispositivos (PC, móviles, o incluso tostadoras conectadas) [[00:27](http://www.youtube.com/watch?v=6YhMOFS04kA&t=27)].
* **Presence:** Gestiona el estado de conexión de los usuarios (en línea, desconectado) y las suscripciones de amistad [[01:50](http://www.youtube.com/watch?v=6YhMOFS04kA&t=110)].

### 2. Funcionamiento Técnico (XML y Streams) [[02:13](http://www.youtube.com/watch?v=6YhMOFS04kA&t=133)]

* XMPP funciona intercambiando etiquetas XML entre un cliente y un servidor.
* Cuando un cliente se conecta, se abre una "tubería" o **XML Stream** a través de la cual fluyen los datos de forma bidireccional [[03:06](http://www.youtube.com/watch?v=6YhMOFS04kA&t=186)].
* Las unidades básicas de comunicación se llaman **Stanzas** [[03:50](http://www.youtube.com/watch?v=6YhMOFS04kA&t=230)].

### 3. Los 3 tipos de Stanzas [[03:57](http://www.youtube.com/watch?v=6YhMOFS04kA&t=237)]

1. **Message:** Se utiliza para enviar el contenido de los chats [[04:33](http://www.youtube.com/watch?v=6YhMOFS04kA&t=273)].
2. **Presence:** Notifica cambios de estado y maneja la visibilidad entre contactos [[04:59](http://www.youtube.com/watch?v=6YhMOFS04kA&t=299)].
3. **IQ (Info/Query):** Funciona como un mecanismo de solicitud-respuesta para configurar ajustes en el servidor o recuperar información específica [[05:07](http://www.youtube.com/watch?v=6YhMOFS04kA&t=307)].

### 4. Características y Herramientas [[05:25](http://www.youtube.com/watch?v=6YhMOFS04kA&t=325)]

* **Smack:** Es una librería de código abierto para Java y Android que implementa el protocolo XMPP, ideal para construir aplicaciones de chat [[05:35](http://www.youtube.com/watch?v=6YhMOFS04kA&t=335)].
* **Jabber:** Es el nombre original por el cual mucha gente todavía conoce a la red de mensajería XMPP [[07:01](http://www.youtube.com/watch?v=6YhMOFS04kA&t=421)].
* **Descentralización:** A diferencia de otros servicios, XMPP no requiere que todos usen el mismo servidor. Usuarios en diferentes servidores pueden comunicarse entre sí, similar al correo electrónico [[07:47](http://www.youtube.com/watch?v=6YhMOFS04kA&t=467)].

**Resumen:** XMPP es un protocolo potente y flexible, basado en XML, que permite la comunicación descentralizada y en tiempo real entre múltiples dispositivos y redes.