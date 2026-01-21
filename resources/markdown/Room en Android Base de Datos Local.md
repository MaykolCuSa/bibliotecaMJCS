# Room en Android Base de Datos Local

En este tutorial se explica cómo implementar **Room**, la librería estándar de Android para persistencia de datos, utilizando Kotlin y Jetpack Compose.

### 1. Configuración Inicial [[00:35](http://www.youtube.com/watch?v=TKZRiq4GDuc&t=35)]

* Se deben añadir las dependencias de Room en el archivo `build.gradle` de la app.
* Es fundamental activar el plugin **`kotlin-kapt`** para procesar las anotaciones de Room [[00:54](http://www.youtube.com/watch?v=TKZRiq4GDuc&t=54)].

### 2. Los 3 Pilares de Room [[04:03](http://www.youtube.com/watch?v=TKZRiq4GDuc&t=243)]

La librería se basa en tres componentes principales:

* **Entity (Entidad):** Es la clase de datos que representa una tabla en la base de datos. Se usa la anotación `@Entity`. Debe incluir una llave primaria (`@PrimaryKey`) que puede ser autogenerada [[05:24](http://www.youtube.com/watch?v=TKZRiq4GDuc&t=324)].
* **DAO (Data Access Object):** Es una interfaz con la anotación `@Dao`. Contiene los métodos para interactuar con los datos (Queries). Se usan anotaciones como `@Query("SELECT * FROM ...")` o `@Insert` [[05:51](http://www.youtube.com/watch?v=TKZRiq4GDuc&t=351)].
* **Database (Base de Datos):** Una clase abstracta que hereda de `RoomDatabase`. Es el punto de acceso principal y donde se definen las entidades y la versión de la base de datos [[08:30](http://www.youtube.com/watch?v=TKZRiq4GDuc&t=510)].

### 3. Implementación y Buenas Prácticas [[10:22](http://www.youtube.com/watch?v=TKZRiq4GDuc&t=622)]

* **Mapeo de objetos:** Se recomienda no usar las "Entidades" de Room en toda la aplicación. Lo ideal es crear objetos de dominio propios y mapearlos desde el Repositorio [[11:15](http://www.youtube.com/watch?v=TKZRiq4GDuc&t=675)].
* **Repositorio:** Actúa como intermediario. Recibe el DAO y expone funciones `suspend` para que el ViewModel las utilice [[11:22](http://www.youtube.com/watch?v=TKZRiq4GDuc&t=682)].
* **ViewModel:** Utiliza `viewModelScope.launch` para ejecutar las operaciones de la base de datos fuera del hilo principal de la interfaz [[13:58](http://www.youtube.com/watch?v=TKZRiq4GDuc&t=838)].

### 4. Inicialización en la Activity [[14:53](http://www.youtube.com/watch?v=TKZRiq4GDuc&t=893)]

* Se crea la instancia de la base de datos usando `Room.databaseBuilder`.
* Se obtiene el DAO desde la base de datos y se pasa al repositorio, el cual finalmente se entrega al ViewModel [[15:41](http://www.youtube.com/watch?v=TKZRiq4GDuc&t=941)].

### 5. Inspección de la Base de Datos [[16:05](http://www.youtube.com/watch?v=TKZRiq4GDuc&t=965)]

* El video muestra el uso de **App Inspection** en Android Studio, una herramienta muy útil para ver en tiempo real cómo se insertan y modifican los datos en las tablas mientras la app está corriendo [[16:32](http://www.youtube.com/watch?v=TKZRiq4GDuc&t=992)].

Este tutorial es ideal para entender el flujo completo de datos desde un campo de texto hasta el almacenamiento permanente en el dispositivo.