# CRUD completo en Android con Jetpack Compose y Room

Guía completa para implementar operaciones CRUD (Create, Read, Update, Delete) en Android usando Jetpack Compose para la interfaz de usuario, Room para persistencia de datos, y arquitectura MVVM con Navigation Compose. Incluye código completo funcional de todas las capas: Entity, DAO, Database, ViewModel, States, Navigation y vistas Compose.

## Introducción

Esta guía muestra cómo construir una aplicación Android moderna con todas las mejores prácticas recomendadas por Google:

```
🏗️ Stack tecnológico:

UI Layer:
- Jetpack Compose (UI declarativa)
- Material Design 3
- Navigation Compose

Domain/Data Layer:
- Room Database (SQLite wrapper)
- Kotlin Coroutines + Flow
- Repository pattern

Architecture:
- MVVM (Model-View-ViewModel)
- Unidirectional Data Flow
- State management con StateFlow

📱 App que construiremos:
- Lista de usuarios (Read)
- Agregar usuario (Create)
- Editar usuario (Update)
- Eliminar usuario (Delete)
- Navegación entre pantallas
- Estado reactivo en tiempo real
```

**¿Por qué esta arquitectura?**

```
✅ Jetpack Compose:
+ UI declarativa (menos código)
+ Recomposición automática
+ Preview en tiempo real
+ Integración con Material Design 3

✅ Room Database:
+ Abstracción sobre SQLite
+ Validación en compile-time
+ Queries type-safe
+ Integración con Flow (reactivo)

✅ MVVM:
+ Separación de responsabilidades
+ Testeable
+ Lifecycle-aware
+ Estado sobrevive a cambios de configuración

✅ Navigation Compose:
+ Type-safe navigation
+ Deep linking
+ Back stack management
+ Arguments entre pantallas
```

## Arquitectura del proyecto

### Estructura de carpetas

```
app/src/main/java/com/ejemplo/crudcompose/
├── data/
│   ├── Usuarios.kt              (Entity)
│   ├── UsuariosDatabaseDao.kt   (DAO)
│   └── UsuariosDatabase.kt      (Database)
├── viewmodels/
│   ├── UsuariosViewModel.kt     (ViewModel)
│   └── UsuariosState.kt         (State)
├── navigation/
│   └── NavManager.kt            (Navigation graph)
├── views/
│   ├── InicioView.kt            (Lista/Home)
│   ├── AgregarView.kt           (Create)
│   └── EditarView.kt            (Update/Delete)
└── MainActivity.kt              (Entry point)
```

### Flujo de datos (MVVM)

```
┌─────────────┐
│   View      │  (Compose UI)
│  (Screens)  │  - InicioView
└──────┬──────┘  - AgregarView
       │         - EditarView
       │ Eventos (clicks, inputs)
       ↓
┌──────────────┐
│  ViewModel   │  (Estado + Lógica)
│              │  - Maneja State
└──────┬───────┘  - Coroutines
       │
       │ Llamadas suspend
       ↓
┌──────────────┐
│     DAO      │  (Acceso a datos)
│              │  - Queries SQL
└──────┬───────┘  - Flow<List>
       │
       │ Room operations
       ↓
┌──────────────┐
│   Database   │  (SQLite)
│              │  - Persistencia
└──────────────┘

Flujo reactivo (Flow):
Database → DAO → ViewModel → State → View
    └─→ Cambios automáticos en UI
```

## Paso 1: Configuración del proyecto

### build.gradle (Project level)

```gradle
// build.gradle (Project)
plugins {
    id 'com.android.application' version '8.2.0' apply false
    id 'com.android.library' version '8.2.0' apply false
    id 'org.jetbrains.kotlin.android' version '1.9.20' apply false
}
```

### build.gradle (Module: app)

```gradle
// build.gradle (Module: app)
plugins {
    id 'com.android.application'
    id 'org.jetbrains.kotlin.android'
    id 'kotlin-kapt' // Para Room compiler
}

android {
    namespace 'com.ejemplo.crudcompose'
    compileSdk 34

    defaultConfig {
        applicationId "com.ejemplo.crudcompose"
        minSdk 24
        targetSdk 34
        versionCode 1
        versionName "1.0"

        testInstrumentationRunner "androidx.test.runner.AndroidJUnitRunner"
        vectorDrawables {
            useSupportLibrary true
        }
    }

    buildTypes {
        release {
            minifyEnabled false
            proguardFiles getDefaultProguardFile('proguard-android-optimize.txt'), 'proguard-rules.pro'
        }
    }
    
    compileOptions {
        sourceCompatibility JavaVersion.VERSION_17
        targetCompatibility JavaVersion.VERSION_17
    }
    
    kotlinOptions {
        jvmTarget = '17'
    }
    
    buildFeatures {
        compose true
    }
    
    composeOptions {
        kotlinCompilerExtensionVersion '1.5.4'
    }
    
    packaging {
        resources {
            excludes += '/META-INF/{AL2.0,LGPL2.1}'
        }
    }
}

dependencies {
    // Core Android
    implementation 'androidx.core:core-ktx:1.12.0'
    implementation 'androidx.lifecycle:lifecycle-runtime-ktx:2.7.0'
    implementation 'androidx.activity:activity-compose:1.8.2'

    // Compose BOM (Bill of Materials)
    implementation platform('androidx.compose:compose-bom:2024.01.00')
    implementation 'androidx.compose.ui:ui'
    implementation 'androidx.compose.ui:ui-graphics'
    implementation 'androidx.compose.ui:ui-tooling-preview'
    implementation 'androidx.compose.material3:material3'
    
    // Compose adicionales
    implementation 'androidx.compose.material:material-icons-extended:1.5.4'
    
    // Navigation Compose
    implementation 'androidx.navigation:navigation-compose:2.7.6'
    
    // Room Database
    def room_version = "2.6.1"
    implementation "androidx.room:room-runtime:$room_version"
    implementation "androidx.room:room-ktx:$room_version"
    kapt "androidx.room:room-compiler:$room_version"
    
    // ViewModel Compose
    implementation 'androidx.lifecycle:lifecycle-viewmodel-compose:2.7.0'
    
    // Coroutines
    implementation 'org.jetbrains.kotlinx:kotlinx-coroutines-android:1.7.3'
    
    // Testing
    testImplementation 'junit:junit:4.13.2'
    androidTestImplementation 'androidx.test.ext:junit:1.1.5'
    androidTestImplementation 'androidx.test.espresso:espresso-core:3.5.1'
    androidTestImplementation platform('androidx.compose:compose-bom:2024.01.00')
    androidTestImplementation 'androidx.compose.ui:ui-test-junit4'
    debugImplementation 'androidx.compose.ui:ui-tooling'
    debugImplementation 'androidx.compose.ui:ui-test-manifest'
}
```

