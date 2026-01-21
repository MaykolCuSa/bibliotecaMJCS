# ROOM DATABASE android kotlin JETPACK COMPOSE

En este tutorial de 50 minutos se explica cómo construir una aplicación de notas completa (CRUD) utilizando las tecnologías modernas de Android: **Jetpack Compose** para la interfaz, **Room** para la persistencia de datos y **Hilt (Dagger)** para la inyección de dependencias.

### 1. Configuración de Dependencias y Plugins [[01:29](http://www.youtube.com/watch?v=Zpe6Rs9PsMw&t=89)]

* Se agregan los plugins necesarios para Kotlin Kapt y Hilt en el archivo `build.gradle` del proyecto y del módulo.
* Se incluyen las librerías específicas de **Room** (runtime y compiler) y las de **Navegación** para Compose [[02:21](http://www.youtube.com/watch?v=Zpe6Rs9PsMw&t=141)].
* Es importante configurar la versión del compilador (ej. 1.5) compatible con Kotlin 1.9 para evitar errores de sincronización.

### 2. Estructura de Datos (Room) [[03:53](http://www.youtube.com/watch?v=Zpe6Rs9PsMw&t=233)]

* **Entidad (`Note`):** Se define la clase de datos que representa una nota con campos como ID, título y contenido.
* **DAO (`NoteDao`):** Se crean los métodos para las operaciones de la base de datos: `@Insert`, `@Update`, `@Delete` y `@Query` para obtener todas las notas o una específica por ID.
* **Base de Datos (`NoteDatabase`):** Una clase abstracta que hereda de `RoomDatabase`, donde se especifican las entidades y la versión de la base de datos [[04:19](http://www.youtube.com/watch?v=Zpe6Rs9PsMw&t=259)].

### 3. Inyección de Dependencias con Hilt [[05:22](http://www.youtube.com/watch?v=Zpe6Rs9PsMw&t=322)]

* Se crea la clase `NoteApp` que hereda de `Application` y se marca con `@HiltAndroidApp`.
* Se define un módulo de Hilt (`NoteModule`) para proveer la instancia de la base de datos (`Room.databaseBuilder`) y el acceso al DAO para que puedan ser inyectados en otros componentes [[06:22](http://www.youtube.com/watch?v=Zpe6Rs9PsMw&t=382)].

### 4. Arquitectura y Casos de Uso [[11:15](http://www.youtube.com/watch?v=Zpe6Rs9PsMw&t=675)]

* El autor implementa el patrón de **Clean Architecture** mediante la creación de "Casos de Uso" (`GetNotes`, `InsertNote`, `DeleteNote`, etc.).
* Estos casos de uso actúan como intermediarios entre el repositorio y el ViewModel, permitiendo una lógica de negocio más limpia y testable [[16:24](http://www.youtube.com/watch?v=Zpe6Rs9PsMw&t=984)].

### 5. Navegación y UI con Jetpack Compose [[25:04](http://www.youtube.com/watch?v=Zpe6Rs9PsMw&t=1504)]

* Se configura el **NavHost** para gestionar tres pantallas principales: `HomeScreen` (lista de notas), `AddScreen` (para crear) y `UpdateScreen` (para editar).
* Se muestra cómo pasar parámetros (como el ID de la nota) a través de las rutas de navegación para poder editar la nota correcta [[44:01](http://www.youtube.com/watch?v=Zpe6Rs9PsMw&t=2641)].

### 6. ViewModels y Funcionalidad CRUD [[32:57](http://www.youtube.com/watch?v=Zpe6Rs9PsMw&t=1977)]

* Se crean ViewModels independientes para cada pantalla, inyectando los casos de uso necesarios.
* **Agregar y Editar:** Se utilizan `mutableStateOf` para capturar el texto de los campos de entrada en tiempo real y llamar a las funciones de Room al presionar los botones [[36:25](http://www.youtube.com/watch?v=Zpe6Rs9PsMw&t=2185)].
* **Listado:** El `HomeViewModel` expone una lista de notas que Compose observa para actualizar la interfaz automáticamente cuando hay cambios [[34:08](http://www.youtube.com/watch?v=Zpe6Rs9PsMw&t=2048)].

**Resultado:** Una aplicación funcional donde puedes crear, ver, editar y eliminar notas, con una arquitectura robusta y escalable que sigue las mejores prácticas de Google para 2023.asdf