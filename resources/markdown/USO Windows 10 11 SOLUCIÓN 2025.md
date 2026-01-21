# USO Windows 10 11 SOLUCIÓN 2025

En este tutorial se explican varios métodos paso a paso para reducir el consumo excesivo de procesador en Windows, especialmente útil en equipos con recursos limitados.

### 1. Programas de Inicio y Segundo Plano [[01:21](http://www.youtube.com/watch?v=PzjM9-ZnZ-M&t=81)]

* **Inicio:** Abre el Administrador de Tareas (`Ctrl + Shift + Esc`) y en la pestaña **Inicio**, deshabilita todos los programas excepto el antivirus [[01:35](http://www.youtube.com/watch?v=PzjM9-ZnZ-M&t=95)].
* **Segundo Plano:** Ve a *Configuración > Privacidad > Aplicaciones en segundo plano* y desactiva las que no necesites. En Windows 11, esto se hace individualmente en *Aplicaciones > Aplicaciones instaladas > Opciones avanzadas* [[02:11](http://www.youtube.com/watch?v=PzjM9-ZnZ-M&t=131)].

### 2. Limitar Windows Defender [[03:21](http://www.youtube.com/watch?v=PzjM9-ZnZ-M&t=201)]

* El antivirus de Windows puede consumir hasta el 50% de la CPU. Para limitarlo:
* Usa `Windows + R` y escribe `gpedit.msc`.
* Ve a *Configuración de equipo > Plantillas administrativas > Componentes de Windows > Antivirus de Microsoft Defender > Detección*.
* Abre **Especificar el porcentaje máximo de uso de CPU** y cámbialo de 50% a **25%** [[04:31](http://www.youtube.com/watch?v=PzjM9-ZnZ-M&t=271)].

### 3. Modificación del Registro (TimeBroker) [[04:57](http://www.youtube.com/watch?v=PzjM9-ZnZ-M&t=297)]

* Un error en el servicio de notificaciones puede elevar el consumo de CPU.
* Presiona `Windows + R`, escribe `regedit` y navega hasta:
`HKEY_LOCAL_MACHINE\SYSTEM\CurrentControlSet\Services\TimeBrokerSvc`
* Busca el archivo **Start**, dale doble clic y cambia su valor de **3** a **4** [[05:42](http://www.youtube.com/watch?v=PzjM9-ZnZ-M&t=342)].

### 4. Deshabilitar Servicios de Windows [[06:06](http://www.youtube.com/watch?v=PzjM9-ZnZ-M&t=366)]

* Presiona `Windows + R` y escribe `services.msc`. Busca y detén los siguientes servicios, cambiando su tipo de inicio a **Deshabilitado**:
* **Windows Search:** Indexa búsquedas, lo cual consume mucha CPU constantemente [[06:29](http://www.youtube.com/watch?v=PzjM9-ZnZ-M&t=389)].
* **Windows Update:** Evita que el sistema busque actualizaciones automáticamente en momentos inoportunos [[07:05](http://www.youtube.com/watch?v=PzjM9-ZnZ-M&t=425)].



### 5. Opciones de Energía [[07:48](http://www.youtube.com/watch?v=PzjM9-ZnZ-M&t=468)]

* Ve al *Panel de Control > Hardware y sonido > Opciones de energía*.
* Asegúrate de seleccionar el plan **Equilibrado**. Evita el modo de "Alto rendimiento" si tu procesador se calienta o se satura demasiado rápido [[08:01](http://www.youtube.com/watch?v=PzjM9-ZnZ-M&t=481)].

**Recomendación final:** Se aconseja reiniciar el equipo después de aplicar cada cambio importante para verificar cuál de ellos soluciona el problema en tu caso específico.