**Versiones importantes:**

```
📦 Dependencias clave:

compose-bom: 2024.01.00
├─ Maneja versiones compatibles de Compose
└─ Actualiza automáticamente todos los componentes

navigation-compose: 2.7.6
├─ Type-safe navigation
└─ Support para arguments

room: 2.6.1
├─ room-runtime: Base de Room
├─ room-ktx: Coroutines + Flow support
└─ room-compiler: Genera código en compile-time

kotlin: 1.9.20
└─ Compatible con Compose 1.5.4
```

## Paso 2: Capa de datos (Room)

### Usuarios.kt - Entity

```kotlin
package com.ejemplo.crudcompose.data

import androidx.room.ColumnInfo
import androidx.room.Entity
import androidx.room.PrimaryKey

/**
 * Entidad que representa la tabla "usuarios" en Room
 */
@Entity(tableName = "usuarios")
data class Usuarios(
    @PrimaryKey(autoGenerate = true)
    val id: Long = 0,
    
    @ColumnInfo(name = "usuario")
    val usuario: String,
    
    @ColumnInfo(name = "email")
    val email: String
)
```

**Anotaciones Room explicadas:**

```kotlin
@Entity:
- Marca la clase como tabla de BD
- tableName: Nombre de la tabla en SQLite
- Si no se especifica, usa el nombre de la clase

@PrimaryKey:
- Llave primaria de la tabla
- autoGenerate = true: Auto-incrementa (Long)
- Puede ser compuesta: @PrimaryKey val id1, val id2

@ColumnInfo:
- Mapea propiedad a columna
- name: Nombre de columna en SQLite
- Si no se especifica, usa nombre de propiedad

Tipos soportados:
- Primitivos: Long, Int, String, Boolean, Double, Float
- Date: Se convierte con @TypeConverter
- Custom: Requiere @TypeConverter

Ejemplo con más anotaciones:
@Entity(
    tableName = "usuarios",
    indices = [Index(value = ["email"], unique = true)],
    foreignKeys = [ForeignKey(
        entity = Grupo::class,
        parentColumns = ["id"],
        childColumns = ["grupo_id"],
        onDelete = ForeignKey.CASCADE
    )]
)
```

### UsuariosDatabaseDao.kt - Data Access Object

```kotlin
package com.ejemplo.crudcompose.data

import androidx.room.Dao
import androidx.room.Delete
import androidx.room.Insert
import androidx.room.OnConflictStrategy
import androidx.room.Query
import androidx.room.Update
import kotlinx.coroutines.flow.Flow

/**
 * DAO para operaciones CRUD en la tabla usuarios
 */
@Dao
interface UsuariosDatabaseDao {
    
    /**
     * Insertar un nuevo usuario
     * @return ID del usuario insertado
     */
    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insert(usuario: Usuarios): Long
    
    /**
     * Actualizar un usuario existente
     * @return Número de filas actualizadas
     */
    @Update
    suspend fun update(usuario: Usuarios): Int
    
    /**
     * Eliminar un usuario
     * @return Número de filas eliminadas
     */
    @Delete
    suspend fun delete(usuario: Usuarios): Int
    
    /**
     * Obtener todos los usuarios
     * Flow emite automáticamente cuando hay cambios
     */
    @Query("SELECT * FROM usuarios ORDER BY usuario ASC")
    fun getAllUsuarios(): Flow<List<Usuarios>>
    
    /**
     * Obtener usuario por ID
     */
    @Query("SELECT * FROM usuarios WHERE id = :id")
    suspend fun getUsuarioById(id: Long): Usuarios?
    
    /**
     * Buscar usuarios por nombre (LIKE)
     */
    @Query("SELECT * FROM usuarios WHERE usuario LIKE '%' || :busqueda || '%' ORDER BY usuario ASC")
    fun searchUsuarios(busqueda: String): Flow<List<Usuarios>>
    
    /**
     * Contar total de usuarios
     */
    @Query("SELECT COUNT(*) FROM usuarios")
    suspend fun count(): Int
    
    /**
     * Eliminar todos los usuarios
     */
    @Query("DELETE FROM usuarios")
    suspend fun deleteAll()
}
```

**Anotaciones DAO explicadas:**

```kotlin
@Dao:
- Marca interfaz/clase abstracta como DAO
- Room genera la implementación automáticamente

@Insert:
- Inserta una o más entidades
- onConflict: Estrategia si ya existe
  * REPLACE: Reemplaza el existente
  * IGNORE: Ignora el nuevo
  * ABORT: Lanza excepción (default)

@Update:
- Actualiza entidad existente por PrimaryKey
- Retorna número de filas afectadas

@Delete:
- Elimina entidad por PrimaryKey
- Retorna número de filas eliminadas

@Query:
- Query SQL personalizada
- Parámetros con :nombre
- Validación en compile-time

suspend:
- Función suspendida (coroutine)
- Ejecuta en background automáticamente
- No usar para Flow (ya es asíncrono)

Flow<T>:
- Stream reactivo de datos
- Emite nuevo valor cuando BD cambia
- No necesita suspend
- Perfecto para observar cambios en tiempo real

Retornos comunes:
- suspend fun insert(): Long        → ID insertado
- suspend fun update(): Int         → Filas afectadas
- suspend fun delete(): Int         → Filas eliminadas
- fun getAll(): Flow<List<T>>       → Stream reactivo
- suspend fun getById(): T?         → Objeto o null
```

### UsuariosDatabase.kt - Database

```kotlin
package com.ejemplo.crudcompose.data

import android.content.Context
import androidx.room.Database
import androidx.room.Room
import androidx.room.RoomDatabase

/**
 * Base de datos Room para la aplicación
 */
@Database(
    entities = [Usuarios::class],
    version = 1,
    exportSchema = false
)
abstract class UsuariosDatabase : RoomDatabase() {
    
    /**
     * Obtener instancia del DAO
     */
    abstract fun usuariosDao(): UsuariosDatabaseDao
    
    companion object {
        @Volatile
        private var INSTANCE: UsuariosDatabase? = null
        
        /**
         * Obtener instancia única de la base de datos (Singleton)
         */
        fun getDatabase(context: Context): UsuariosDatabase {
            return INSTANCE ?: synchronized(this) {
                val instance = Room.databaseBuilder(
                    context.applicationContext,
                    UsuariosDatabase::class.java,
                    "usuarios_database"
                )
                    // .fallbackToDestructiveMigration() // Usar solo en desarrollo
                    .build()
                
                INSTANCE = instance
                instance
            }
        }
    }
}
```

