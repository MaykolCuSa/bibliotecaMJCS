# Integrar la pasarela de pago Stripe

A continuación, los puntos clave de la integración:

### 1. Configuración Inicial y Sandbox [[07:55](http://www.youtube.com/watch?v=gOWCCkUq2nc&t=475)]

* **Registro:** Es necesario crear una cuenta en Stripe (gratuita).
* **Entorno de pruebas (Sandbox):** Stripe permite trabajar en un modo de prueba para realizar transacciones ficticias sin usar dinero real, utilizando claves API específicas de prueba (`Secret key` y `Publishable key`) [[09:38](http://www.youtube.com/watch?v=gOWCCkUq2nc&t=578)].
* **Seguridad:** El autor recomienda usar variables de entorno (`.env`) para proteger la clave secreta y no exponerla en el código fuente [[19:24](http://www.youtube.com/watch?v=gOWCCkUq2nc&t=1164)].

### 2. Elementos de Stripe (Stripe Elements) [[22:11](http://www.youtube.com/watch?v=gOWCCkUq2nc&t=1331)]

* Son componentes de interfaz ya preparados por Stripe para solicitar datos de tarjeta de forma segura. Esto garantiza que la información sensible nunca pase directamente por tu servidor, cumpliendo así con normativas de seguridad automáticamente [[13:53](http://www.youtube.com/watch?v=gOWCCkUq2nc&t=833)].

### 3. Flujo de Pago Paso a Paso [[24:10](http://www.youtube.com/watch?v=gOWCCkUq2nc&t=1450)]

* **Creación de Método de Pago:** El usuario introduce sus datos y Stripe devuelve un identificador único (`payment_method_id`). Para pruebas, Stripe ofrece números de tarjeta ficticios (como los de Visa o Mastercard) [[25:20](http://www.youtube.com/watch?v=gOWCCkUq2nc&t=1520)].
* **Intento de Pago (Payment Intent):** Se define la cantidad a cobrar. **Importante:** Stripe trabaja en la unidad mínima de la divisa (céntimos), por lo que para cobrar $5.00 se debe enviar el valor `500` [[34:47](http://www.youtube.com/watch?v=gOWCCkUq2nc&t=2087)].
* **Confirmación:** Al enviar el `amount`, la `currency` (divisa) y el ID del método de pago, se completa la transacción [[35:46](http://www.youtube.com/watch?v=gOWCCkUq2nc&t=2146)].

### 4. Gestión de Clientes y Usuarios [[42:26](http://www.youtube.com/watch?v=gOWCCkUq2nc&t=2546)]

* Se explica cómo crear un **Customer** (Cliente) en Stripe asociándole un nombre y un correo electrónico [[43:08](http://www.youtube.com/watch?v=gOWCCkUq2nc&t=2588)].
* Una vez creado el cliente, se le puede **vincular un método de pago** permanente. Esto permite realizar cobros recurrentes o compras en un solo clic en el futuro [[45:15](http://www.youtube.com/watch?v=gOWCCkUq2nc&t=2715)].

### 5. Catálogo de Productos y Precios [[49:36](http://www.youtube.com/watch?v=gOWCCkUq2nc&t=2976)]

* En lugar de meter precios fijos en el código, es mejor usar el catálogo de Stripe.
* Al crear un producto en el dashboard de Stripe, este genera un `product_id` [[52:27](http://www.youtube.com/watch?v=gOWCCkUq2nc&t=3147)].
* El sistema puede recuperar dinámicamente el precio y la divisa desde Stripe para realizar el cobro, permitiendo actualizar precios desde el panel de control sin tocar el código [[01:00:26](http://www.youtube.com/watch?v=gOWCCkUq2nc&t=3626)].

### 6. Metadatos y Trazabilidad [[01:02:28](http://www.youtube.com/watch?v=gOWCCkUq2nc&t=3748)]

* El autor enseña a usar **metadata** para añadir información extra a un pago (como el ID de un pedido interno), lo que facilita la conciliación de datos entre tu base de datos y Stripe [[01:03:44](http://www.youtube.com/watch?v=gOWCCkUq2nc&t=3824)].

**Conclusión:** Integrar Stripe es el estándar de la industria por su capacidad de manejar cientos de divisas y métodos de pago locales con una infraestructura robusta y segura. El video forma parte de una iniciativa de "Lógica Aplicada" para resolver problemas reales de programación.