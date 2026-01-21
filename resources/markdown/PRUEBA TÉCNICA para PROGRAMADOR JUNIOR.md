# PRUEBA TÉCNICA para PROGRAMADOR JUNIOR

En este video, Héctor resuelve cinco problemas clásicos de entrevistas técnicas para programadores Junior utilizando **C# (.NET)**, aunque enfatiza que la lógica es aplicable a cualquier lenguaje de programación.

### 1. Invertir una cadena de texto [[01:11](http://www.youtube.com/watch?v=dhhVqVsfNww&t=71)]

* **Enfoque Clásico:** Realizar un bucle `for` invertido, empezando desde el último índice de la cadena (`length - 1`) hasta el cero, concatenando cada carácter en una nueva variable [[02:25](http://www.youtube.com/watch?v=dhhVqVsfNww&t=145)].
* **Enfoque de Lenguaje:** Utilizar herramientas propias del framework, como convertir el String a un array de caracteres (`ToCharArray`), usar el método `Array.Reverse` y luego crear un nuevo String a partir del resultado [[03:34](http://www.youtube.com/watch?v=dhhVqVsfNww&t=214)].

### 2. Contar repeticiones de un carácter [[05:25](http://www.youtube.com/watch?v=dhhVqVsfNww&t=325)]

* **Forma Imperativa:** Utilizar un bucle `foreach` para recorrer la cadena e incrementar un contador cada vez que el carácter actual coincida con el buscado [[06:55](http://www.youtube.com/watch?v=dhhVqVsfNww&t=415)].
* **Forma Declarativa (LINQ):** Usar el método `.Where()` para filtrar los caracteres que coinciden y luego `.Count()` para obtener el total en una sola línea de código [[07:50](http://www.youtube.com/watch?v=dhhVqVsfNww&t=470)].

### 3. Distancia de Hamming [[09:15](http://www.youtube.com/watch?v=dhhVqVsfNww&t=555)]

* Este problema consiste en comparar dos cadenas de igual longitud y contar en cuántas posiciones los caracteres son diferentes.
* **Lógica:** Primero se valida que ambas cadenas midan lo mismo. Luego, se recorren con un `for` y se suma al contador cada vez que `texto1[i] != texto2[i]` [[10:33](http://www.youtube.com/watch?v=dhhVqVsfNww&t=633)].

### 4. Contador de palabras y limpieza de texto [[11:13](http://www.youtube.com/watch?v=dhhVqVsfNww&t=673)]

* **Básico:** Usar el método `.Split(' ')` para separar el texto por espacios y contar el tamaño del array resultante.
* **Problemas Reales:** El autor advierte sobre espacios extras al inicio, al final o entre palabras.
* **Solución Profesional:** * Usar `.Trim()` para limpiar los extremos [[13:14](http://www.youtube.com/watch?v=dhhVqVsfNww&t=794)].
* Utilizar **Expresiones Regulares (Regex)** para reemplazar múltiples espacios consecutivos por uno solo (`\s+`) antes de hacer el split, asegurando un conteo exacto [[15:20](http://www.youtube.com/watch?v=dhhVqVsfNww&t=920)].



### 5. Contar números en una cadena [[17:41](http://www.youtube.com/watch?v=dhhVqVsfNww&t=1061)]

* El objetivo es identificar cuántos dígitos individuales hay en un texto alfanumérico.
* **Solución con Regex:** Definir un patrón para buscar dígitos (`[0-9]`). Utilizar el método `Regex.Matches()` para obtener una colección de todas las coincidencias encontradas y simplemente devolver su conteo (`.Count`) [[18:28](http://www.youtube.com/watch?v=dhhVqVsfNww&t=1108)].

Héctor concluye que conocer las herramientas nativas de tu lenguaje (como Regex o LINQ) te da puntos extra en una entrevista, ya que demuestra que dominas la tecnología y sabes escribir código eficiente.