**Database configuración explicada:**

```kotlin
@Database:
- entities: Lista de entidades (tablas)
- version: Versión de esquema (incrementar en cambios)
- exportSchema: true para generar JSON de schema

RoomDatabase:
- Clase abstracta base
- Contiene métodos abstractos para DAOs
- Room genera implementación

Singleton pattern:
- @Volatile: Visibilidad inmediata entre threads
- synchronized: Un solo thread crea instancia
- INSTANCE: Variable estática compartida

Room.databaseBuilder:
- context: Contexto de aplicación
- class: Clase de la BD
- name: Nombre del archivo .db

Opciones adicionales:
.fallbackToDestructiveMigration()
  → Elimina BD y recrea en cambios de versión
  → Solo para desarrollo

.addMigrations(MIGRATION_1_2)
  → Migración manual entre versiones
  → Producción

.allowMainThreadQueries()
  → Permite queries en main thread
  → ⚠️ NO usar en producción

.addCallback(object : RoomDatabase.Callback() {
    override fun onCreate(db: SupportSQLiteDatabase) {
        // Ejecutar al crear BD por primera vez
    }
})
```

## Paso 3: Estados y ViewModel

### UsuariosState.kt - State

```kotlin
package com.ejemplo.crudcompose.viewmodels

import com.ejemplo.crudcompose.data.Usuarios

/**
 * Estado de la lista de usuarios
 * Inmutable data class para representar UI state
 */
data class UsuariosState(
    val listaUsuarios: List<Usuarios> = emptyList()
)
```

**State management explicado:**

```kotlin
/**
 * ¿Por qué usar State?
 * 
 * 1. Inmutabilidad:
 *    - data class es inmutable
 *    - Cada cambio = nueva instancia
 *    - Compose detecta cambios fácilmente
 * 
 * 2. Single Source of Truth:
 *    - Un solo estado para toda la UI
 *    - No hay inconsistencias
 * 
 * 3. Predecible:
 *    - Estado anterior + Acción = Nuevo estado
 *    - Fácil de debuggear
 * 
 * Ejemplo con más propiedades:
 */
data class UsuariosState(
    val listaUsuarios: List<Usuarios> = emptyList(),
    val isLoading: Boolean = false,
    val error: String? = null,
    val searchQuery: String = "",
    val selectedUsuario: Usuarios? = null
)

/**
 * Estados posibles:
 * - Loading: isLoading = true, listaUsuarios = empty
 * - Success: isLoading = false, listaUsuarios = datos
 * - Error: isLoading = false, error = mensaje
 * - Empty: isLoading = false, listaUsuarios = empty
 */
```

### UsuariosViewModel.kt - ViewModel

```kotlin
package com.ejemplo.crudcompose.viewmodels

import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.ejemplo.crudcompose.data.Usuarios
import com.ejemplo.crudcompose.data.UsuariosDatabaseDao
import kotlinx.coroutines.flow.collectLatest
import kotlinx.coroutines.launch

/**
 * ViewModel que gestiona el estado y operaciones CRUD
 */
class UsuariosViewModel(
    private val dao: UsuariosDatabaseDao
) : ViewModel() {
    
    // Estado observable por Compose
    var state by mutableStateOf(UsuariosState())
        private set
    
    init {
        // Observar cambios en la BD
        viewModelScope.launch {
            dao.getAllUsuarios().collectLatest { usuarios →
                state = state.copy(listaUsuarios = usuarios)
            }
        }
    }
    
    /**
     * Agregar un nuevo usuario
     */
    fun agregarUsuario(usuario: Usuarios) {
        viewModelScope.launch {
            try {
                dao.insert(usuario)
                // No es necesario actualizar state manualmente
                // Flow en init() lo hace automáticamente
            } catch (e: Exception) {
                // Manejar error
                e.printStackTrace()
            }
        }
    }
    
    /**
     * Actualizar usuario existente
     */
    fun actualizarUsuario(usuario: Usuarios) {
        viewModelScope.launch {
            try {
                dao.update(usuario)
            } catch (e: Exception) {
                e.printStackTrace()
            }
        }
    }
    
    /**
     * Eliminar usuario
     */
    fun eliminarUsuario(usuario: Usuarios) {
        viewModelScope.launch {
            try {
                dao.delete(usuario)
            } catch (e: Exception) {
                e.printStackTrace()
            }
        }
    }
}
```

**ViewModel explicado:**

```kotlin
/**
 * ¿Por qué ViewModel?
 * 
 * 1. Sobrevive a cambios de configuración:
 *    - Rotación de pantalla
 *    - Cambio de idioma
 *    - Modo oscuro/claro
 * 
 * 2. Scope de coroutines:
 *    - viewModelScope se cancela automáticamente
 *    - Previene memory leaks
 * 
 * 3. Separa lógica de UI:
 *    - View solo renderiza
 *    - ViewModel maneja estado y lógica
 */

// mutableStateOf:
var state by mutableStateOf(UsuariosState())
//  ↑ Delegado by
//  ↑ Compose observa cambios automáticamente
//  ↑ Cuando state cambia, UI se recompone

// Flow.collectLatest:
dao.getAllUsuarios().collectLatest { usuarios →
    state = state.copy(listaUsuarios = usuarios)
}
// collectLatest cancela colección anterior si llega nuevo valor
// Alternativas:
// - collect: Procesa todos los valores
// - collectLatest: Solo el más reciente

// viewModelScope.launch:
viewModelScope.launch {
    // Coroutine atada al lifecycle del ViewModel
    // Se cancela automáticamente en onCleared()
}

/**
 * ViewModel con Factory (cuando necesitas parámetros)
 */
class UsuariosViewModelFactory(
    private val dao: UsuariosDatabaseDao
) : ViewModelProvider.Factory {
    override fun <T : ViewModel> create(modelClass: Class<T>): T {
        if (modelClass.isAssignableFrom(UsuariosViewModel::class.java)) {
            @Suppress("UNCHECKED_CAST")
            return UsuariosViewModel(dao) as T
        }
        throw IllegalArgumentException("Unknown ViewModel class")
    }
}

// Uso en Activity:
val viewModel: UsuariosViewModel by viewModels {
    UsuariosViewModelFactory(dao)
}
```

