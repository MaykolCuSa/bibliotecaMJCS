# Laravel utilizando Docker

### Pasos para la instalación:

* **Preparación del entorno**:
* Asegúrate de tener **Docker Desktop** instalado y ejecutándose en tu PC.
* Crea una carpeta nueva en tu escritorio (por ejemplo, llamada "laravel") donde se almacenará tu proyecto.


* **Configuración del archivo Docker Compose**:
* Descarga la imagen oficial de Laravel desde una librería verificada de Docker (como la de Bitnami).
* Crea un archivo de texto vacío dentro de tu carpeta de proyecto y pega el contenido del archivo de configuración descargado.
* Renombra el archivo exactamente como `docker-compose.yml`, asegurándote de que la extensión sea `.yml` y no `.txt`.


* **Ejecución del contenedor**:
* Abre una terminal dentro de la carpeta del proyecto y ejecuta el comando `docker-compose up`.
* Docker descargará automáticamente las imágenes necesarias, como **Laravel** y **MariaDB** (base de datos).
* Una vez que el proceso finalice, el servidor estará corriendo en el puerto **8000**. Puedes verificarlo abriendo `localhost:8000` en tu navegador.



### Gestión del proyecto:

* **Uso de comandos PHP y Artisan**:
* Dado que PHP no está instalado localmente, no puedes ejecutar comandos directamente. Debes utilizar un prefijo específico proporcionado por la imagen de Docker para "puentear" los comandos hacia el contenedor.
* Por ejemplo, para ejecutar migraciones, utiliza el prefijo seguido de `php artisan migrate`.


* **Gestión de paquetes**:
* De la misma manera, puedes ejecutar comandos de Node.js como `npm install` o `npm run dev` anteponiendo el comando de Docker correspondiente para que se ejecute dentro del entorno virtualizado.



**Ventaja principal**: Una vez descargadas las imágenes la primera vez, crear un segundo proyecto es casi instantáneo ya que Docker reutiliza las imágenes locales de Laravel y MariaDB.