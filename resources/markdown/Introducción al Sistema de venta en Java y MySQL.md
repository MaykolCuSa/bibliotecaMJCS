# Introducción al Sistema de venta en Java y MySQL

Este video sirve como presentación y demostración de las funcionalidades de un sistema de ventas desarrollado íntegramente con **Java** y **MySQL**. A lo largo de la serie, el autor enseña cómo construir este software desde el primer paso.

### Funcionalidades principales demostradas:

1. **Seguridad y Acceso [[00:11](http://www.youtube.com/watch?v=IiOYjdzH_TM&t=11)]:**
* Cuenta con un formulario de inicio de sesión (*Login*) que valida las credenciales contra la base de datos MySQL antes de permitir el acceso al panel principal.


2. **Gestión de Entidades (CRUD) [[00:37](http://www.youtube.com/watch?v=IiOYjdzH_TM&t=37)]:**
* **Clientes:** Permite registrar, editar, eliminar y listar clientes. Incluye validaciones de entrada, como permitir únicamente números en el campo de DNI [[00:50](http://www.youtube.com/watch?v=IiOYjdzH_TM&t=50)].
* **Proveedores:** Gestión completa de los proveedores de la empresa [[01:57](http://www.youtube.com/watch?v=IiOYjdzH_TM&t=117)].
* **Productos:** Control de inventario con funciones de autocompletado en los campos de búsqueda [[02:16](http://www.youtube.com/watch?v=IiOYjdzH_TM&t=136)].


3. **Módulo de Ventas y Facturación [[03:20](http://www.youtube.com/watch?v=IiOYjdzH_TM&t=200)]:**
* **Control de Stock:** El sistema valida automáticamente si hay existencias suficientes antes de procesar una venta. Si se intenta vender más de lo que hay en inventario, muestra un mensaje de error [[03:39](http://www.youtube.com/watch?v=IiOYjdzH_TM&t=219)].
* **Generación de PDF:** Una vez finalizada la venta, el sistema genera automáticamente un recibo en formato PDF con los datos de la empresa, el cliente, los productos y el total a pagar [[04:29](http://www.youtube.com/watch?v=IiOYjdzH_TM&t=269)].
* **Historial:** Se mantiene un registro de todas las ventas realizadas, permitiendo reimprimir o visualizar los PDFs en cualquier momento [[04:57](http://www.youtube.com/watch?v=IiOYjdzH_TM&t=297)].


4. **Reportes y Exportación [[02:29](http://www.youtube.com/watch?v=IiOYjdzH_TM&t=149)]:**
* **Excel:** Los datos de los productos se pueden exportar rápidamente a una hoja de cálculo de Excel con un solo clic [[02:36](http://www.youtube.com/watch?v=IiOYjdzH_TM&t=156)].
* **Estadísticas Gráficas:** El sistema incluye reportes visuales (gráficos de torta y de barras) para analizar los ingresos diarios o por rangos de fecha específicos [[05:43](http://www.youtube.com/watch?v=IiOYjdzH_TM&t=343)].


5. **Configuración de Empresa [[03:00](http://www.youtube.com/watch?v=IiOYjdzH_TM&t=180)]:**
* Permite actualizar los datos del negocio (nombre, dirección, etc.), los cuales se reflejarán automáticamente en todos los documentos impresos generados por el sistema.



Este video introductorio establece las bases de lo que se aprenderá a programar en el resto del curso, cubriendo tanto la lógica de negocio como la integración con bases de datos y herramientas externas.