## Paso 4: Navegación

### NavManager.kt - Navigation Graph

```kotlin
package com.ejemplo.crudcompose.navigation

import androidx.compose.runtime.Composable
import androidx.navigation.NavType
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.rememberNavController
import androidx.navigation.navArgument
import com.ejemplo.crudcompose.viewmodels.UsuariosViewModel
import com.ejemplo.crudcompose.views.AgregarView
import com.ejemplo.crudcompose.views.EditarView
import com.ejemplo.crudcompose.views.InicioView

/**
 * Gestiona la navegación de la aplicación
 */
@Composable
fun NavManager(viewModel: UsuariosViewModel) {
    val navController = rememberNavController()
    
    NavHost(
        navController = navController,
        startDestination = "inicio"
    ) {
        // Pantalla principal (lista)
        composable("inicio") {
            InicioView(
                navController = navController,
                viewModel = viewModel
            )
        }
        
        // Pantalla para agregar
        composable("agregar") {
            AgregarView(
                navController = navController,
                viewModel = viewModel
            )
        }
        
        // Pantalla para editar (con argumentos)
        composable(
            route = "editar/{id}/{usuario}/{email}",
            arguments = listOf(
                navArgument("id") { type = NavType.LongType },
                navArgument("usuario") { type = NavType.StringType },
                navArgument("email") { type = NavType.StringType }
            )
        ) { backStackEntry →
            val id = backStackEntry.arguments?.getLong("id") ?: 0L
            val usuario = backStackEntry.arguments?.getString("usuario") ?: ""
            val email = backStackEntry.arguments?.getString("email") ?: ""
            
            EditarView(
                navController = navController,
                viewModel = viewModel,
                id = id,
                usuario = usuario,
                email = email
            )
        }
    }
}
```

**Navigation Compose explicado:**

```kotlin
/**
 * Componentes de Navigation:
 */

// 1. NavController:
val navController = rememberNavController()
// - Maneja back stack
// - Navigate entre destinos
// - Pasa argumentos

// 2. NavHost:
NavHost(
    navController = navController,
    startDestination = "inicio"  // Pantalla inicial
) { /* composables */ }

// 3. composable():
composable("ruta") { 
    PantallaComposable()
}

// 4. Navegación simple:
navController.navigate("agregar")

// 5. Navegación con argumentos:
navController.navigate("editar/$id/$usuario/$email")

// 6. Regresar:
navController.popBackStack()

// 7. Navegar y limpiar stack:
navController.navigate("inicio") {
    popUpTo("inicio") { inclusive = true }
}

/**
 * Tipos de argumentos:
 */
navArgument("id") { 
    type = NavType.LongType    // Long
    defaultValue = 0L          // Valor default
}

navArgument("nombre") { 
    type = NavType.StringType  // String
    nullable = true            // Puede ser null
}

// Tipos disponibles:
NavType.IntType      // Int
NavType.LongType     // Long
NavType.FloatType    // Float
NavType.BoolType     // Boolean
NavType.StringType   // String

/**
 * Argumentos opcionales:
 */
composable(
    route = "detalle/{id}?extra={extra}",
    arguments = listOf(
        navArgument("id") { type = NavType.LongType },
        navArgument("extra") { 
            type = NavType.StringType
            nullable = true
            defaultValue = null
        }
    )
) { }

/**
 * Deep links:
 */
composable(
    route = "perfil/{userId}",
    deepLinks = listOf(
        navDeepLink { 
            uriPattern = "myapp://perfil/{userId}" 
        }
    )
) { }
```

## Paso 5: Vistas (Compose UI)

### InicioView.kt - Pantalla principal

```kotlin
package com.ejemplo.crudcompose.views

import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Add
import androidx.compose.material.icons.filled.Delete
import androidx.compose.material.icons.filled.Edit
import androidx.compose.material3.*
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.navigation.NavController
import com.ejemplo.crudcompose.data.Usuarios
import com.ejemplo.crudcompose.viewmodels.UsuariosViewModel

/**
 * Pantalla principal que muestra la lista de usuarios
 */
@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun InicioView(
    navController: NavController,
    viewModel: UsuariosViewModel
) {
    Scaffold(
        topBar = {
            TopAppBar(
                title = { Text("Usuarios CRUD") },
                colors = TopAppBarDefaults.topAppBarColors(
                    containerColor = MaterialTheme.colorScheme.primary,
                    titleContentColor = MaterialTheme.colorScheme.onPrimary
                )
            )
        },
        floatingActionButton = {
            FloatingActionButton(
                onClick = { navController.navigate("agregar") }
            ) {
                Icon(
                    imageVector = Icons.Default.Add,
                    contentDescription = "Agregar usuario"
                )
            }
        }
    ) { paddingValues →
        ContentInicioView(
            paddingValues = paddingValues,
            navController = navController,
            viewModel = viewModel
        )
    }
}

@Composable
fun ContentInicioView(
    paddingValues: PaddingValues,
    navController: NavController,
    viewModel: UsuariosViewModel
) {
    val state = viewModel.state
    
    Column(
        modifier = Modifier
            .fillMaxSize()
            .padding(paddingValues)
    ) {
        if (state.listaUsuarios.isEmpty()) {
            // Estado vacío
            Box(
                modifier = Modifier.fillMaxSize(),
                contentAlignment = Alignment.Center
            ) {
                Text(
                    text = "No hay usuarios registrados",
                    style = MaterialTheme.typography.bodyLarge,
                    color = MaterialTheme.colorScheme.onSurfaceVariant
                )
            }
        } else {
            // Lista de usuarios
            LazyColumn(
                modifier = Modifier.fillMaxSize(),
                contentPadding = PaddingValues(16.dp),
                verticalArrangement = Arrangement.spacedBy(12.dp)
            ) {
                items(state.listaUsuarios) { usuario →
                    UsuarioItem(
                        usuario = usuario,
                        onEditClick = {
                            navController.navigate(
                                "editar/${usuario.id}/${usuario.usuario}/${usuario.email}"
                            )
                        },
                        onDeleteClick = {
                            viewModel.eliminarUsuario(usuario)
                        }
                    )
                }
            }
        }
    }
}

@Composable
fun UsuarioItem(
    usuario: Usuarios,
    onEditClick: () -> Unit,
    onDeleteClick: () -> Unit
) {
    Card(
        modifier = Modifier.fillMaxWidth(),
        elevation = CardDefaults.cardElevation(defaultElevation = 4.dp)
    ) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .padding(16.dp),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            // Información del usuario
            Column(
                modifier = Modifier.weight(1f)
            ) {
                Text(
                    text = usuario.usuario,
                    style = MaterialTheme.typography.titleMedium,
                    fontWeight = FontWeight.Bold
                )
                Spacer(modifier = Modifier.height(4.dp))
                Text(
                    text = usuario.email,
                    style = MaterialTheme.typography.bodyMedium,
                    color = MaterialTheme.colorScheme.onSurfaceVariant
                )
            }
            
            // Botones de acción
            Row(
                horizontalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                // Botón editar
                IconButton(onClick = onEditClick) {
                    Icon(
                        imageVector = Icons.Default.Edit,
                        contentDescription = "Editar",
                        tint = MaterialTheme.colorScheme.primary
                    )
                }
                
                // Botón eliminar
                IconButton(onClick = onDeleteClick) {
                    Icon(
                        imageVector = Icons.Default.Delete,
                        contentDescription = "Eliminar",
                        tint = MaterialTheme.colorScheme.error
                    )
                }
            }
        }
    }
}
```

