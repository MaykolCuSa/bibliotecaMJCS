# PRUEBA TÉCNICA de GOOGLE para PROGRAMADORES Junior

En este video, Brais Moure resuelve un ejercicio de lógica y algoritmos propuesto en procesos de selección de Google, enfocado en encontrar combinaciones de números que sumen un valor objetivo.

### El Reto: "Las Sumas"

* **Consigna:** Crear una función que reciba una lista de números enteros positivos y un valor objetivo (*target*).
* **Objetivo:** Encontrar todas las combinaciones únicas de esos números cuya suma sea igual al objetivo.
* **Reglas:** * Cada elemento de la lista original solo puede usarse una vez por combinación.
* Pueden existir números repetidos en la lista inicial.
* Si no hay combinaciones, devolver una lista vacía.



### Estrategia de Resolución: Backtracking [[08:08](http://www.youtube.com/watch?v=G0ga_YVQOaw&t=488)]

La clave para resolver este problema de forma eficiente y profesional es utilizar **Backtracking** (vuelta atrás), una técnica algorítmica para encontrar soluciones en problemas con restricciones complejas.

1. **Ordenamiento Inicial [[18:24](http://www.youtube.com/watch?v=G0ga_YVQOaw&t=1104)]:** Lo primero es ordenar la lista de números. Esto facilita enormemente la identificación de duplicados y permite detener la búsqueda antes si nos pasamos del valor objetivo.
2. **Recursividad [[12:10](http://www.youtube.com/watch?v=G0ga_YVQOaw&t=730)]:** Se crea una función interna que se llama a sí misma para ir probando los números uno a uno.
3. **Proceso de Resta [[08:29](http://www.youtube.com/watch?v=G0ga_YVQOaw&t=509)]:** En lugar de sumar hacia adelante, la lógica aplicada es restar el número actual al objetivo. Si el resultado llega exactamente a **0**, hemos encontrado una combinación válida.
4. **Gestión de Duplicados [[30:27](http://www.youtube.com/watch?v=G0ga_YVQOaw&t=1827)]:** Para evitar resultados repetidos (especialmente cuando hay números iguales en la lista original), se añade una validación que salta el número actual si es igual al anterior dentro del mismo nivel de búsqueda.
5. **Copia Superficial (Shallow Copy) [[38:16](http://www.youtube.com/watch?v=G0ga_YVQOaw&t=2296)]:** Un punto técnico crítico en Python es guardar una copia de la combinación encontrada en lugar de la referencia a la lista, ya que de lo contrario, al seguir la recursividad y "limpiar" la lista (hacer `pop`), los resultados guardados se borrarían.

### Conclusión [[42:50](http://www.youtube.com/watch?v=G0ga_YVQOaw&t=2570)]

Brais destaca que, aunque el ejercicio asusta al principio, se resuelve en unas **17-30 líneas de código**. Lo importante no es saberse la solución de memoria, sino entender el mecanismo del *backtracking*, que es una herramienta fundamental para cualquier programador Junior que aspire a empresas tecnológicas de alto nivel.