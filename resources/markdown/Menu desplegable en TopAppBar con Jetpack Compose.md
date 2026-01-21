# Menu desplegable en TopAppBar con Jetpack Compose

Este tutorial explica cómo añadir interactividad a la barra superior (`TopAppBar`), creando un menú de opciones y haciendo que el título cambie dinámicamente según la navegación.

### 1. Añadir botones a la TopAppBar [[00:20](http://www.youtube.com/watch?v=dxBiEXvwSDk&t=20)]

* Para agregar botones a la barra superior, se utiliza el parámetro **`actions`** dentro del componente `TopAppBar`.
* Dentro de `actions`, puedes incluir varios `IconButton` con iconos estándar de Jetpack Compose (como buscar, compartir, etc.) [[00:41](http://www.youtube.com/watch?v=dxBiEXvwSDk&t=41)].

### 2. Crear el Menú Desplegable (DropdownMenu) [[01:31](http://www.youtube.com/watch?v=dxBiEXvwSDk&t=91)]

* Se utiliza un botón de opciones (visualizado con tres puntos verticales), que en Compose se identifica como `Icons.Default.MoreVert`.
* El componente principal es **`DropdownMenu`**, que contiene varios **`DropdownMenuItem`**. Cada ítem puede personalizarse con texto e iconos [[01:56](http://www.youtube.com/watch?v=dxBiEXvwSDk&t=116)].
* Puedes ajustar el diseño del menú, como su ancho, utilizando un `Modifier.width()` [[02:47](http://www.youtube.com/watch?v=dxBiEXvwSDk&t=167)].

### 3. Controlar la Visibilidad del Menú [[03:47](http://www.youtube.com/watch?v=dxBiEXvwSDk&t=227)]

* Se declara una variable de estado (ej: `showMenu`) usando `remember { mutableStateOf(false) }`. Esta variable activa la **recomposición** cuando cambia su valor.
* **Lógica de apertura:** El parámetro `expanded` del `DropdownMenu` toma el valor de `showMenu`. Al hacer clic en el botón de opciones, el valor de `showMenu` se alterna entre verdadero y falso [[04:15](http://www.youtube.com/watch?v=dxBiEXvwSDk&t=255)].
* **Cierre automático:** Para que el menú se cierre al hacer clic fuera de él, se debe configurar el evento `onDismissRequest` para que cambie el valor de `showMenu` a falso [[04:33](http://www.youtube.com/watch?v=dxBiEXvwSDk&t=273)].

### 4. Título Dinámico según la Navegación [[04:52](http://www.youtube.com/watch?v=dxBiEXvwSDk&t=292)]

* El video muestra cómo hacer que el texto del `title` de la `TopAppBar` cambie automáticamente.
* Se utiliza el **`navController`** para extraer la ruta de navegación actual.
* Se crea una lógica que recorre la lista de destinos de la app; cuando la ruta actual coincide con una de la lista, se asigna el nombre correspondiente a una variable (ej: `myTitle`), actualizando así el encabezado de la barra superior [[05:53](http://www.youtube.com/watch?v=dxBiEXvwSDk&t=353)].

**Resultado:** Una barra de herramientas profesional con un menú funcional y títulos que se adaptan a la pantalla en la que se encuentra el usuario.