### AgregarView.kt - Crear usuario

```kotlin
package com.ejemplo.crudcompose.views

import androidx.compose.foundation.layout.*
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.ArrowBack
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.unit.dp
import androidx.navigation.NavController
import com.ejemplo.crudcompose.data.Usuarios
import com.ejemplo.crudcompose.viewmodels.UsuariosViewModel

/**
 * Pantalla para agregar un nuevo usuario
 */
@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun AgregarView(
    navController: NavController,
    viewModel: UsuariosViewModel
) {
    Scaffold(
        topBar = {
            TopAppBar(
                title = { Text("Agregar Usuario") },
                colors = TopAppBarDefaults.topAppBarColors(
                    containerColor = MaterialTheme.colorScheme.primary,
                    titleContentColor = MaterialTheme.colorScheme.onPrimary
                ),
                navigationIcon = {
                    IconButton(onClick = { navController.popBackStack() }) {
                        Icon(
                            imageVector = Icons.Default.ArrowBack,
                            contentDescription = "Regresar",
                            tint = MaterialTheme.colorScheme.onPrimary
                        )
                    }
                }
            )
        }
    ) { paddingValues →
        ContentAgregarView(
            paddingValues = paddingValues,
            navController = navController,
            viewModel = viewModel
        )
    }
}

@Composable
fun ContentAgregarView(
    paddingValues: PaddingValues,
    navController: NavController,
    viewModel: UsuariosViewModel
) {
    var usuario by remember { mutableStateOf("") }
    var email by remember { mutableStateOf("") }
    var errorUsuario by remember { mutableStateOf(false) }
    var errorEmail by remember { mutableStateOf(false) }
    
    Column(
        modifier = Modifier
            .fillMaxSize()
            .padding(paddingValues)
            .padding(16.dp),
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.spacedBy(16.dp)
    ) {
        // Campo Usuario
        OutlinedTextField(
            value = usuario,
            onValueChange = { 
                usuario = it
                errorUsuario = false
            },
            label = { Text("Nombre de usuario") },
            modifier = Modifier.fillMaxWidth(),
            isError = errorUsuario,
            supportingText = {
                if (errorUsuario) {
                    Text("El nombre de usuario es obligatorio")
                }
            },
            singleLine = true
        )
        
        // Campo Email
        OutlinedTextField(
            value = email,
            onValueChange = { 
                email = it
                errorEmail = false
            },
            label = { Text("Email") },
            modifier = Modifier.fillMaxWidth(),
            isError = errorEmail,
            supportingText = {
                if (errorEmail) {
                    Text("El email es obligatorio y debe ser válido")
                }
            },
            singleLine = true
        )
        
        Spacer(modifier = Modifier.height(8.dp))
        
        // Botón Guardar
        Button(
            onClick = {
                // Validación
                when {
                    usuario.isBlank() -> {
                        errorUsuario = true
                    }
                    email.isBlank() || !android.util.Patterns.EMAIL_ADDRESS.matcher(email).matches() -> {
                        errorEmail = true
                    }
                    else -> {
                        // Crear usuario
                        val nuevoUsuario = Usuarios(
                            usuario = usuario,
                            email = email
                        )
                        viewModel.agregarUsuario(nuevoUsuario)
                        navController.popBackStack()
                    }
                }
            },
            modifier = Modifier.fillMaxWidth()
        ) {
            Text("Guardar Usuario")
        }
    }
}
```

### EditarView.kt - Actualizar/Eliminar usuario

