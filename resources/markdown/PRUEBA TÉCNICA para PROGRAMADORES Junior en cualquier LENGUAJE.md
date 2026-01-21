# PRUEBA TÉCNICA para PROGRAMADORES Junior en cualquier LENGUAJE

En este tutorial, Brais Moure resuelve un reto técnico basado en la creación de un **Tetris simplificado**, enfocado en evaluar la lógica de programación mediante la manipulación de matrices y coordenadas.

### El Reto: "Variante de Tetris"

* **Consigna:** Crear un tablero de 10x10. El símbolo blanco representa espacios vacíos y el negro forma la pieza.
* **Funcionalidad:** Implementar la lógica para mover la pieza hacia abajo, derecha, izquierda y rotarla 90°, controlando los límites para no salirse de la pantalla.
* **Interfaz:** Basada en terminal (texto), sin necesidad de gráficos complejos.

### Estrategia y Resolución paso a paso:

1. **Representación del Tablero [[04:43](http://www.youtube.com/watch?v=3UCZltG8iCY&t=283)]:**
* Se utiliza una **matriz bidimensional** (una lista de listas). Cada elemento de la matriz representa un "píxel" del tablero, accesible mediante coordenadas de fila e índice.


2. **Impresión de la Pantalla [[07:23](http://www.youtube.com/watch?v=3UCZltG8iCY&t=443)]:**
* Se crea una función para recorrer la matriz y mostrarla de forma legible en la terminal. Se utiliza `join` para concatenar los símbolos y formar las líneas del tablero [[08:57](http://www.youtube.com/watch?v=3UCZltG8iCY&t=537)].


3. **Lógica de Movimiento [[10:50](http://www.youtube.com/watch?v=3UCZltG8iCY&t=650)]:**
* Se define una función de movimiento que recibe la acción deseada (abajo, derecha, izquierda, rotar).
* **Desplazamiento:** Moverse hacia abajo implica sumar 1 al índice de la fila; a la derecha, sumar 1 a la columna; y a la izquierda, restar 1 [[17:16](http://www.youtube.com/watch?v=3UCZltG8iCY&t=1036)].
* **Nueva Pantalla:** Por cada movimiento, se genera una nueva "pantalla en blanco" y se posiciona la pieza en las nuevas coordenadas calculadas, retornando este nuevo estado [[23:01](http://www.youtube.com/watch?v=3UCZltG8iCY&t=1381)].


4. **Control de Límites (Colisiones con el borde) [[29:17](http://www.youtube.com/watch?v=3UCZltG8iCY&t=1757)]:**
* Se implementan validaciones para evitar que los índices de fila o columna sean menores que 0 o mayores que 9. Si el movimiento es inválido, la función retorna la pantalla original sin cambios [[31:54](http://www.youtube.com/watch?v=3UCZltG8iCY&t=1914)].


5. **Rotación de la Pieza (Lo más complejo) [[33:15](http://www.youtube.com/watch?v=3UCZltG8iCY&t=1995)]:**
* Se definen cuatro estados de rotación. Cada estado tiene un patrón de coordenadas relativas que dictan cómo deben girar los cuatro bloques de la pieza en el sentido de las agujas del reloj [[41:53](http://www.youtube.com/watch?v=3UCZltG8iCY&t=2513)].


6. **Interactividad con el Teclado [[48:47](http://www.youtube.com/watch?v=3UCZltG8iCY&t=2927)]:**
* Se utiliza la librería `keyboard` para capturar las pulsaciones del usuario en tiempo real dentro de un bucle `while True` [[49:32](http://www.youtube.com/watch?v=3UCZltG8iCY&t=2972)].
* **Nota técnica:** En sistemas como macOS, ejecutar scripts que leen el teclado requiere permisos de administrador (`sudo`) [[53:06](http://www.youtube.com/watch?v=3UCZltG8iCY&t=3186)].



### Conclusión [[54:37](http://www.youtube.com/watch?v=3UCZltG8iCY&t=3277)]

Brais destaca que este ejercicio no trata de conocer un lenguaje específico, sino de entender cómo **gestionar estados y coordenadas**. Resolver esta lógica es la base para construir un juego de Tetris completo y una excelente práctica para entrevistas técnicas de nivel Junior.