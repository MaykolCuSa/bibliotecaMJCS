# VMware Workstation Pro 17.6: Error al instalar y Solución

El video aborda un problema específico que ocurre al intentar instalar la versión 17.6 de VMware Workstation Pro, donde el instalador falla o muestra un error relacionado con la falta de archivos necesarios.

### El Problema

Al ejecutar el instalador descargado directamente desde la web de Broadcom, muchos usuarios se encuentran con que el proceso no finaliza o arroja un mensaje de error indicando que faltan componentes (frecuentemente archivos `.msi`) para completar la instalación o actualización.

### La Solución Paso a Paso

El autor propone un método para extraer manualmente los archivos de instalación y forzar la ejecución correcta:

1. **Obtener el instalador oficial:** Se debe descargar el archivo `.exe` desde el portal de soporte de Broadcom.
2. **Extracción manual [[01:20](http://www.youtube.com/watch?v=yLBany2cW2A&t=80)]:** En lugar de simplemente hacer doble clic, se recomienda abrir una terminal o usar un comando para extraer el contenido del ejecutable. El autor muestra cómo utilizar el comando `/extract` seguido de una ruta de carpeta temporal.
3. **Localizar el archivo MSI [[02:45](http://www.youtube.com/watch?v=yLBany2cW2A&t=165)]:** Una vez extraído el contenido, dentro de la carpeta seleccionada aparecerá un archivo llamado `VMware Workstation.msi`.
4. **Instalación forzada [[03:15](http://www.youtube.com/watch?v=yLBany2cW2A&t=195)]:** Ejecutar directamente este archivo `.msi` suele saltarse las comprobaciones fallidas del instalador `.exe` principal y permite completar la instalación sin errores de archivos faltantes.
5. **Limpieza de versiones previas [[04:10](http://www.youtube.com/watch?v=yLBany2cW2A&t=250)]:** Si el error persiste, se aconseja desinstalar cualquier versión anterior de VMware y limpiar las carpetas de programa en `C:\Program Files (x86)\VMware` antes de intentar la instalación con el archivo MSI extraído.

**Resultado:** Siguiendo estos pasos, se logra instalar la versión 17.6 de forma limpia, evitando el bucle de error que presentan las descargas recientes del portal de Broadcom.