```kotlin
package com.ejemplo.crudcompose.views

import androidx.compose.foundation.layout.*
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.ArrowBack
import androidx.compose.material.icons.filled.Delete
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import androidx.navigation.NavController
import com.ejemplo.crudcompose.data.Usuarios
import com.ejemplo.crudcompose.viewmodels.UsuariosViewModel

/**
 * Pantalla para editar un usuario existente
 */
@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun EditarView(
    navController: NavController,
    viewModel: UsuariosViewModel,
    id: Long,
    usuario: String,
    email: String
) {
    Scaffold(
        topBar = {
            TopAppBar(
                title = { Text("Editar Usuario") },
                colors = TopAppBarDefaults.topAppBarColors(
                    containerColor = MaterialTheme.colorScheme.primary,
                    titleContentColor = MaterialTheme.colorScheme.onPrimary
                ),
                navigationIcon = {
                    IconButton(onClick = { navController.popBackStack() }) {
                        Icon(
                            imageVector = Icons.Default.ArrowBack,
                            contentDescription = "Regresar",
                            tint = MaterialTheme.colorScheme.onPrimary
                        )
                    }
                },
                actions = {
                    // Botón eliminar en top bar
                    IconButton(
                        onClick = {
                            val usuarioAEliminar = Usuarios(id, usuario, email)
                            viewModel.eliminarUsuario(usuarioAEliminar)
                            navController.popBackStack()
                        }
                    ) {
                        Icon(
                            imageVector = Icons.Default.Delete,
                            contentDescription = "Eliminar",
                            tint = MaterialTheme.colorScheme.onPrimary
                        )
                    }
                }
            )
        }
    ) { paddingValues →
        ContentEditarView(
            paddingValues = paddingValues,
            navController = navController,
            viewModel = viewModel,
            id = id,
            usuarioInicial = usuario,
            emailInicial = email
        )
    }
}

@Composable
fun ContentEditarView(
    paddingValues: PaddingValues,
    navController: NavController,
    viewModel: UsuariosViewModel,
    id: Long,
    usuarioInicial: String,
    emailInicial: String
) {
    var usuario by remember { mutableStateOf(usuarioInicial) }
    var email by remember { mutableStateOf(emailInicial) }
    var errorUsuario by remember { mutableStateOf(false) }
    var errorEmail by remember { mutableStateOf(false) }
    var showDialog by remember { mutableStateOf(false) }
    
    Column(
        modifier = Modifier
            .fillMaxSize()
            .padding(paddingValues)
            .padding(16.dp),
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.spacedBy(16.dp)
    ) {
        // Campo Usuario
        OutlinedTextField(
            value = usuario,
            onValueChange = { 
                usuario = it
                errorUsuario = false
            },
            label = { Text("Nombre de usuario") },
            modifier = Modifier.fillMaxWidth(),
            isError = errorUsuario,
            supportingText = {
                if (errorUsuario) {
                    Text("El nombre de usuario es obligatorio")
                }
            },
            singleLine = true
        )
        
        // Campo Email
        OutlinedTextField(
            value = email,
            onValueChange = { 
                email = it
                errorEmail = false
            },
            label = { Text("Email") },
            modifier = Modifier.fillMaxWidth(),
            isError = errorEmail,
            supportingText = {
                if (errorEmail) {
                    Text("El email es obligatorio y debe ser válido")
                }
            },
            singleLine = true
        )
        
        Spacer(modifier = Modifier.height(8.dp))
        
        // Botón Actualizar
        Button(
            onClick = {
                // Validación
                when {
                    usuario.isBlank() -> {
                        errorUsuario = true
                    }
                    email.isBlank() || !android.util.Patterns.EMAIL_ADDRESS.matcher(email).matches() -> {
                        errorEmail = true
                    }
                    else -> {
                        // Actualizar usuario
                        val usuarioActualizado = Usuarios(
                            id = id,
                            usuario = usuario,
                            email = email
                        )
                        viewModel.actualizarUsuario(usuarioActualizado)
                        navController.popBackStack()
                    }
                }
            },
            modifier = Modifier.fillMaxWidth()
        ) {
            Text("Actualizar Usuario")
        }
        
        // Botón Eliminar
        OutlinedButton(
            onClick = { showDialog = true },
            modifier = Modifier.fillMaxWidth(),
            colors = ButtonDefaults.outlinedButtonColors(
                contentColor = MaterialTheme.colorScheme.error
            )
        ) {
            Icon(
                imageVector = Icons.Default.Delete,
                contentDescription = null,
                modifier = Modifier.size(18.dp)
            )
            Spacer(modifier = Modifier.width(8.dp))
            Text("Eliminar Usuario")
        }
    }
    
    // Dialog de confirmación para eliminar
    if (showDialog) {
        AlertDialog(
            onDismissRequest = { showDialog = false },
            title = { Text("Confirmar eliminación") },
            text = { Text("¿Estás seguro de que deseas eliminar a $usuarioInicial?") },
            confirmButton = {
                TextButton(
                    onClick = {
                        val usuarioAEliminar = Usuarios(id, usuarioInicial, emailInicial)
                        viewModel.eliminarUsuario(usuarioAEliminar)
                        showDialog = false
                        navController.popBackStack()
                    }
                ) {
                    Text("Eliminar", color = MaterialTheme.colorScheme.error)
                }
            },
            dismissButton = {
                TextButton(onClick = { showDialog = false }) {
                    Text("Cancelar")
                }
            }
        )
    }
}
```

## Paso 6: MainActivity

### MainActivity.kt - Entry point

```kotlin
package com.ejemplo.crudcompose

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.ui.Modifier
import androidx.lifecycle.ViewModelProvider
import com.ejemplo.crudcompose.data.UsuariosDatabase
import com.ejemplo.crudcompose.navigation.NavManager
import com.ejemplo.crudcompose.ui.theme.CRUDComposeTheme
import com.ejemplo.crudcompose.viewmodels.UsuariosViewModel
import com.ejemplo.crudcompose.viewmodels.UsuariosViewModelFactory

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        
        // Inicializar base de datos
        val database = UsuariosDatabase.getDatabase(applicationContext)
        val dao = database.usuariosDao()
        
        // Inicializar ViewModel con Factory
        val viewModelFactory = UsuariosViewModelFactory(dao)
        val viewModel = ViewModelProvider(this, viewModelFactory)[UsuariosViewModel::class.java]
        
        setContent {
            CRUDComposeTheme {
                Surface(
                    modifier = Modifier.fillMaxSize(),
                    color = MaterialTheme.colorScheme.background
                ) {
                    NavManager(viewModel = viewModel)
                }
            }
        }
    }
}
```

**ViewModelFactory implementación:**

```kotlin
package com.ejemplo.crudcompose.viewmodels

import androidx.lifecycle.ViewModel
import androidx.lifecycle.ViewModelProvider
import com.ejemplo.crudcompose.data.UsuariosDatabaseDao

/**
 * Factory para crear ViewModel con dependencias
 */
class UsuariosViewModelFactory(
    private val dao: UsuariosDatabaseDao
) : ViewModelProvider.Factory {
    
    override fun <T : ViewModel> create(modelClass: Class<T>): T {
        if (modelClass.isAssignableFrom(UsuariosViewModel::class.java)) {
            @Suppress("UNCHECKED_CAST")
            return UsuariosViewModel(dao) as T
        }
        throw IllegalArgumentException("Unknown ViewModel class")
    }
}
```

## Theme (opcional pero recomendado)

### Color.kt

```kotlin
package com.ejemplo.crudcompose.ui.theme

import androidx.compose.ui.graphics.Color

val Purple80 = Color(0xFFD0BCFF)
val PurpleGrey80 = Color(0xFFCCC2DC)
val Pink80 = Color(0xFFEFB8C8)

val Purple40 = Color(0xFF6650a4)
val PurpleGrey40 = Color(0xFF625b71)
val Pink40 = Color(0xFF7D5260)
```

### Theme.kt

