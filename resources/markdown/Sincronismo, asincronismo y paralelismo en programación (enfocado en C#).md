# Sincronismo, asincronismo y paralelismo en programación (enfocado en C#)

### Conceptos Clave

* **El Problema (Código Síncrono/Bloqueante):** Ocurre cuando el código espera a que una tarea termine antes de pasar a la siguiente. Es como un cocinero que se queda mirando la comida mientras se cocina sin hacer nada más [[00:25](http://www.youtube.com/watch?v=YcRfwpJKysE&t=25)]. Esto congela la interfaz y desperdicia recursos.
* **Asincronismo:** Permite que el "hilo" principal quede libre para hacer otras cosas mientras espera que termine una operación lenta externa (como leer una base de datos o llamar a una API) [[01:35](http://www.youtube.com/watch?v=YcRfwpJKysE&t=95)].
* *Ideal para:* Operaciones de Entrada/Salida (I/O Bound) como solicitudes HTTP o lectura de archivos.


* **Paralelismo:** Utiliza múltiples núcleos del procesador para ejecutar varias tareas exactamente al mismo tiempo [[01:56](http://www.youtube.com/watch?v=YcRfwpJKysE&t=116)].
* *Ideal para:* Operaciones intensivas de CPU (CPU Bound) como cálculos complejos.



### Demostración Práctica

El autor muestra una aplicación con diferentes botones para comparar el rendimiento [[02:41](http://www.youtube.com/watch?v=YcRfwpJKysE&t=161)]:

1. **Síncrono:** La aplicación se congela totalmente hasta terminar todas las tareas.
2. **Asíncrono:** La aplicación **no** se congela (la interfaz responde), pero tarda lo mismo que el modo síncrono porque las tareas se hacen una tras otra (secuencialmente), solo que sin bloquear el hilo.
3. **Paralelo:** Es mucho más rápido porque ejecuta todas las tareas a la vez en diferentes hilos.

### Reglas y Buenas Prácticas (C#)

Para implementar esto correctamente, el video recomienda [[08:17](http://www.youtube.com/watch?v=YcRfwpJKysE&t=497)]:

* **Palabras clave:** Usa `async` en la declaración del método y `await` al llamar a la función asíncrona.
* **Tipos de retorno:** Los métodos asíncronos deben devolver siempre `Task` o `Task<T>`.
* **Evita `async void`:** Solo úsalo en manejadores de eventos (como clics de botones), ya que en otros casos pierde el contexto de errores.
* **No confundir:** Envolver código síncrono dentro de otro hilo (ej. `Task.Run`) no lo hace asíncrono, lo hace paralelo (consume un hilo extra) [[09:10](http://www.youtube.com/watch?v=YcRfwpJKysE&t=550)].

**Conclusión:** Usa **asincronismo** para operaciones externas (APIs, BD) y **paralelismo** cuando necesites dividir trabajo pesado de CPU en varios hilos [[09:31](http://www.youtube.com/watch?v=YcRfwpJKysE&t=571)].