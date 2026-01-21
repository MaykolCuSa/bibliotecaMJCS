# NAVIGATION COMPONENT Navega en Android de forma eficiente

Este video es el primero de una serie dedicada a dominar el **Navigation Component** de Android, explicando desde la configuración inicial hasta el paso seguro de argumentos.

### 1. Configuración Inicial y Gradle [[01:47](http://www.youtube.com/watch?v=1N6xmCHZexo&t=107)]

* Aris utiliza la versión más reciente de Android Studio (Giraffe) y configura el proyecto con **Kotlin DSL** (archivos `.gradle.kts`).
* **Dependencias:** Se añaden las librerías de `navigation-fragment-ktx` y `navigation-ui-ktx`.
* Se muestra un truco útil: definir una variable para la versión de navegación (`nav_version`) para asegurar que todas las librerías relacionadas usen la misma versión y evitar conflictos [[03:39](http://www.youtube.com/watch?v=1N6xmCHZexo&t=219)].

### 2. Creación de Fragments y Colores [[04:30](http://www.youtube.com/watch?v=1N6xmCHZexo&t=270)]

* Se crean tres fragments básicos (`FirstFragment`, `SecondFragment`, `ThirdFragment`).
* Aris limpia el código autogenerado de los fragments para dejarlos "en blanco" y les asigna colores de fondo distintos (Rojo, Azul, Verde) en sus respectivos XML para diferenciar las pantallas durante la navegación.

### 3. El Grafo de Navegación (Navigation Graph) [[08:18](http://www.youtube.com/watch?v=1N6xmCHZexo&t=498)]

* Es un archivo XML (`nav_graph.xml`) que actúa como un mapa visual de todas las pantallas de la app.
* **Vistas:** Permite arrastrar los fragments, definir cuál es el destino inicial (marcado con una casita) y establecer las rutas entre ellos.
* **Organización:** Menciona que en apps grandes se pueden usar "Nested Graphs" (grafos anidados) para agrupar pantallas relacionadas [[12:03](http://www.youtube.com/watch?v=1N6xmCHZexo&t=723)].

### 4. Fragment Container View [[14:17](http://www.youtube.com/watch?v=1N6xmCHZexo&t=857)]

* En el `activity_main.xml`, se sustituye el contenido por un `FragmentContainerView`.
* Este componente es el "host" o contenedor donde se irán intercambiando los fragments según el grafo definido.
* Se debe configurar el atributo `app:navGraph` apuntando al archivo creado anteriormente.

### 5. Acciones y Navegación [[18:11](http://www.youtube.com/watch?v=1N6xmCHZexo&t=1091)]

* La navegación se realiza a través de **Actions** (flechas en el grafo).
* Para navegar desde el código, se obtiene el `NavController` y se llama a `Maps()`, pasando el ID de la acción:
```kotlin
findNavController().navigate(R.id.action_firstFragment_to_secondFragment)

```


* También se pueden configurar animaciones de entrada y salida directamente en el grafo [[22:42](http://www.youtube.com/watch?v=1N6xmCHZexo&t=1362)].

### 6. Safe Args (Paso Seguro de Parámetros) [[23:26](http://www.youtube.com/watch?v=1N6xmCHZexo&t=1406)]

* Google recomienda usar el plugin **Safe Args** para pasar datos entre pantallas de forma segura y tipada.
* **Configuración:** Requiere añadir un plugin específico en los archivos de Gradle.
* **Implementación:**
1. Se definen los argumentos en el fragment de destino dentro del grafo (ej: un `String` llamado `name`).
2. Al navegar, se usan las clases generadas automáticamente (ej: `FirstFragmentDirections`).
3. Para recibir los datos, se usa el delegado `by navArgs()`:
```kotlin
val args: SecondFragmentArgs by navArgs()
val name = args.name

```




* **Nota importante:** No se deben pasar objetos grandes entre pantallas; lo correcto es pasar un ID y que la nueva pantalla recupere la información necesaria [[27:11](http://www.youtube.com/watch?v=1N6xmCHZexo&t=1631)].

Este tutorial sienta las bases para construir una arquitectura de navegación robusta y escalable en Android.