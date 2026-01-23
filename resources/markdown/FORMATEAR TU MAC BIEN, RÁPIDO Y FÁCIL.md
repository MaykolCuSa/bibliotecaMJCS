# Guía completa para formatear y reinstalar macOS: restauración de fábrica en Mac Intel y Apple Silicon

Tutorial paso a paso para realizar un formateo completo de tu Mac, eliminando todos los datos personales y reinstalando macOS desde cero. Incluye métodos específicos para Macs con procesador Intel y chips Apple Silicon (M1, M2, M3, M4), preparación del sistema, acceso al modo de recuperación y proceso completo de borrado e instalación.

## Introducción

Formatear un Mac significa restaurarlo a su estado de fábrica, eliminando todos los archivos personales, aplicaciones instaladas, configuraciones y cuentas de usuario. Este proceso es útil cuando:

- Vas a vender o regalar tu Mac
- El sistema tiene problemas graves de rendimiento
- Quieres empezar desde cero con una instalación limpia
- Deseas cambiar de macOS o realizar una instalación limpia de actualización

**Importante:** Este proceso es irreversible y borrará absolutamente todo el contenido del disco. Asegúrate de tener respaldos antes de continuar.

---

## Preparación antes de formatear

### Respaldo de datos críticos

Antes de iniciar el formateo, debes respaldar toda la información importante:

**Time Machine (respaldo completo):**
1. Conecta un disco externo con suficiente espacio
2. Ve a Preferencias del Sistema > Time Machine
3. Selecciona el disco de respaldo
4. Haz clic en "Respaldar ahora"
5. Espera a que se complete el respaldo

**Respaldo manual selectivo:**
- Documentos importantes (carpeta Documentos, Escritorio, Descargas)
- Fotos (biblioteca de Fotos, iCloud Photos)
- Música (biblioteca de iTunes/Música)
- Marcadores del navegador y contraseñas
- Configuraciones de aplicaciones importantes
- Archivos de proyectos activos

**iCloud y servicios en la nube:**
- Verifica que tus datos estén sincronizados en iCloud
- Cierra sesión en iCloud antes de formatear (opcional, pero recomendado)
- Asegúrate de tener acceso a tu ID de Apple

### Requisitos del sistema

Antes de comenzar, asegúrate de cumplir con estos requisitos:

- **Conexión a Internet:** Necesaria para descargar e instalar macOS
- **Alimentación eléctrica:** Si es un MacBook, conéctalo a la corriente durante todo el proceso
- **Tiempo disponible:** El proceso puede tardar entre 30 minutos y 2 horas dependiendo de:
  - Velocidad de tu conexión a Internet
  - Modelo de Mac (los más antiguos son más lentos)
  - Versión de macOS a instalar
  
### Cerrar sesión en servicios

Para evitar problemas con "Buscar mi Mac" y bloqueo de activación:

**Cerrar sesión en iCloud:**
1. Ve a Preferencias del Sistema > ID de Apple
2. Haz clic en "Cerrar sesión"
3. Elige si deseas mantener una copia de tus datos en el Mac (se borrarán de todos modos)
4. Introduce tu contraseña de ID de Apple

**Desautorizar iTunes:**
1. Abre iTunes o Música
2. Ve a Cuenta > Autorizaciones > Desautorizar este ordenador
3. Introduce tu ID de Apple y contraseña

**Salir de otras cuentas:**
- iMessage (Mensajes > Preferencias > iMessage > Cerrar sesión)
- FaceTime (FaceTime > Preferencias > Cerrar sesión)

---

## Acceso al modo de recuperación

El modo de recuperación es un entorno especial de macOS que permite reinstalar el sistema operativo, borrar el disco y realizar tareas de mantenimiento. El método de acceso varía según el tipo de procesador.

### Mac con chip Apple Silicon (M1, M2, M3, M4)

Para acceder al modo de recuperación en Macs con chips Apple:

1. **Apagar completamente el Mac:**
   - Ve al menú Apple () > Apagar
   - Espera a que se apague completamente

2. **Mantener pulsado el botón de encendido:**
   - Presiona y mantén pulsado el botón de encendido
   - No lo sueltes hasta que aparezca el mensaje "Cargando opciones de inicio"
   - Verás aparecer el icono de opciones y un engranaje