```kotlin
package com.ejemplo.crudcompose.ui.theme

import android.app.Activity
import android.os.Build
import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.dynamicDarkColorScheme
import androidx.compose.material3.dynamicLightColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.runtime.SideEffect
import androidx.compose.ui.graphics.toArgb
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalView
import androidx.core.view.WindowCompat

private val DarkColorScheme = darkColorScheme(
    primary = Purple80,
    secondary = PurpleGrey80,
    tertiary = Pink80
)

private val LightColorScheme = lightColorScheme(
    primary = Purple40,
    secondary = PurpleGrey40,
    tertiary = Pink40
)

@Composable
fun CRUDComposeTheme(
    darkTheme: Boolean = isSystemInDarkTheme(),
    dynamicColor: Boolean = true,
    content: @Composable () -> Unit
) {
    val colorScheme = when {
        dynamicColor && Build.VERSION.SDK_INT >= Build.VERSION_CODES.S -> {
            val context = LocalContext.current
            if (darkTheme) dynamicDarkColorScheme(context) else dynamicLightColorScheme(context)
        }
        darkTheme -> DarkColorScheme
        else -> LightColorScheme
    }
    
    val view = LocalView.current
    if (!view.isInEditMode) {
        SideEffect {
            val window = (view.context as Activity).window
            window.statusBarColor = colorScheme.primary.toArgb()
            WindowCompat.getInsetsController(window, view).isAppearanceLightStatusBars = darkTheme
        }
    }

    MaterialTheme(
        colorScheme = colorScheme,
        typography = Typography,
        content = content
    )
}
```

## Mejores prácticas implementadas

### 1. Arquitectura MVVM

```kotlin
/**
 * ✅ Separación de responsabilidades:
 * 
 * View (Composables):
 * - Solo renderiza UI
 * - No contiene lógica de negocio
 * - Observa estado del ViewModel
 * 
 * ViewModel:
 * - Maneja estado de UI
 * - Ejecuta operaciones CRUD
 * - Sobrevive a cambios de configuración
 * 
 * Repository (DAO):
 * - Acceso a datos
 * - Abstracción de fuente de datos
 * - Puede cambiar implementación sin afectar ViewModel
 */
```

### 2. Estado inmutable

```kotlin
/**
 * ✅ State es data class inmutable:
 */
data class UsuariosState(
    val listaUsuarios: List<Usuarios> = emptyList()
)

// Cada cambio crea nueva instancia
state = state.copy(listaUsuarios = nuevaLista)

// Beneficios:
// - Compose detecta cambios fácilmente
// - Predecible
// - Fácil debugging
// - Time-travel debugging posible
```

### 3. Coroutines y Flow

```kotlin
/**
 * ✅ Flow para reactividad:
 */
@Query("SELECT * FROM usuarios")
fun getAllUsuarios(): Flow<List<Usuarios>>

// Flow emite automáticamente cuando BD cambia
// No necesitas refrescar manualmente la lista

/**
 * ✅ viewModelScope para operaciones:
 */
viewModelScope.launch {
    dao.insert(usuario)
}
// Se cancela automáticamente cuando ViewModel se destruye
```

### 4. Validación de formularios

```kotlin
/**
 * ✅ Validación antes de guardar:
 */
when {
    usuario.isBlank() -> errorUsuario = true
    email.isBlank() || !Patterns.EMAIL_ADDRESS.matcher(email).matches() -> {
        errorEmail = true
    }
    else -> {
        // Guardar
    }
}
```

### 5. Confirmación de acciones destructivas

```kotlin
/**
 * ✅ AlertDialog para confirmar eliminación:
 */
AlertDialog(
    title = { Text("Confirmar eliminación") },
    text = { Text("¿Estás seguro?") },
    confirmButton = {
        TextButton(onClick = { /* Eliminar */ }) {
            Text("Eliminar")
        }
    }
)
```

## Ejecución y pruebas

### Compilar y ejecutar

```bash
# Desde Android Studio:
1. Abrir proyecto
2. Sync Gradle (automático o File → Sync Project with Gradle Files)
3. Run → Run 'app'

# Desde terminal:
./gradlew assembleDebug
./gradlew installDebug
adb shell am start -n com.ejemplo.crudcompose/.MainActivity
```

### Probar funcionalidades

```
✅ Checklist de pruebas:

1. Agregar usuario:
   ☑ Click en FAB (+)
   ☑ Llenar campos
   ☑ Guardar
   ☑ Verificar que aparece en lista

2. Editar usuario:
   ☑ Click en botón Edit (✏️)
   ☑ Modificar datos
   ☑ Actualizar
   ☑ Verificar cambios en lista

3. Eliminar usuario:
   ☑ Click en botón Delete (🗑️)
   ☑ Confirmar en dialog
   ☑ Verificar que desaparece de lista

4. Persistencia:
   ☑ Agregar usuarios
   ☑ Cerrar app (swipe)
   ☑ Abrir de nuevo
   ☑ Verificar que datos persisten

5. Rotación:
   ☑ Agregar usuarios
   ☑ Rotar pantalla
   ☑ Verificar que lista se mantiene

6. Validación:
   ☑ Intentar guardar sin nombre
   ☑ Intentar guardar con email inválido
   ☑ Verificar mensajes de error
```

### Verificar base de datos

```bash
# 1. Extraer base de datos del emulador
adb exec-out run-as com.ejemplo.crudcompose cat databases/usuarios_database > usuarios.db

# 2. Abrir con DB Browser for SQLite
# Verificar:
# - Tabla "usuarios" existe
# - Columnas: id, usuario, email
# - Datos insertados correctamente

# 3. Inspeccionar con sqlite3
adb shell
run-as com.ejemplo.crudcompose
cd databases
sqlite3 usuarios_database
.tables
SELECT * FROM usuarios;
.quit
```

## Troubleshooting

### Problema 1: Error de compilación con kapt

```
Error:
Execution failed for task ':app:kaptDebugKotlin'

Solución:
✅ Verificar plugin kapt en build.gradle:
plugins {
    id 'kotlin-kapt'
}

✅ Sync Gradle de nuevo
✅ Limpiar proyecto: Build → Clean Project
```

### Problema 2: ViewModel no retiene estado

```
Síntoma:
Lista se borra al rotar pantalla

Causa:
ViewModel no se está usando correctamente

Solución:
✅ Usar ViewModelProvider con Factory
✅ No crear ViewModel con constructor directamente
✅ Obtener ViewModel en Activity, no en Composable
```

### Problema 3: Navegación no funciona

