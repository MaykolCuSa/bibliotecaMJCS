# Laravel Crud Tutorial with Upload File

Este video es la primera parte de una serie dedicada a realizar un CRUD completo (Crear, Leer, Actualizar y Eliminar) en Laravel 5.8, incluyendo la subida de archivos. En esta introducción se cubre la configuración inicial del entorno.

### 1. Instalación de Laravel 5.8 [[01:28](http://www.youtube.com/watch?v=3Dt34Tb2QIA&t=88)]

* Para descargar la versión 5.8 de Laravel, se utiliza **Composer** desde la línea de comandos.
* El comando estándar para crear el proyecto es: `composer create-project --prefer-dist laravel/laravel:5.8 nombre_del_proyecto`.

### 2. Configuración de la Base de Datos [[02:14](http://www.youtube.com/watch?v=3Dt34Tb2QIA&t=134)]

* Se debe configurar la conexión en dos lugares:
* El archivo **`config/database.php`**: definiendo host, nombre de la base de datos, usuario y contraseña [[02:29](http://www.youtube.com/watch?v=3Dt34Tb2QIA&t=149)].
* El archivo **`.env`** (en la raíz del proyecto): donde se establecen los mismos parámetros de conexión MySQL de forma más directa [[02:54](http://www.youtube.com/watch?v=3Dt34Tb2QIA&t=174)].



### 3. Migración y Creación de la Tabla [[03:17](http://www.youtube.com/watch?v=3Dt34Tb2QIA&t=197)]

* Se genera un archivo de migración para crear la tabla `cruds` mediante la terminal.
* En el archivo de migración (dentro de `database/migrations`), se definen los campos de la tabla:
* `first_name` (string).
* `last_name` (string).
* `image` (string) para guardar la ruta de la foto [[04:28](http://www.youtube.com/watch?v=3Dt34Tb2QIA&t=268)].


* Finalmente, se ejecuta el comando `php artisan migrate` para crear físicamente la tabla en la base de datos [[04:58](http://www.youtube.com/watch?v=3Dt34Tb2QIA&t=298)].

### 4. Creación del Modelo [[05:20](http://www.youtube.com/watch?v=3Dt34Tb2QIA&t=320)]

* Se crea el modelo `Crud` mediante el comando `php artisan make:model Crud`.
* Dentro del modelo (`app/Crud.php`), se define la propiedad **`$fillable`**, que es un arreglo con los nombres de las columnas que se pueden llenar masivamente (`first_name`, `last_name`, `image`) [[05:41](http://www.youtube.com/watch?v=3Dt34Tb2QIA&t=341)].

### 5. Creación del Controlador [[05:58](http://www.youtube.com/watch?v=3Dt34Tb2QIA&t=358)]

* Se genera el controlador con recursos mediante: `php artisan make:controller CrudsController --resource`.
* La bandera `--resource` es muy importante porque genera automáticamente los métodos necesarios para el CRUD: `index`, `create`, `store`, `show`, `edit`, `update` y `destroy` [[06:42](http://www.youtube.com/watch?v=3Dt34Tb2QIA&t=402)].

**Resumen de la Parte 1:** Al finalizar estos pasos, ya tienes el esqueleto de la aplicación listo con la base de datos conectada, la tabla creada y los archivos de lógica (Modelo y Controlador) preparados para empezar a programar las funciones en los siguientes videos.