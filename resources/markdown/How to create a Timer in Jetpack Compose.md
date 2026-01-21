# How to create a Timer in Jetpack Compose

En este tutorial se explica cómo implementar un cronómetro funcional con botones de inicio, pausa y reinicio utilizando **Jetpack Compose**.

### 1. Variables de Estado [[00:30](http://www.youtube.com/watch?v=i19EHAe4y_o&t=30)]

Para gestionar el cronómetro, se utilizan variables de estado que permiten a Compose reaccionar a los cambios:

* **`time`**: Un valor de tipo `Long` que almacena el tiempo transcurrido en milisegundos.
* **`isRunning`**: Un booleano que rastrea si el cronómetro está activo o pausado [[00:51](http://www.youtube.com/watch?v=i19EHAe4y_o&t=51)].
* **`startTime`**: Almacena el momento exacto en que se inició el cronómetro.

### 2. Formateo del Tiempo [[02:03](http://www.youtube.com/watch?v=i19EHAe4y_o&t=123)]

Se crea una función llamada `formatTime` que toma los milisegundos y los convierte a un formato de cadena legible (**HH:MM:SS**). Esta función calcula las horas, minutos y segundos por separado para devolver el texto formateado [[02:29](http://www.youtube.com/watch?v=i19EHAe4y_o&t=149)].

### 3. Interfaz de Usuario (UI) [[01:37](http://www.youtube.com/watch?v=i19EHAe4y_o&t=97)]

* **Column**: Se usa para organizar los elementos verticalmente.
* **Text**: Muestra el tiempo formateado llamando a la función creada anteriormente [[03:09](http://www.youtube.com/watch?v=i19EHAe4y_o&t=189)].
* **Row**: Contiene los botones alineados horizontalmente [[04:00](http://www.youtube.com/watch?v=i19EHAe4y_o&t=240)].
* **Botón Start/Pause**: Un solo botón que cambia su texto y funcionalidad dinámicamente según la variable `isRunning` [[04:51](http://www.youtube.com/watch?v=i19EHAe4y_o&t=291)].
* **Botón Reset**: Pone el tiempo a cero y detiene el cronómetro (`isRunning = false`) [[05:14](http://www.youtube.com/watch?v=i19EHAe4y_o&t=314)].

### 4. Lógica con `LaunchedEffect` [[05:44](http://www.youtube.com/watch?v=i19EHAe4y_o&t=344)]

Esta es la parte fundamental del cronómetro. Se utiliza el bloque **`LaunchedEffect`** vinculado a la variable `isRunning`.

* Si `isRunning` es verdadero, se inicia una **corrutina** que utiliza un bucle para incrementar el valor de `time` cada segundo (o el intervalo deseado).
* Se utiliza `delay(1000L)` para pausar la ejecución de la corrutina durante un segundo antes de la siguiente actualización, simulando el paso del tiempo real.

**Resultado:** Al presionar "Start", el cronómetro comienza a avanzar; al presionar "Pause", se detiene manteniendo el valor actual; y al presionar "Reset", vuelve a 00:00:00 [[06:23](http://www.youtube.com/watch?v=i19EHAe4y_o&t=383)].