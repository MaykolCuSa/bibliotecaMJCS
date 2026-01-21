# Programar directamente en contenedores de Docker

### Puntos clave del video:

* **Aislamiento de Dependencias:** Los contenedores Docker permiten separar las dependencias de tu proyecto de manera más profunda que los ambientes virtuales tradicionales, abarcando incluso componentes del sistema operativo.
* **Desarrollo en Tiempo Real (Volume Mapping):** Para sincronizar los cambios entre tu editor (como VS Code) y el contenedor, se utiliza el **Volume Mapping**. Esto permite que cualquier cambio que realices en tu código se refleje instantáneamente dentro del contenedor Docker.
* **Plugins Recomendados para VS Code:** El autor sugiere dos extensiones fundamentales para facilitar el desarrollo con Docker:
1. **Dev Containers**: Permite abrir cualquier carpeta o repositorio dentro de un contenedor Docker.
2. **Docker**: Facilita la creación, gestión y despliegue de aplicaciones en contenedores.



En el ejemplo del video, se utiliza una aplicación sencilla con **Flask** donde se define la imagen del contenedor y sus requerimientos en archivos como `Dockerfile` y `requirements.txt`.