```
Error:
java.lang.IllegalArgumentException: Navigation destination is unknown

Solución:
✅ Verificar que ruta en navigate() coincide con composable()
navController.navigate("agregar")  // Debe existir composable("agregar")

✅ Para rutas con argumentos, verificar formato:
navController.navigate("editar/$id/$usuario/$email")
composable("editar/{id}/{usuario}/{email}") { }
```

### Problema 4: Flow no se actualiza

```
Síntoma:
Lista no se refresca automáticamente al agregar/eliminar

Causa:
No se está recolectando el Flow

Solución:
✅ Verificar init block en ViewModel:
init {
    viewModelScope.launch {
        dao.getAllUsuarios().collectLatest { usuarios →
            state = state.copy(listaUsuarios = usuarios)
        }
    }
}
```

### Problema 5: Crash al abrir EditarView

```
Error:
java.lang.NumberFormatException: For input string: "{id}"

Causa:
Argumentos no se están parseando correctamente

Solución:
✅ Verificar que argumentos están declarados:
composable(
    route = "editar/{id}/{usuario}/{email}",
    arguments = listOf(
        navArgument("id") { type = NavType.LongType }
    )
)

✅ Obtener con tipo correcto:
val id = backStackEntry.arguments?.getLong("id") ?: 0L
```

## Mejoras adicionales

### 1. Búsqueda en tiempo real

```kotlin
// En UsuariosState:
data class UsuariosState(
    val listaUsuarios: List<Usuarios> = emptyList(),
    val searchQuery: String = "",
    val filteredUsuarios: List<Usuarios> = emptyList()
)

// En ViewModel:
fun updateSearchQuery(query: String) {
    state = state.copy(
        searchQuery = query,
        filteredUsuarios = if (query.isEmpty()) {
            state.listaUsuarios
        } else {
            state.listaUsuarios.filter {
                it.usuario.contains(query, ignoreCase = true) ||
                it.email.contains(query, ignoreCase = true)
            }
        }
    )
}

// En InicioView:
OutlinedTextField(
    value = state.searchQuery,
    onValueChange = { viewModel.updateSearchQuery(it) },
    label = { Text("Buscar") },
    leadingIcon = { Icon(Icons.Default.Search, null) }
)
```

### 2. Swipe to delete

```kotlin
// Agregar dependencia:
implementation "me.saket.swipe:swipe:1.2.0"

// En UsuarioItem:
SwipeableActionsBox(
    endActions = listOf(
        SwipeAction(
            icon = { Icon(Icons.Default.Delete, null) },
            background = Color.Red,
            onSwipe = { onDeleteClick() }
        )
    )
) {
    // Contenido del item
}
```

### 3. Ordenamiento

```kotlin
// En ViewModel:
enum class SortOrder {
    BY_NAME_ASC,
    BY_NAME_DESC,
    BY_EMAIL_ASC,
    BY_EMAIL_DESC
}

fun sortUsuarios(order: SortOrder) {
    state = state.copy(
        listaUsuarios = when (order) {
            SortOrder.BY_NAME_ASC -> state.listaUsuarios.sortedBy { it.usuario }
            SortOrder.BY_NAME_DESC -> state.listaUsuarios.sortedByDescending { it.usuario }
            SortOrder.BY_EMAIL_ASC -> state.listaUsuarios.sortedBy { it.email }
            SortOrder.BY_EMAIL_DESC -> state.listaUsuarios.sortedByDescending { it.email }
        }
    )
}
```

### 4. Pull to refresh

```kotlin
// Agregar dependencia:
implementation "com.google.accompanist:accompanist-swiperefresh:0.32.0"

// En InicioView:
var refreshing by remember { mutableStateOf(false) }

SwipeRefresh(
    state = rememberSwipeRefreshState(refreshing),
    onRefresh = {
        refreshing = true
        // Recargar datos
        refreshing = false
    }
) {
    // LazyColumn
}
```

## Recursos adicionales

```
📚 Documentación oficial:
- Jetpack Compose: https://developer.android.com/jetpack/compose
- Room Database: https://developer.android.com/training/data-storage/room
- Navigation Compose: https://developer.android.com/jetpack/compose/navigation
- ViewModel: https://developer.android.com/topic/libraries/architecture/viewmodel

🎓 Tutoriales:
- Compose Pathway: https://developer.android.com/courses/pathways/compose
- Codelab Room: https://developer.android.com/codelabs/android-room-with-a-view-kotlin

📖 Samples:
- Now in Android: https://github.com/android/nowinandroid
- Compose Samples: https://github.com/android/compose-samples

🛠️ Herramientas:
- Compose Preview
- Layout Inspector
- Database Inspector (View → Tool Windows → Database Inspector)
```

## Conclusión

Has implementado una aplicación CRUD completa con la arquitectura moderna de Android:

**✅ Tecnologías implementadas:**

1. **Jetpack Compose:**
   - UI declarativa y reactiva
   - Material Design 3
   - Navigation type-safe

2. **Room Database:**
   - Persistencia local
   - Type-safe queries
   - Flow para reactividad automática

3. **MVVM Architecture:**
   - Separación de responsabilidades
   - Estado centralizado
   - Lifecycle-aware components

4. **Kotlin Coroutines:**
   - Operaciones asíncronas
   - viewModelScope management
   - Flow para streams reactivos

**✅ Operaciones CRUD completas:**

```
CREATE:  AgregarView → viewModel.agregarUsuario() → dao.insert()
READ:    InicioView → Flow<List> → State → LazyColumn
UPDATE:  EditarView → viewModel.actualizarUsuario() → dao.update()
DELETE:  IconButton → viewModel.eliminarUsuario() → dao.delete()
```

**✅ Características profesionales:**

- Navegación con argumentos
- Validación de formularios
- Confirmación de acciones destructivas
- Estado vacío (empty state)
- Material Design 3
- Persistencia automática

**✅ Siguiente nivel:**

Para mejorar aún más:
- Repository pattern para abstracción adicional
- Dependency Injection con Hilt
- Unit testing con JUnit y Mockito
- UI testing con Compose Test
- Paginación con Paging 3
- Sincronización con backend (Retrofit + WorkManager)

Esta es la base sólida para cualquier aplicación Android moderna con persistencia local.

---

**Fecha:** 10-2022
**Referencia:** [CRUD completo en Android con Jetpack Compose y Room](https://www.youtube.com/watch?v=XbV2NwYIeXg)

