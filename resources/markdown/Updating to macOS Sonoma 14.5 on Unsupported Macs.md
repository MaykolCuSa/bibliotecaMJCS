# Updating to macOS Sonoma 14.5 on Unsupported Macs

Este tutorial detalla el proceso para actualizar a macOS Sonoma 14.5 en equipos Mac que ya no cuentan con soporte oficial de Apple, utilizando la herramienta **OpenCore Legacy Patcher (OCLP)**.

### Noticias Importantes y Compatibilidad

* **Soporte ampliado:** Gracias a las últimas versiones de OCLP, los Mac fabricados entre **2008 y 2012** con tarjetas gráficas "non-metal" ya pueden actualizarse a Sonoma 14.4 y versiones superiores.
* **Dispositivos probados:** El autor realizó con éxito la actualización en una **MacBook Pro de 2013**.

### Proceso de Actualización Paso a Paso

1. **Actualizar OpenCore Legacy Patcher:** Antes de actualizar el sistema operativo, abre la aplicación OCLP y descarga e instala la versión más reciente.
2. **Instalar en Disco y Parches de Raíz:**
* Haz clic en **"Install to disk"**, selecciona tu unidad principal y la partición EFI.
* Aplica los parches de volumen de raíz (**Root Patches**) y reinicia el equipo. Este proceso inicial toma aproximadamente 4 minutos.


3. **Descarga de macOS 14.5:**
* Ve a *Ajustes del Sistema > General > Actualización de Software*.
* Ten paciencia: la descarga es grande (reinstala casi todo el sistema para asegurar la compatibilidad) y puede tardar cerca de 14 minutos.
* **Resolución de errores:** Si aparece un mensaje indicando que "las actualizaciones han cambiado", el autor recomienda forzar la salida de Ajustes del Sistema y volver a intentarlo.


4. **Reinicio y Post-Instalación:**
* El Mac se reiniciará varias veces (hasta 4 veces en unos 16 minutos).
* Al iniciar por primera vez, es normal que el fondo de pantalla sea negro o la interfaz se vea pequeña.
* OCLP mostrará un mensaje para instalar los **Post-install Root Patches**. Acéptalo y reinicia una última vez.



### Resultados y Notas Finales

* **Rendimiento:** Tras la actualización, funciones como AirDrop y la grabación de pantalla funcionaron sin problemas.
* **Observación técnica:** El autor notó que OCLP seguía pidiendo actualizarse a pesar de haberlo hecho previamente, pero esto no afectó el funcionamiento general de macOS 14.5 en su MacBook Pro de 2013.