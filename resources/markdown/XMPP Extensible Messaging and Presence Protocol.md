# XMPP Extensible Messaging and Presence Protocol

### 1. ¿Qué es XMPP? [[00:36](http://www.youtube.com/watch?v=92egt5-UDwo&t=36)]

Aunque comúnmente se asocia solo con el chat, XMPP es un **protocolo general para el intercambio de datos en tiempo real** entre cualquier número de entidades en red.

* **Estándares:** El núcleo del protocolo está estandarizado por la **IETF** (Internet Engineering Task Force), mientras que las extensiones son mantenidas por la **XSF** (XMPP Standards Foundation).
* **Origen:** Surgió a finales de los 90 bajo el nombre de **Jabber** [[01:42](http://www.youtube.com/watch?v=92egt5-UDwo&t=102)].
* **Federación:** Al igual que el correo electrónico, es un sistema federado; no necesitas estar en el mismo servidor que tu contacto para comunicarte con él [[03:40](http://www.youtube.com/watch?v=92egt5-UDwo&t=220)].

### 2. El Identificador: JID [[04:25](http://www.youtube.com/watch?v=92egt5-UDwo&t=265)]

XMPP utiliza una dirección llamada **JID** (Jabber ID) que se compone de tres partes:

* **Local Part:** El nombre de la cuenta (ej. `viola`).
* **Domain Part:** El servidor donde reside la cuenta (ej. `shakespeare.lit`).
* **Resource Part:** Permite identificar un cliente específico del mismo usuario (ej. `/desktop`, `/mobile`), lo que permite direccionar mensajes a un dispositivo único [[05:51](http://www.youtube.com/watch?v=92egt5-UDwo&t=351)].

### 3. Las 3 Primitivas Core (Stanzas) [[10:45](http://www.youtube.com/watch?v=92egt5-UDwo&t=645)]

Toda la comunicación en XMPP se envuelve en tres tipos de etiquetas XML llamadas "Stanzas":

1. **Message:** Comunicación uno a uno, estilo "dispara y olvida". Se usa para chats, alertas o logs [[11:17](http://www.youtube.com/watch?v=92egt5-UDwo&t=677)].
2. **IQ (Info/Query):** Funciona como un mecanismo de solicitud-respuesta. Es ideal para consultas de información o configuraciones que requieren confirmación [[12:43](http://www.youtube.com/watch?v=92egt5-UDwo&t=763)].
3. **Presence:** Sistema de publicación-suscripción ("pub-sub") básico. Informa si alguien está en línea, ocupado, o qué música está escuchando [[13:45](http://www.youtube.com/watch?v=92egt5-UDwo&t=825)].

### 4. XMPP en Dispositivos Móviles [[19:09](http://www.youtube.com/watch?v=92egt5-UDwo&t=1149)]

Existe el mito de que XMPP consume mucha batería, pero el protocolo moderno es muy eficiente gracias a extensiones como:

* **CSI (Client State Indication):** Indica al servidor cuando la app está en segundo plano para que deje de enviar datos no críticos (como notificaciones de "escribiendo") [[20:38](http://www.youtube.com/watch?v=92egt5-UDwo&t=1238)].
* **Stream Management:** Permite reanudar la sesión rápidamente si la conexión se cae, sin tener que autenticarse de nuevo [[22:38](http://www.youtube.com/watch?v=92egt5-UDwo&t=1358)].

### 5. ¿Quién usa XMPP? [[23:42](http://www.youtube.com/watch?v=92egt5-UDwo&t=1422)]

El ecosistema es muy diverso y no siempre es visible para el usuario final:

* **Nintendo Switch:** Usa XMPP para notificaciones push y presencia de amigos [[14:20](http://www.youtube.com/watch?v=92egt5-UDwo&t=860)].
* **WhatsApp:** Es una modificación de XMPP (aunque no federada) [[24:00](http://www.youtube.com/watch?v=92egt5-UDwo&t=1440)].
* **Juegos:** Es el estándar para el chat dentro de juegos como *Warface* y otros títulos de consola.
* **Otras apps:** Zoom (para el chat), Grinder y Jitsi (para señalización de video) utilizan XMPP bajo el capó.

**Conclusión:** XMPP es un protocolo maduro, con librerías en casi todos los lenguajes, que ofrece una base sólida para cualquier servicio que requiera intercambio de datos asíncrono y en tiempo real.