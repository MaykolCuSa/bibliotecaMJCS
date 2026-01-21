# LISTA de TAREAS con JAVASCRIPT

En este tutorial, Luisina explica paso a paso cómo crear una aplicación de lista de tareas (*To-Do List*) desde cero, integrando HTML, CSS y JavaScript, y finaliza mostrando cómo subir el proyecto a GitHub.

### 1. Maquetado HTML y Estilos CSS [[05:39](http://www.youtube.com/watch?v=6YMDmZwfaSc&t=339)]

* **Estructura HTML:** Se crea un campo de entrada (`input`) para escribir la tarea, un botón para agregarla y una lista no ordenada (`ul`) que inicialmente está vacía.
* **Diseño CSS:** Se aplica una fuente más moderna (Arial), se centra el contenido y se añaden márgenes para que la interfaz no se vea plana. También se elimina el punto por defecto de los elementos de la lista (`list-style-type: none`) [[33:30](http://www.youtube.com/watch?v=6YMDmZwfaSc&t=2010)].

### 2. Lógica con JavaScript (Manejo del DOM) [[15:50](http://www.youtube.com/watch?v=6YMDmZwfaSc&t=950)]

La función principal es **`agregarTarea()`**, que realiza lo siguiente:

* **Captura de datos:** Obtiene el texto escrito en el `input` usando `document.getElementById('nuevaTarea').value` [[18:24](http://www.youtube.com/watch?v=6YMDmZwfaSc&t=1104)].
* **Validación:** Comprueba que el campo no esté vacío antes de continuar [[19:54](http://www.youtube.com/watch?v=6YMDmZwfaSc&t=1194)].
* **Creación de elementos:** Utiliza `document.createElement('li')` para generar un nuevo ítem de lista y le asigna el texto de la tarea.
* **Botón Eliminar:** Por cada tarea, se crea un botón de "Eliminar". Se le asigna un evento `onclick` que utiliza el método `.remove()` para borrar esa tarea específica del DOM cuando el usuario lo decida [[23:51](http://www.youtube.com/watch?v=6YMDmZwfaSc&t=1431)].
* **Anidación:** Se usa `appendChild` para meter el botón dentro del ítem de la lista, y luego el ítem dentro de la lista principal [[27:05](http://www.youtube.com/watch?v=6YMDmZwfaSc&t=1625)].
* **Limpieza:** Al finalizar, borra el contenido del cuadro de texto para permitir escribir una nueva tarea [[29:43](http://www.youtube.com/watch?v=6YMDmZwfaSc&t=1783)].

### 3. Subida a GitHub [[35:58](http://www.youtube.com/watch?v=6YMDmZwfaSc&t=2158)]

Luisina muestra cómo subir el proyecto mediante la consola de comandos (Git Bash):

1. **`git init`**: Inicializa el repositorio local.
2. **`git add .`**: Agrega todos los archivos al área de preparación (*stage*).
3. **`git commit -m "mensaje"`**: Confirma los cambios.
4. **`git remote add origin [URL]`**: Conecta el repositorio local con el remoto en GitHub [[39:25](http://www.youtube.com/watch?v=6YMDmZwfaSc&t=2365)].
5. **`git push -u origin master`**: Sube los archivos a la nube.

**Resultado final:** Una aplicación funcional donde puedes añadir tareas, visualizarlas en una lista organizada y eliminarlas al completarlas, todo guardado profesionalmente en un repositorio de GitHub.