# Jetpack Compose Cómo Diseñar y Personalizar

En este tutorial se explica cómo utilizar el componente **Scaffold** para implementar una barra superior profesional (`TopAppBar`) de forma rápida y sencilla.

### 1. Configuración Inicial [[00:54](http://www.youtube.com/watch?v=5ouP5boScYg&t=54)]

* El instructor añade la dependencia de navegación en el archivo `build.gradle` del módulo:
`implementation "androidx.navigation:navigation-compose:2.5.0"` (versión de referencia del video) [[01:48](http://www.youtube.com/watch?v=5ouP5boScYg&t=108)].
* Se crea una nueva **Empty Compose Activity** llamada `ScaffoldActivity`.

### 2. Uso del componente Scaffold [[03:32](http://www.youtube.com/watch?v=5ouP5boScYg&t=212)]

* El **Scaffold** es un contenedor que proporciona una estructura básica para pantallas siguiendo las guías de Material Design.
* Se utiliza una variable de estado llamada `scaffoldState` usando `rememberScaffoldState()` para que la pantalla recuerde su estado (como si el menú lateral está abierto o cerrado) durante las recomposiciones [[03:50](http://www.youtube.com/watch?v=5ouP5boScYg&t=230)].

### 3. Anatomía del TopAppBar [[04:17](http://www.youtube.com/watch?v=5ouP5boScYg&t=257)]

La barra superior se divide en tres secciones principales que se pasan como parámetros al componente `TopAppBar`:

* **navigationIcon [[05:33](http://www.youtube.com/watch?v=5ouP5boScYg&t=333)]:** Es el icono que aparece a la izquierda. En el ejemplo, se coloca un `IconButton` con el icono de menú (`Icons.Filled.Menu`).
* **title [[06:14](http://www.youtube.com/watch?v=5ouP5boScYg&t=374)]:** Es el texto central o título de la aplicación. Se define simplemente con un componente `Text`.
* **actions [[06:30](http://www.youtube.com/watch?v=5ouP5boScYg&t=390)]:** Son los iconos que aparecen a la derecha. El instructor añade tres botones de acción: Favorito (`favorite`), Buscar (`search`) y Más opciones (`more_vert`). Se recomienda no saturar esta sección con más de tres iconos para mantener una buena estética [[08:36](http://www.youtube.com/watch?v=5ouP5boScYg&t=516)].

### 4. Ventajas frente a XML [[08:44](http://www.youtube.com/watch?v=5ouP5boScYg&t=524)]

* El instructor destaca que en el sistema antiguo de vistas (XML), crear una barra personalizada requería archivos separados, menús inflados y mucho más código, mientras que en Jetpack Compose se logra en pocas líneas de código dentro del mismo archivo.

**Resultado:** Una barra de herramientas funcional con iconos interactivos y un título, lista para integrarse con el resto de la navegación de la aplicación.