3. **Seleccionar opciones:**
   - Suelta el botón cuando aparezca "Opciones"
   - Haz clic en "Continuar"
   - Si se solicita, selecciona un usuario administrador e introduce su contraseña

### Mac con procesador Intel

Para acceder al modo de recuperación en Macs Intel:

1. **Apagar el Mac:**
   - Ve al menú Apple () > Apagar
   - Espera a que se apague por completo

2. **Iniciar en modo de recuperación:**
   - Presiona el botón de encendido
   - **Inmediatamente** presiona y mantén pulsadas las teclas `Comando (⌘) + R`
   - Mantén ambas teclas presionadas hasta que:
     - Aparezca el logo de Apple
     - O veas una barra de progreso girando

3. **Esperar la carga:**
   - Se mostrará la ventana de Utilidades de macOS
   - Puede tardar unos minutos en cargar

### Combinaciones de teclas alternativas para Intel

Dependiendo de qué versión de macOS quieras instalar:

```
Comando + R          → Reinstala la versión de macOS instalada
Opción + Comando + R → Actualiza a la versión más reciente compatible
Mayús + Opción + Comando + R → Instala la versión que venía de fábrica
```

---

## Proceso de formateo y borrado

Una vez en el modo de recuperación, verás la ventana de **Utilidades de macOS** con varias opciones.

### Borrar el disco con Utilidad de Discos

Es crucial borrar el disco **antes** de reinstalar para asegurar una instalación completamente limpia:

1. **Abrir Utilidad de Discos:**
   - En la ventana de Utilidades de macOS
   - Selecciona "Utilidad de Discos"
   - Haz clic en "Continuar"

2. **Seleccionar el disco a borrar:**
   - En la barra lateral izquierda, haz clic en "Ver"
   - Selecciona "Mostrar todos los dispositivos"
   - Selecciona el disco físico principal (generalmente llamado "Disco de Apple SSD" o similar)
   - **No selecciones** solo el volumen (Macintosh HD), sino el disco completo arriba de él

3. **Borrar el disco:**
   - Haz clic en el botón "Borrar" en la parte superior
   - Configura los siguientes parámetros:
   
   ```
   Nombre: Macintosh HD
   Formato: APFS (para macOS 10.13 o posterior)
           Mac OS Plus (Journaled) (para versiones anteriores)
   Esquema: Mapa de particiones GUID
   ```

4. **Confirmar el borrado:**
   - Haz clic en "Borrar"
   - Confirma la acción (este proceso es irreversible)
   - Espera a que se complete el proceso (generalmente toma menos de 1 minuto)

5. **Cerrar Utilidad de Discos:**
   - Una vez completado, haz clic en "Listo"
   - Ve a Utilidad de Discos > Salir de Utilidad de Discos
   - Volverás a la ventana de Utilidades de macOS

### Consideraciones de seguridad del borrado

**Para Macs con Apple Silicon (M1/M2/M3/M4):**
- El borrado APFS es instantáneo y seguro por defecto
- Los datos se cifran por hardware y la clave se destruye al borrar

**Para Macs Intel con SSD:**
- El borrado rápido es suficiente en SSD modernos
- Los SSD no requieren múltiples pasadas de borrado

**Para Macs Intel con disco duro (HDD):**
- Si necesitas mayor seguridad, puedes usar "Opciones de seguridad" en Utilidad de Discos
- Selecciona el número de pasadas (1, 3 o 7 pasadas de sobrescritura)
- Esto puede tardar varias horas dependiendo del tamaño del disco

---

## Reinstalación de macOS

Después de borrar el disco, procede con la reinstalación:

### Iniciar la reinstalación

1. **Seleccionar reinstalar macOS:**
   - En la ventana de Utilidades de macOS
   - Haz clic en "Reinstalar macOS [Versión]"
   - Haz clic en "Continuar"

2. **Aceptar términos y condiciones:**
   - Lee los términos de licencia
   - Haz clic en "Aceptar"

3. **Seleccionar el disco de destino:**
   - Elige el disco que acabas de borrar (Macintosh HD)
   - Haz clic en "Instalar"

### Proceso de descarga e instalación

El proceso se divide en varias etapas:

