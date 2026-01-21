# Room Android para crear una base de datos

A continuación, los puntos clave del video:

### 1. Configuración de dependencias [[00:35](http://www.youtube.com/watch?v=TKZRiq4GDuc&t=35)]

Para usar Room, es necesario agregar las librerías en el archivo `build.gradle` y activar el plugin **`kotlin-kapt`** [[00:54](http://www.youtube.com/watch?v=TKZRiq4GDuc&t=54)], el cual permite a Kotlin procesar las anotaciones de Room (como `@Entity`, `@Dao`, etc.).

### 2. Los 3 componentes de Room [[04:03](http://www.youtube.com/watch?v=TKZRiq4GDuc&t=243)]

* **Entidades (`Entity`):** Son los objetos que queremos guardar. En el ejemplo se crea `UserEntity` con un `ID` autogenerado y un `name` [[05:24](http://www.youtube.com/watch?v=TKZRiq4GDuc&t=324)].
* **DAO (Data Access Object):** Interfaz que contiene los métodos para interactuar con la base de datos (Queries). Se definen funciones como `getUsers` e `insertUser` [[06:02](http://www.youtube.com/watch?v=TKZRiq4GDuc&t=362)].
* **Base de Datos (`Database`):** Clase abstracta que hereda de `RoomDatabase`. Sirve como el punto de acceso principal y debe incluir la lista de entidades y su versión [[08:30](http://www.youtube.com/watch?v=TKZRiq4GDuc&t=510)].

### 3. Patrón de Repositorio y Mapeo [[10:22](http://www.youtube.com/watch?v=TKZRiq4GDuc&t=622)]

Se recomienda que la aplicación no trabaje directamente con las "Entidades" de Room en la interfaz, sino con objetos de dominio propios. El **Repositorio** se encarga de llamar al DAO y mapear los resultados de `UserEntity` a una clase `User` más sencilla [[12:08](http://www.youtube.com/watch?v=TKZRiq4GDuc&t=728)].

### 4. Implementación en el ViewModel [[13:58](http://www.youtube.com/watch?v=TKZRiq4GDuc&t=838)]

El ViewModel utiliza `viewModelScope.launch` para ejecutar las operaciones de inserción y consulta en segundo plano, evitando bloquear la interfaz de usuario. Al iniciar la aplicación, se cargan los usuarios existentes desde el repositorio para mostrarlos en la lista [[17:47](http://www.youtube.com/watch?v=TKZRiq4GDuc&t=1067)].

### 5. Herramienta App Inspection [[16:05](http://www.youtube.com/watch?v=TKZRiq4GDuc&t=965)]

El autor muestra cómo usar **App Inspection** en Android Studio [[16:11](http://www.youtube.com/watch?v=TKZRiq4GDuc&t=971)]. Esta herramienta permite visualizar en tiempo real el contenido de la base de datos local (tablas, filas y valores) mientras la aplicación se está ejecutando en el emulador o dispositivo físico.

**Resultado final:** Una aplicación funcional donde los datos persisten incluso después de cerrar y volver a abrir la app [[17:29](http://www.youtube.com/watch?v=TKZRiq4GDuc&t=1049)].