**Etapa 1: Descarga (15-45 minutos)**
- macOS se descarga desde los servidores de Apple
- Verás una barra de progreso con el tiempo estimado
- La velocidad depende de tu conexión a Internet

**Etapa 2: Preparación (5-10 minutos)**
- El sistema verifica y prepara los archivos de instalación
- No interrumpas este proceso

**Etapa 3: Instalación (10-30 minutos)**
- macOS se instala en el disco
- El Mac puede reiniciarse varias veces
- La pantalla puede quedarse en negro brevemente (es normal)

**Etapa 4: Configuración (5-15 minutos)**
- Primera configuración del sistema
- Se crean archivos del sistema necesarios

**Tiempo total estimado:** Entre 30 minutos y 2 horas (dependiendo de conexión y hardware)

### Qué hacer durante la instalación

- **No apagues** el Mac
- **No cierres** la tapa del MacBook
- **Mantén** la conexión a Internet estable
- **Deja** el Mac conectado a la corriente
- Sé paciente: los tiempos estimados pueden variar

---

## Configuración inicial post-instalación

Después de que la instalación se complete, el Mac se reiniciará automáticamente y verás el **Asistente de Configuración**:

### Pasos del asistente de configuración

1. **Selección de país/región:**
   - Elige tu país o región
   - Esto configura formatos de fecha, hora y teclado

2. **Configuración de Wi-Fi:**
   - Selecciona tu red Wi-Fi
   - Introduce la contraseña si es necesaria

3. **Migración de datos:**
   - Elige "No transferir ninguna información ahora" (si quieres empezar desde cero)
   - O selecciona "De una copia de seguridad de Time Machine" (para restaurar)
   - O "Desde una Mac, copia de seguridad de Time Machine o disco de inicio"

4. **ID de Apple:**
   - Introduce tu ID de Apple y contraseña
   - O haz clic en "Configurar después" para omitir este paso

5. **Términos y condiciones:**
   - Lee y acepta los términos y condiciones de macOS

6. **Crear cuenta de usuario:**
   - Introduce tu nombre completo
   - Crea un nombre de usuario
   - Introduce una contraseña segura
   - Añade una pista de contraseña (opcional)

7. **Configuración de servicios:**
   - Servicios de localización
   - Análisis y mejoras
   - Tiempo de uso de pantalla
   - Siri
   - FileVault (cifrado de disco completo - recomendado)

8. **Aspecto:**
   - Elige entre modo claro, oscuro o automático

Una vez completados estos pasos, verás el escritorio de macOS limpio y listo para usar.

---

## Opciones adicionales y solución de problemas

### Si no puedes acceder al modo de recuperación

**Mac Apple Silicon:**
- Asegúrate de mantener presionado el botón por suficiente tiempo (8-10 segundos)
- Prueba apagar y encender manteniendo presionado desde el inicio

**Mac Intel:**
- Prueba con las combinaciones alternativas (Opción + Comando + R)
- Verifica que el teclado esté funcionando correctamente
- Si usas teclado externo, prueba con el teclado integrado (en portátiles)

### Si la instalación falla o se interrumpe

1. Reinicia el Mac y vuelve a entrar en modo de recuperación
2. Verifica tu conexión a Internet
3. Intenta con recuperación por Internet (Opción + Comando + R en Intel)
4. Si el problema persiste, puede ser un problema de hardware

### Instalar una versión específica de macOS

Para instalar una versión diferente a la que se ofrece por defecto:

**Opción 1: Usar diferentes combinaciones de teclas (Intel):**
```
Comando + R          → Última versión instalada
Opción + Comando + R → Última versión compatible
Mayús + Opción + Comando + R → Versión de fábrica original
```

**Opción 2: Descargar instalador desde App Store:**
1. Descarga el instalador de macOS deseado desde App Store
2. Crea un USB booteable con el instalador
3. Inicia desde el USB (manteniendo Opción al encender)

### Crear USB booteable de macOS

Si prefieres tener un instalador físico:

```bash
# Ejemplo con macOS Ventura en USB llamado "MyVolume"
sudo /Applications/Install\ macOS\ Ventura.app/Contents/Resources/createinstallmedia \
--volume /Volumes/MyVolume

# Para otros sistemas, reemplaza "Ventura" con:
# Sonoma, Monterey, Big Sur, Catalina, Mojave, etc.
```

**Requisitos del USB:**
- Capacidad mínima: 16 GB
- Formato: Mac OS Plus (Journaled) o MS-DOS (FAT)

---

## Verificaciones post-formateo

Después de completar la instalación, verifica que todo funcione correctamente:

### Verificación del sistema

**Comprobar actualizaciones:**
1. Ve a Preferencias del Sistema > Actualización de software
2. Instala todas las actualizaciones disponibles
3. Reinicia si es necesario

**Verificar funcionamiento básico:**
- Wi-Fi y conexiones de red
- Bluetooth
- Puertos USB y Thunderbolt
- Pantalla (brillo, resolución)
- Audio (altavoces, micrófono)
- Cámara FaceTime
- Trackpad y teclado

**Ejecutar Apple Diagnostics (opcional):**
1. Apaga el Mac
2. Mantén presionada la tecla `D` al encender
3. Sigue las instrucciones en pantalla
4. El sistema ejecutará pruebas de hardware

### Restaurar datos (si aplica)

Si hiciste respaldo con Time Machine:

1. Durante la configuración inicial, selecciona "Desde Time Machine"
2. O usa el Asistente de Migración posteriormente:
   - Aplicaciones > Utilidades > Asistente de Migración
   - Selecciona tu disco de Time Machine
   - Elige qué datos restaurar

Si tienes respaldo manual:
- Copia tus archivos desde el disco externo
- Reinstala las aplicaciones necesarias
- Reconfigura preferencias manualmente

---

## Comandos útiles de Terminal

Algunos comandos que pueden ser útiles durante el proceso:

```bash
# Ver información del sistema
system_profiler SPSoftwareDataType

# Ver modelo del Mac
sysctl hw.model

# Ver espacio en disco
diskutil list

# Ver información de red
ifconfig

# Limpiar caché de DNS (si hay problemas de conexión)
sudo dscacheutil -flushcache; sudo killall -HUP mDNSResponder

# Ver versión de macOS instalada
sw_vers
```

---

## Preguntas frecuentes

**¿Pierdo mi licencia de macOS al formatear?**
No. macOS es gratuito y está vinculado al hardware, no necesitas licencia.

**¿Puedo formatear sin Internet?**
No para reinstalar, necesitas conexión para descargar macOS. Solo el borrado del disco no requiere Internet.

**¿Cuánto espacio libre tendré después?**
Depende de la versión de macOS:
- macOS Ventura/Sonoma: ~15-20 GB utilizados
- macOS Big Sur/Monterey: ~12-15 GB utilizados
- macOS Catalina o anterior: ~8-12 GB utilizados

**¿Se puede recuperar los datos después de formatear?**
En Macs modernos con APFS y cifrado por hardware (Apple Silicon), la recuperación es prácticamente imposible. En Macs Intel antiguos con HDD, existen herramientas de recuperación pero no son 100% efectivas después de un borrado seguro.

**¿El formateo soluciona problemas de hardware?**
No. El formateo solo soluciona problemas de software. Si el Mac tiene problemas físicos (batería, pantalla, etc.), el formateo no los solucionará.

**¿Necesito desactivar FileVault antes de formatear?**
No es necesario. El proceso de borrado elimina todo, incluido el cifrado de FileVault.

---

## Recomendaciones finales

**Antes de vender o regalar tu Mac:**
1. Haz respaldo completo de tus datos
2. Cierra sesión en iCloud
3. Desautoriza iTunes
4. Formatea y reinstala macOS
5. **No configures** el sistema (déjalo en la pantalla del asistente de configuración)
6. Limpia físicamente el equipo

**Para mantener el rendimiento:**
- Realiza formateos cada 2-3 años si notas lentitud
- Mantén actualizaciones de macOS al día
- Usa Time Machine regularmente para respaldos
- Considera SSD si tienes HDD antiguo

**Seguridad de datos:**
- Nunca vendas un Mac sin formatearlo
- Si contiene datos sensibles, usa borrado seguro (múltiples pasadas en HDD)
- En Apple Silicon y SSD, un borrado estándar es suficiente por el cifrado por hardware

---

**Fecha:** 01-2025
**Referencia:** [Formatear tu Mac bien, rápido y fácil](https://www.youtube.com/watch?v=f7JXhPssBP8)