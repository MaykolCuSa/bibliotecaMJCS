# Implementación de Room Database en Android con Kotlin

Guía completa sobre Room Database, la biblioteca oficial de persistencia de Google para Android que funciona como una capa de abstracción sobre SQLite. Aprende a implementar bases de datos locales con Entities, DAOs, Migraciones, Relaciones, TypeConverters, integración con ViewModels, Flow reactivo, y testing completo de base de datos en aplicaciones Android modernas.

## Introducción

Room es la solución de persistencia recomendada por Google para aplicaciones Android. Proporciona una capa de abstracción sobre SQLite que facilita el acceso a bases de datos mientras mantiene la potencia de SQL puro.

```
🗄️ ¿Por qué Room?

Ventajas sobre SQLite puro:
✅ Verificación de consultas SQL en tiempo de compilación
✅ Menos código repetitivo (boilerplate)
✅ Integración perfecta con LiveData y Flow
✅ Anotaciones claras y simples
✅ Migraciones de esquema facilitadas
✅ Type safety para consultas
✅ Testing más sencillo

SQLite crudo:
❌ Errores SQL solo en runtime
❌ Mucho código manual
❌ Propenso a errores
❌ Difícil mantenimiento
```

**Comparativa de código:**

```kotlin
// ❌ SQLite puro - Mucho código manual
val db = dbHelper.writableDatabase
val values = ContentValues().apply {
    put("nombre", "Juan")
    put("apellido", "Pérez")
}
db.insert("usuarios", null, values)
db.close()

// ✅ Room - Simple y type-safe
database.usuarioDao().insertar(Usuario(nombre = "Juan", apellido = "Pérez"))
```

## Arquitectura de Room

### Los tres componentes principales

```
┌──────────────────────────────────────┐
│         @Database                     │
│    (Punto de acceso principal)       │
│  - Define versión de esquema         │
│  - Lista de entidades                │
│  - Provee DAOs                       │
└──────────────────────────────────────┘
              ↕
┌──────────────────────────────────────┐
│            @Dao                       │
│   (Interfaz de operaciones)          │
│  - SELECT, INSERT, UPDATE, DELETE    │
│  - Consultas personalizadas          │
│  - Retorna Flow/LiveData             │
└──────────────────────────────────────┘
              ↕
┌──────────────────────────────────────┐
│          @Entity                      │
│      (Tabla de la BD)                │
│  - Define estructura                 │
│  - Primary key                       │
│  - Índices                           │
│  - Relaciones                        │
└──────────────────────────────────────┘
```

## Configuración del proyecto

### Paso 1: Agregar dependencias

```kotlin
// build.gradle.kts (Project)
plugins {
    id("com.google.devtools.ksp") version "1.9.20-1.0.14" apply false
}
```

```kotlin
// build.gradle.kts (App)
plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
    id("com.google.devtools.ksp")
}

dependencies {
    val roomVersion = "2.6.1"

    // Room components
    implementation("androidx.room:room-runtime:$roomVersion")
    implementation("androidx.room:room-ktx:$roomVersion")
    ksp("androidx.room:room-compiler:$roomVersion")

    // Opcional - Testing
    testImplementation("androidx.room:room-testing:$roomVersion")

    // Coroutines
    implementation("org.jetbrains.kotlinx:kotlinx-coroutines-android:1.7.3")

    // ViewModel
    implementation("androidx.lifecycle:lifecycle-viewmodel-ktx:2.6.2")
    implementation("androidx.lifecycle:lifecycle-livedata-ktx:2.6.2")
}
```

**KSP vs KAPT:**

```
KSP (Kotlin Symbol Processing):
✅ 2x más rápido que KAPT
✅ Menos uso de memoria
✅ Específico para Kotlin
✅ Recomendado para proyectos nuevos

KAPT (Kotlin Annotation Processing Tool):
⚠️ Más lento
⚠️ Mayor consumo de recursos
✅ Compatible con anotaciones Java
✅ Proyectos legacy

Migración KAPT → KSP:
1. Reemplazar plugin: kapt → ksp
2. Cambiar dependencias: kapt(...) → ksp(...)
3. Sync project
```

### Paso 2: Configurar proguard (opcional)

```properties
# proguard-rules.pro
-keep class * extends androidx.room.RoomDatabase
-keep @androidx.room.Entity class *
-dontwarn androidx.room.paging.**
```

## Implementación paso a paso

### 1. Crear Entity (Tabla)

```kotlin
// data/local/entities/Usuario.kt
package com.example.app.data.local.entities

import androidx.room.ColumnInfo
import androidx.room.Entity
import androidx.room.Index
import androidx.room.PrimaryKey

@Entity(
    tableName = "usuarios",
    indices = [
        Index(value = ["email"], unique = true),  // Índice único para email
        Index(value = ["apellido"])                // Índice para búsquedas rápidas
    ]
)
data class Usuario(
    @PrimaryKey(autoGenerate = true)
    @ColumnInfo(name = "id")
    val id: Int = 0,

    @ColumnInfo(name = "nombre")
    val nombre: String,

    @ColumnInfo(name = "apellido")
    val apellido: String,

    @ColumnInfo(name = "email")
    val email: String,

    @ColumnInfo(name = "edad")
    val edad: Int,

    @ColumnInfo(name = "activo")
    val activo: Boolean = true,

    @ColumnInfo(name = "fecha_registro")
    val fechaRegistro: Long = System.currentTimeMillis()
)
```

**Anotaciones de Entity:**

```kotlin
// Primary Key compuesta (múltiples columnas)
@Entity(primaryKeys = ["nombre", "apellido"])
data class Persona(
    val nombre: String,
    val apellido: String
)

// Ignorar campo (no se guarda en BD)
@Entity
data class Usuario(
    @PrimaryKey val id: Int,
    val nombre: String,
    @Ignore val temporal: String? = null  // No se persiste
)

// Columna con nombre diferente
@Entity(tableName = "users")  // Nombre de tabla
data class Usuario(
    @PrimaryKey 
    @ColumnInfo(name = "user_id")  // Nombre de columna
    val id: Int,
    
    @ColumnInfo(name = "user_name")
    val nombre: String
)

// Valores por defecto
@Entity
data class Producto(
    @PrimaryKey(autoGenerate = true) val id: Int = 0,
    val nombre: String,
    val precio: Double = 0.0,
    val stock: Int = 0
)
```

### 2. Crear DAO (Data Access Object)

```kotlin
// data/local/dao/UsuarioDao.kt
package com.example.app.data.local.dao

import androidx.room.*
import kotlinx.coroutines.flow.Flow

@Dao
interface UsuarioDao {

    // ========== SELECT ==========
    
    @Query("SELECT * FROM usuarios ORDER BY apellido ASC")
    fun obtenerTodos(): Flow<List<Usuario>>

    @Query("SELECT * FROM usuarios WHERE id = :usuarioId")
    suspend fun obtenerPorId(usuarioId: Int): Usuario?

    @Query("SELECT * FROM usuarios WHERE activo = 1")
    fun obtenerActivos(): Flow<List<Usuario>>

    @Query("SELECT * FROM usuarios WHERE apellido LIKE :busqueda || '%'")
    suspend fun buscarPorApellido(busqueda: String): List<Usuario>

    @Query("""
        SELECT * FROM usuarios 
        WHERE nombre LIKE '%' || :query || '%' 
        OR apellido LIKE '%' || :query || '%' 
        OR email LIKE '%' || :query || '%'
    """)
    fun buscar(query: String): Flow<List<Usuario>>

    @Query("SELECT COUNT(*) FROM usuarios")
    suspend fun contarUsuarios(): Int

    @Query("SELECT * FROM usuarios WHERE edad >= :edadMinima AND edad <= :edadMaxima")
    fun obtenerPorRangoEdad(edadMinima: Int, edadMaxima: Int): Flow<List<Usuario>>

    // ========== INSERT ==========
    
    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insertar(usuario: Usuario): Long

    @Insert(onConflict = OnConflictStrategy.IGNORE)
    suspend fun insertarTodos(usuarios: List<Usuario>): List<Long>

    @Insert(onConflict = OnConflictStrategy.ABORT)
    suspend fun insertarOAbortar(usuario: Usuario)

    // ========== UPDATE ==========
    
    @Update
    suspend fun actualizar(usuario: Usuario): Int

    @Query("UPDATE usuarios SET activo = :activo WHERE id = :usuarioId")
    suspend fun cambiarEstado(usuarioId: Int, activo: Boolean): Int

    @Query("UPDATE usuarios SET email = :nuevoEmail WHERE id = :usuarioId")
    suspend fun actualizarEmail(usuarioId: Int, nuevoEmail: String)

    // ========== DELETE ==========
    
    @Delete
    suspend fun eliminar(usuario: Usuario): Int

    @Query("DELETE FROM usuarios WHERE id = :usuarioId")
    suspend fun eliminarPorId(usuarioId: Int): Int

    @Query("DELETE FROM usuarios")
    suspend fun eliminarTodos()

    @Query("DELETE FROM usuarios WHERE activo = 0")
    suspend fun eliminarInactivos(): Int

    // ========== TRANSACCIONES ==========
    
    @Transaction
    suspend fun actualizarMultiples(usuarios: List<Usuario>) {
        usuarios.forEach { actualizar(it) }
    }

    @Transaction
    @Query("SELECT * FROM usuarios WHERE id = :usuarioId")
    suspend fun obtenerUsuarioCompleto(usuarioId: Int): UsuarioConDetalles?
}
```

**Tipos de retorno en DAO:**

```kotlin
@Dao
interface UsuarioDao {
    
    // suspend - Para coroutines (una vez)
    @Query("SELECT * FROM usuarios WHERE id = :id")
    suspend fun obtenerPorId(id: Int): Usuario?
    
    // Flow - Observable reactivo (cambios automáticos)
    @Query("SELECT * FROM usuarios")
    fun obtenerTodos(): Flow<List<Usuario>>
    
    // LiveData - Observable ligado a lifecycle
    @Query("SELECT * FROM usuarios")
    fun obtenerTodosLiveData(): LiveData<List<Usuario>>
    
    // List - Síncrono (NO recomendado en main thread)
    @Query("SELECT * FROM usuarios")
    fun obtenerTodosSync(): List<Usuario>
    
    // Cursor - Para casos especiales
    @Query("SELECT * FROM usuarios")
    fun obtenerCursor(): Cursor
}
```

**Estrategias de conflicto:**

```kotlin
// OnConflictStrategy.REPLACE
// Si existe, reemplaza; si no, inserta
@Insert(onConflict = OnConflictStrategy.REPLACE)
suspend fun insertar(usuario: Usuario)

// OnConflictStrategy.IGNORE
// Si existe, ignora; si no, inserta
@Insert(onConflict = OnConflictStrategy.IGNORE)
suspend fun insertar(usuario: Usuario)

// OnConflictStrategy.ABORT
// Si existe, lanza excepción SQLiteConstraintException
@Insert(onConflict = OnConflictStrategy.ABORT)
suspend fun insertar(usuario: Usuario)
```

### 3. Crear Database

```kotlin
// data/local/AppDatabase.kt
package com.example.app.data.local

import android.content.Context
import androidx.room.Database
import androidx.room.Room
import androidx.room.RoomDatabase
import androidx.room.TypeConverters
import androidx.sqlite.db.SupportSQLiteDatabase
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch

@Database(
    entities = [
        Usuario::class,
        Producto::class,
        Pedido::class
    ],
    version = 1,
    exportSchema = true  // Para migraciones automáticas
)
@TypeConverters(Converters::class)
abstract class AppDatabase : RoomDatabase() {

    abstract fun usuarioDao(): UsuarioDao
    abstract fun productoDao(): ProductoDao
    abstract fun pedidoDao(): PedidoDao

    companion object {
        @Volatile
        private var INSTANCE: AppDatabase? = null

        fun getDatabase(context: Context): AppDatabase {
            return INSTANCE ?: synchronized(this) {
                val instance = Room.databaseBuilder(
                    context.applicationContext,
                    AppDatabase::class.java,
                    "app_database"
                )
                    .fallbackToDestructiveMigration()  // Solo para desarrollo
                    .addCallback(DatabaseCallback())
                    .build()
                
                INSTANCE = instance
                instance
            }
        }

        private class DatabaseCallback : RoomDatabase.Callback() {
            override fun onCreate(db: SupportSQLiteDatabase) {
                super.onCreate(db)
                // Insertar datos iniciales
                INSTANCE?.let { database ->
                    CoroutineScope(Dispatchers.IO).launch {
                        populateDatabase(database)
                    }
                }
            }
        }

        private suspend fun populateDatabase(database: AppDatabase) {
            val usuarioDao = database.usuarioDao()
            
            // Insertar usuarios de prueba
            val usuarios = listOf(
                Usuario(nombre = "Juan", apellido = "Pérez", email = "juan@email.com", edad = 25),
                Usuario(nombre = "María", apellido = "García", email = "maria@email.com", edad = 30),
                Usuario(nombre = "Pedro", apellido = "López", email = "pedro@email.com", edad = 28)
            )
            
            usuarioDao.insertarTodos(usuarios)
        }
    }
}
```

**Patrón Singleton explicado:**

```kotlin
/**
 * Singleton con Double-Checked Locking
 * 
 * @Volatile: Asegura visibilidad entre threads
 * synchronized: Bloquea acceso concurrente
 * 
 * Flujo:
 * 1. Verificar si INSTANCE existe (rápido)
 * 2. Si no existe, entrar a bloque synchronized
 * 3. Verificar nuevamente (por si otro thread creó instancia)
 * 4. Crear instancia
 * 5. Retornar
 */

@Volatile
private var INSTANCE: AppDatabase? = null

fun getDatabase(context: Context): AppDatabase {
    return INSTANCE ?: synchronized(this) {
        val instance = Room.databaseBuilder(...)
            .build()
        INSTANCE = instance
        instance
    }
}
```

### 4. Usar desde Activity/Fragment

```kotlin
// MainActivity.kt
package com.example.app

import android.os.Bundle
import androidx.appcompat.app.AppCompatActivity
import androidx.lifecycle.lifecycleScope
import com.example.app.data.local.AppDatabase
import com.example.app.data.local.entities.Usuario
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext

class MainActivity : AppCompatActivity() {

    private lateinit var database: AppDatabase

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_main)

        database = AppDatabase.getDatabase(this)

        // Insertar usuario
        lifecycleScope.launch {
            insertarUsuario()
        }

        // Obtener usuarios con Flow
        lifecycleScope.launch {
            database.usuarioDao().obtenerTodos().collect { usuarios ->
                // Actualizar UI con lista
                mostrarUsuarios(usuarios)
            }
        }
    }

    private suspend fun insertarUsuario() {
        withContext(Dispatchers.IO) {
            val usuario = Usuario(
                nombre = "Carlos",
                apellido = "Rodríguez",
                email = "carlos@email.com",
                edad = 32
            )
            
            val id = database.usuarioDao().insertar(usuario)
            println("Usuario insertado con ID: $id")
        }
    }

    private fun mostrarUsuarios(usuarios: List<Usuario>) {
        usuarios.forEach { usuario ->
            println("${usuario.nombre} ${usuario.apellido} - ${usuario.email}")
        }
    }
}
```

### 5. Integración con ViewModel

```kotlin
// data/repository/UsuarioRepository.kt
package com.example.app.data.repository

import com.example.app.data.local.dao.UsuarioDao
import com.example.app.data.local.entities.Usuario
import kotlinx.coroutines.flow.Flow
import javax.inject.Inject
import javax.inject.Singleton

@Singleton
class UsuarioRepository @Inject constructor(
    private val usuarioDao: UsuarioDao
) {
    val usuarios: Flow<List<Usuario>> = usuarioDao.obtenerTodos()

    suspend fun insertar(usuario: Usuario) {
        usuarioDao.insertar(usuario)
    }

    suspend fun actualizar(usuario: Usuario) {
        usuarioDao.actualizar(usuario)
    }

    suspend fun eliminar(usuario: Usuario) {
        usuarioDao.eliminar(usuario)
    }

    suspend fun obtenerPorId(id: Int): Usuario? {
        return usuarioDao.obtenerPorId(id)
    }

    fun buscar(query: String): Flow<List<Usuario>> {
        return usuarioDao.buscar(query)
    }
}
```

```kotlin
// ui/usuarios/UsuariosViewModel.kt
package com.example.app.ui.usuarios

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.example.app.data.local.entities.Usuario
import com.example.app.data.repository.UsuarioRepository
import dagger.hilt.android.lifecycle.HiltViewModel
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.catch
import kotlinx.coroutines.launch
import javax.inject.Inject

@HiltViewModel
class UsuariosViewModel @Inject constructor(
    private val repository: UsuarioRepository
) : ViewModel() {

    private val _usuarios = MutableStateFlow<List<Usuario>>(emptyList())
    val usuarios: StateFlow<List<Usuario>> = _usuarios

    private val _estado = MutableStateFlow<EstadoUI>(EstadoUI.Cargando)
    val estado: StateFlow<EstadoUI> = _estado

    init {
        cargarUsuarios()
    }

    private fun cargarUsuarios() {
        viewModelScope.launch {
            repository.usuarios
                .catch { e ->
                    _estado.value = EstadoUI.Error(e.message ?: "Error desconocido")
                }
                .collect { listaUsuarios ->
                    _usuarios.value = listaUsuarios
                    _estado.value = EstadoUI.Exito
                }
        }
    }

    fun agregarUsuario(usuario: Usuario) {
        viewModelScope.launch {
            try {
                repository.insertar(usuario)
            } catch (e: Exception) {
                _estado.value = EstadoUI.Error(e.message ?: "Error al insertar")
            }
        }
    }

    fun actualizarUsuario(usuario: Usuario) {
        viewModelScope.launch {
            try {
                repository.actualizar(usuario)
            } catch (e: Exception) {
                _estado.value = EstadoUI.Error(e.message ?: "Error al actualizar")
            }
        }
    }

    fun eliminarUsuario(usuario: Usuario) {
        viewModelScope.launch {
            try {
                repository.eliminar(usuario)
            } catch (e: Exception) {
                _estado.value = EstadoUI.Error(e.message ?: "Error al eliminar")
            }
        }
    }

    fun buscarUsuarios(query: String) {
        viewModelScope.launch {
            repository.buscar(query)
                .collect { resultados ->
                    _usuarios.value = resultados
                }
        }
    }
}

sealed class EstadoUI {
    object Cargando : EstadoUI()
    object Exito : EstadoUI()
    data class Error(val mensaje: String) : EstadoUI()
}
```

```kotlin
// ui/usuarios/UsuariosActivity.kt
package com.example.app.ui.usuarios

import android.os.Bundle
import androidx.activity.viewModels
import androidx.appcompat.app.AppCompatActivity
import androidx.lifecycle.lifecycleScope
import androidx.recyclerview.widget.LinearLayoutManager
import com.example.app.databinding.ActivityUsuariosBinding
import dagger.hilt.android.AndroidEntryPoint
import kotlinx.coroutines.launch

@AndroidEntryPoint
class UsuariosActivity : AppCompatActivity() {

    private lateinit var binding: ActivityUsuariosBinding
    private val viewModel: UsuariosViewModel by viewModels()
    private lateinit var adapter: UsuariosAdapter

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityUsuariosBinding.inflate(layoutInflater)
        setContentView(binding.root)

        setupRecyclerView()
        observeViewModel()
        setupListeners()
    }

    private fun setupRecyclerView() {
        adapter = UsuariosAdapter(
            onItemClick = { usuario ->
                // Editar usuario
            },
            onDeleteClick = { usuario ->
                viewModel.eliminarUsuario(usuario)
            }
        )

        binding.recyclerView.apply {
            layoutManager = LinearLayoutManager(this@UsuariosActivity)
            adapter = this@UsuariosActivity.adapter
        }
    }

    private fun observeViewModel() {
        lifecycleScope.launch {
            viewModel.usuarios.collect { usuarios ->
                adapter.submitList(usuarios)
            }
        }

        lifecycleScope.launch {
            viewModel.estado.collect { estado ->
                when (estado) {
                    is EstadoUI.Cargando -> {
                        // Mostrar loading
                    }
                    is EstadoUI.Exito -> {
                        // Ocultar loading
                    }
                    is EstadoUI.Error -> {
                        // Mostrar error
                    }
                }
            }
        }
    }

    private fun setupListeners() {
        binding.fabAgregar.setOnClickListener {
            // Abrir diálogo para agregar usuario
        }
    }
}
```

## Relaciones entre tablas

### One-to-Many (Uno a Muchos)

```kotlin
// Usuario tiene muchos Pedidos
@Entity(tableName = "usuarios")
data class Usuario(
    @PrimaryKey(autoGenerate = true) val id: Int = 0,
    val nombre: String
)

@Entity(
    tableName = "pedidos",
    foreignKeys = [
        ForeignKey(
            entity = Usuario::class,
            parentColumns = ["id"],
            childColumns = ["usuario_id"],
            onDelete = ForeignKey.CASCADE  // Si se elimina usuario, elimina pedidos
        )
    ],
    indices = [Index("usuario_id")]
)
data class Pedido(
    @PrimaryKey(autoGenerate = true) val id: Int = 0,
    @ColumnInfo(name = "usuario_id") val usuarioId: Int,
    val total: Double,
    val fecha: Long
)

// Clase para consulta con relación
data class UsuarioConPedidos(
    @Embedded val usuario: Usuario,
    @Relation(
        parentColumn = "id",
        entityColumn = "usuario_id"
    )
    val pedidos: List<Pedido>
)

// DAO
@Dao
interface UsuarioDao {
    @Transaction
    @Query("SELECT * FROM usuarios WHERE id = :usuarioId")
    suspend fun obtenerUsuarioConPedidos(usuarioId: Int): UsuarioConPedidos?

    @Transaction
    @Query("SELECT * FROM usuarios")
    fun obtenerTodosConPedidos(): Flow<List<UsuarioConPedidos>>
}
```

### Many-to-Many (Muchos a Muchos)

```kotlin
// Estudiante y Curso (muchos a muchos)
@Entity(tableName = "estudiantes")
data class Estudiante(
    @PrimaryKey(autoGenerate = true) val id: Int = 0,
    val nombre: String
)

@Entity(tableName = "cursos")
data class Curso(
    @PrimaryKey(autoGenerate = true) val id: Int = 0,
    val nombre: String
)

// Tabla intermedia
@Entity(
    tableName = "estudiante_curso",
    primaryKeys = ["estudiante_id", "curso_id"],
    foreignKeys = [
        ForeignKey(
            entity = Estudiante::class,
            parentColumns = ["id"],
            childColumns = ["estudiante_id"],
            onDelete = ForeignKey.CASCADE
        ),
        ForeignKey(
            entity = Curso::class,
            parentColumns = ["id"],
            childColumns = ["curso_id"],
            onDelete = ForeignKey.CASCADE
        )
    ],
    indices = [
        Index("estudiante_id"),
        Index("curso_id")
    ]
)
data class EstudianteCursoCrossRef(
    @ColumnInfo(name = "estudiante_id") val estudianteId: Int,
    @ColumnInfo(name = "curso_id") val cursoId: Int
)

// Consulta de estudiante con sus cursos
data class EstudianteConCursos(
    @Embedded val estudiante: Estudiante,
    @Relation(
        parentColumn = "id",
        entityColumn = "id",
        associateBy = Junction(
            value = EstudianteCursoCrossRef::class,
            parentColumn = "estudiante_id",
            entityColumn = "curso_id"
        )
    )
    val cursos: List<Curso>
)

// DAO
@Dao
interface EstudianteDao {
    @Transaction
    @Query("SELECT * FROM estudiantes WHERE id = :estudianteId")
    suspend fun obtenerEstudianteConCursos(estudianteId: Int): EstudianteConCursos?

    @Insert
    suspend fun inscribirEstudianteEnCurso(crossRef: EstudianteCursoCrossRef)

    @Delete
    suspend fun desinscribirEstudianteDeCurso(crossRef: EstudianteCursoCrossRef)
}
```

### One-to-One (Uno a Uno)

```kotlin
// Usuario con un Perfil
@Entity(tableName = "usuarios")
data class Usuario(
    @PrimaryKey(autoGenerate = true) val id: Int = 0,
    val nombre: String
)

@Entity(
    tableName = "perfiles",
    foreignKeys = [
        ForeignKey(
            entity = Usuario::class,
            parentColumns = ["id"],
            childColumns = ["usuario_id"],
            onDelete = ForeignKey.CASCADE
        )
    ],
    indices = [Index("usuario_id", unique = true)]  // Único para 1:1
)
data class Perfil(
    @PrimaryKey(autoGenerate = true) val id: Int = 0,
    @ColumnInfo(name = "usuario_id") val usuarioId: Int,
    val biografia: String,
    val avatar: String?
)

data class UsuarioConPerfil(
    @Embedded val usuario: Usuario,
    @Relation(
        parentColumn = "id",
        entityColumn = "usuario_id"
    )
    val perfil: Perfil?
)
```

## TypeConverters para tipos complejos

```kotlin
// data/local/converters/Converters.kt
package com.example.app.data.local.converters

import androidx.room.TypeConverter
import com.google.gson.Gson
import com.google.gson.reflect.TypeToken
import java.util.Date

class Converters {

    private val gson = Gson()

    // Date ↔ Long
    @TypeConverter
    fun fromTimestamp(value: Long?): Date? {
        return value?.let { Date(it) }
    }

    @TypeConverter
    fun dateToTimestamp(date: Date?): Long? {
        return date?.time
    }

    // List<String> ↔ String
    @TypeConverter
    fun fromStringList(value: List<String>?): String? {
        return gson.toJson(value)
    }

    @TypeConverter
    fun toStringList(value: String?): List<String>? {
        val listType = object : TypeToken<List<String>>() {}.type
        return gson.fromJson(value, listType)
    }

    // Map<String, Any> ↔ String
    @TypeConverter
    fun fromMap(value: Map<String, Any>?): String? {
        return gson.toJson(value)
    }

    @TypeConverter
    fun toMap(value: String?): Map<String, Any>? {
        val mapType = object : TypeToken<Map<String, Any>>() {}.type
        return gson.fromJson(value, mapType)
    }

    // Enum ↔ String
    @TypeConverter
    fun fromEstado(value: EstadoPedido?): String? {
        return value?.name
    }

    @TypeConverter
    fun toEstado(value: String?): EstadoPedido? {
        return value?.let { EstadoPedido.valueOf(it) }
    }
}

enum class EstadoPedido {
    PENDIENTE, EN_PROCESO, ENVIADO, ENTREGADO, CANCELADO
}

// Uso en Entity
@Entity(tableName = "pedidos")
data class Pedido(
    @PrimaryKey(autoGenerate = true) val id: Int = 0,
    val fecha: Date,                          // Convertido automáticamente
    val estado: EstadoPedido,                 // Convertido automáticamente
    val items: List<String>,                  // Convertido automáticamente
    val metadata: Map<String, Any>            // Convertido automáticamente
)
```

## Migraciones de base de datos

### Migración básica

```kotlin
// Versión 1 → 2: Agregar columna 'telefono'
val MIGRATION_1_2 = object : Migration(1, 2) {
    override fun migrate(database: SupportSQLiteDatabase) {
        database.execSQL(
            "ALTER TABLE usuarios ADD COLUMN telefono TEXT DEFAULT '' NOT NULL"
        )
    }
}

// Versión 2 → 3: Crear nueva tabla
val MIGRATION_2_3 = object : Migration(2, 3) {
    override fun migrate(database: SupportSQLiteDatabase) {
        database.execSQL(
            """
            CREATE TABLE IF NOT EXISTS productos (
                id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL,
                nombre TEXT NOT NULL,
                precio REAL NOT NULL,
                stock INTEGER NOT NULL DEFAULT 0
            )
            """.trimIndent()
        )
    }
}

// Versión 3 → 4: Eliminar columna (recrear tabla)
val MIGRATION_3_4 = object : Migration(3, 4) {
    override fun migrate(database: SupportSQLiteDatabase) {
        // 1. Crear tabla temporal
        database.execSQL(
            """
            CREATE TABLE usuarios_temp (
                id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL,
                nombre TEXT NOT NULL,
                apellido TEXT NOT NULL,
                email TEXT NOT NULL
            )
            """.trimIndent()
        )

        // 2. Copiar datos
        database.execSQL(
            """
            INSERT INTO usuarios_temp (id, nombre, apellido, email)
            SELECT id, nombre, apellido, email FROM usuarios
            """.trimIndent()
        )

        // 3. Eliminar tabla original
        database.execSQL("DROP TABLE usuarios")

        // 4. Renombrar temporal
        database.execSQL("ALTER TABLE usuarios_temp RENAME TO usuarios")
    }
}

// Aplicar en Database
@Database(
    entities = [Usuario::class, Producto::class],
    version = 4
)
abstract class AppDatabase : RoomDatabase() {
    
    companion object {
        fun getDatabase(context: Context): AppDatabase {
            return Room.databaseBuilder(
                context.applicationContext,
                AppDatabase::class.java,
                "app_database"
            )
                .addMigrations(MIGRATION_1_2, MIGRATION_2_3, MIGRATION_3_4)
                // .fallbackToDestructiveMigration()  // Solo para desarrollo
                .build()
        }
    }
}
```

### Migraciones automáticas

```kotlin
// build.gradle.kts
android {
    defaultConfig {
        // Exportar esquema para testing de migraciones
        javaCompileOptions {
            annotationProcessorOptions {
                arguments["room.schemaLocation"] = "$projectDir/schemas"
            }
        }
    }
}

// Room genera JSONs con esquema en cada versión
// Útil para debugging y testing de migraciones
```

## Testing de Room

### Test de DAO

```kotlin
// test/data/local/dao/UsuarioDaoTest.kt
package com.example.app.data.local.dao

import android.content.Context
import androidx.room.Room
import androidx.test.core.app.ApplicationProvider
import androidx.test.ext.junit.runners.AndroidJUnit4
import com.example.app.data.local.AppDatabase
import com.example.app.data.local.entities.Usuario
import kotlinx.coroutines.flow.first
import kotlinx.coroutines.test.runTest
import org.junit.After
import org.junit.Assert.*
import org.junit.Before
import org.junit.Test
import org.junit.runner.RunWith

@RunWith(AndroidJUnit4::class)
class UsuarioDaoTest {

    private lateinit var database: AppDatabase
    private lateinit var usuarioDao: UsuarioDao

    @Before
    fun createDb() {
        val context = ApplicationProvider.getApplicationContext<Context>()
        database = Room.inMemoryDatabaseBuilder(
            context,
            AppDatabase::class.java
        )
            .allowMainThreadQueries()  // Solo para tests
            .build()
        
        usuarioDao = database.usuarioDao()
    }

    @After
    fun closeDb() {
        database.close()
    }

    @Test
    fun insertarUsuario_retornaIdValido() = runTest {
        // Given
        val usuario = Usuario(
            nombre = "Test",
            apellido = "Usuario",
            email = "test@email.com",
            edad = 25
        )

        // When
        val id = usuarioDao.insertar(usuario)

        // Then
        assertTrue(id > 0)
    }

    @Test
    fun obtenerTodos_retornaListaVacia_cuandoNoHayUsuarios() = runTest {
        // When
        val usuarios = usuarioDao.obtenerTodos().first()

        // Then
        assertTrue(usuarios.isEmpty())
    }

    @Test
    fun obtenerTodos_retornaUsuarios_despuesDeInsertar() = runTest {
        // Given
        val usuario1 = Usuario(nombre = "Juan", apellido = "Pérez", email = "juan@email.com", edad = 25)
        val usuario2 = Usuario(nombre = "María", apellido = "García", email = "maria@email.com", edad = 30)
        
        usuarioDao.insertar(usuario1)
        usuarioDao.insertar(usuario2)

        // When
        val usuarios = usuarioDao.obtenerTodos().first()

        // Then
        assertEquals(2, usuarios.size)
    }

    @Test
    fun obtenerPorId_retornaUsuarioCorrecto() = runTest {
        // Given
        val usuario = Usuario(nombre = "Test", apellido = "Usuario", email = "test@email.com", edad = 25)
        val id = usuarioDao.insertar(usuario)

        // When
        val usuarioObtenido = usuarioDao.obtenerPorId(id.toInt())

        // Then
        assertNotNull(usuarioObtenido)
        assertEquals("Test", usuarioObtenido?.nombre)
        assertEquals("Usuario", usuarioObtenido?.apellido)
    }

    @Test
    fun actualizar_modificaUsuarioCorrectamente() = runTest {
        // Given
        val usuario = Usuario(nombre = "Test", apellido = "Usuario", email = "test@email.com", edad = 25)
        val id = usuarioDao.insertar(usuario)
        
        // When
        val usuarioActualizado = usuario.copy(id = id.toInt(), nombre = "Modificado")
        usuarioDao.actualizar(usuarioActualizado)
        val resultado = usuarioDao.obtenerPorId(id.toInt())

        // Then
        assertEquals("Modificado", resultado?.nombre)
    }

    @Test
    fun eliminar_borraUsuarioCorrectamente() = runTest {
        // Given
        val usuario = Usuario(nombre = "Test", apellido = "Usuario", email = "test@email.com", edad = 25)
        val id = usuarioDao.insertar(usuario)

        // When
        val usuarioAEliminar = usuario.copy(id = id.toInt())
        usuarioDao.eliminar(usuarioAEliminar)
        val resultado = usuarioDao.obtenerPorId(id.toInt())

        // Then
        assertNull(resultado)
    }

    @Test
    fun buscar_encuentraUsuariosPorNombre() = runTest {
        // Given
        val usuario1 = Usuario(nombre = "Juan", apellido = "Pérez", email = "juan@email.com", edad = 25)
        val usuario2 = Usuario(nombre = "María", apellido = "García", email = "maria@email.com", edad = 30)
        val usuario3 = Usuario(nombre = "Juan", apellido = "López", email = "juan2@email.com", edad = 28)
        
        usuarioDao.insertar(usuario1)
        usuarioDao.insertar(usuario2)
        usuarioDao.insertar(usuario3)

        // When
        val resultados = usuarioDao.buscar("Juan").first()

        // Then
        assertEquals(2, resultados.size)
        assertTrue(resultados.all { it.nombre.contains("Juan") })
    }

    @Test
    fun contarUsuarios_retornaCantidadCorrecta() = runTest {
        // Given
        usuarioDao.insertar(Usuario(nombre = "Test1", apellido = "U1", email = "test1@email.com", edad = 25))
        usuarioDao.insertar(Usuario(nombre = "Test2", apellido = "U2", email = "test2@email.com", edad = 30))
        usuarioDao.insertar(Usuario(nombre = "Test3", apellido = "U3", email = "test3@email.com", edad = 28))

        // When
        val cantidad = usuarioDao.contarUsuarios()

        // Then
        assertEquals(3, cantidad)
    }
}
```

### Test de migración

```kotlin
// test/data/local/MigrationTest.kt
package com.example.app.data.local

import androidx.room.testing.MigrationTestHelper
import androidx.test.ext.junit.runners.AndroidJUnit4
import androidx.test.platform.app.InstrumentationRegistry
import org.junit.Rule
import org.junit.Test
import org.junit.runner.RunWith
import java.io.IOException

@RunWith(AndroidJUnit4::class)
class MigrationTest {

    @get:Rule
    val helper: MigrationTestHelper = MigrationTestHelper(
        InstrumentationRegistry.getInstrumentation(),
        AppDatabase::class.java
    )

    @Test
    @Throws(IOException::class)
    fun migrate1To2_agregaColumnaTelefono() {
        // Crear BD versión 1
        helper.createDatabase(TEST_DB, 1).apply {
            execSQL("INSERT INTO usuarios (nombre, apellido, email, edad) VALUES ('Test', 'Usuario', 'test@email.com', 25)")
            close()
        }

        // Migrar a versión 2
        helper.runMigrationsAndValidate(TEST_DB, 2, true, MIGRATION_1_2)

        // Verificar que la migración fue exitosa
        helper.openDatabase(TEST_DB, null).apply {
            query("SELECT telefono FROM usuarios").use { cursor ->
                assert(cursor.moveToFirst())
            }
            close()
        }
    }

    companion object {
        private const val TEST_DB = "migration-test"
    }
}
```

## Consultas avanzadas

### Consultas con JOIN

```kotlin
@Dao
interface PedidoDao {
    
    // INNER JOIN
    @Query("""
        SELECT pedidos.*, usuarios.nombre as nombre_usuario 
        FROM pedidos 
        INNER JOIN usuarios ON pedidos.usuario_id = usuarios.id
        WHERE usuarios.activo = 1
    """)
    fun obtenerPedidosDeUsuariosActivos(): Flow<List<PedidoConUsuario>>

    // LEFT JOIN
    @Query("""
        SELECT usuarios.*, COUNT(pedidos.id) as cantidad_pedidos
        FROM usuarios
        LEFT JOIN pedidos ON usuarios.id = pedidos.usuario_id
        GROUP BY usuarios.id
    """)
    fun obtenerUsuariosConContadorPedidos(): Flow<List<UsuarioConContador>>

    // Subconsulta
    @Query("""
        SELECT * FROM pedidos
        WHERE usuario_id IN (
            SELECT id FROM usuarios WHERE edad >= 18
        )
    """)
    fun obtenerPedidosDeUsuariosMayores(): Flow<List<Pedido>>
}
```

### Consultas con agregación

```kotlin
@Dao
interface EstadisticasDao {
    
    @Query("SELECT COUNT(*) FROM usuarios")
    suspend fun contarUsuarios(): Int

    @Query("SELECT AVG(edad) FROM usuarios")
    suspend fun edadPromedio(): Double

    @Query("SELECT MAX(edad) FROM usuarios")
    suspend fun edadMaxima(): Int

    @Query("SELECT MIN(edad) FROM usuarios")
    suspend fun edadMinima(): Int

    @Query("SELECT SUM(total) FROM pedidos WHERE usuario_id = :usuarioId")
    suspend fun totalGastadoPorUsuario(usuarioId: Int): Double

    @Query("""
        SELECT apellido, COUNT(*) as cantidad
        FROM usuarios
        GROUP BY apellido
        HAVING cantidad > 1
        ORDER BY cantidad DESC
    """)
    fun apellidosDuplicados(): Flow<List<ApellidoContador>>
}

data class ApellidoContador(
    val apellido: String,
    val cantidad: Int
)
```

### Paginación con Paging 3

```kotlin
// build.gradle.kts
dependencies {
    implementation("androidx.paging:paging-runtime:3.2.1")
    implementation("androidx.room:room-paging:2.6.1")
}

// DAO con PagingSource
@Dao
interface UsuarioDao {
    
    @Query("SELECT * FROM usuarios ORDER BY apellido ASC")
    fun obtenerTodosPaginado(): PagingSource<Int, Usuario>

    @Query("SELECT * FROM usuarios WHERE nombre LIKE '%' || :query || '%' ORDER BY nombre ASC")
    fun buscarPaginado(query: String): PagingSource<Int, Usuario>
}

// Repository
class UsuarioRepository(private val usuarioDao: UsuarioDao) {
    
    fun obtenerUsuariosPaginados(): Flow<PagingData<Usuario>> {
        return Pager(
            config = PagingConfig(
                pageSize = 20,
                enablePlaceholders = false,
                prefetchDistance = 5
            ),
            pagingSourceFactory = { usuarioDao.obtenerTodosPaginado() }
        ).flow
    }
}

// ViewModel
class UsuariosViewModel(
    private val repository: UsuarioRepository
) : ViewModel() {
    
    val usuarios: Flow<PagingData<Usuario>> = repository.obtenerUsuariosPaginados()
        .cachedIn(viewModelScope)
}

// Activity/Fragment
class UsuariosActivity : AppCompatActivity() {
    
    private val viewModel: UsuariosViewModel by viewModels()
    private lateinit var adapter: UsuariosPagingAdapter

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        
        adapter = UsuariosPagingAdapter()
        binding.recyclerView.adapter = adapter

        lifecycleScope.launch {
            viewModel.usuarios.collectLatest { pagingData ->
                adapter.submitData(pagingData)
            }
        }
    }
}
```

## Mejores prácticas

### 1. Siempre usar suspend o Flow

```kotlin
// ❌ Evitar - Bloquea el thread
@Query("SELECT * FROM usuarios")
fun obtenerTodos(): List<Usuario>

// ✅ Correcto - Usa coroutines
@Query("SELECT * FROM usuarios")
suspend fun obtenerTodos(): List<Usuario>

// ✅ Mejor - Observable reactivo
@Query("SELECT * FROM usuarios")
fun obtenerTodos(): Flow<List<Usuario>>
```

### 2. Usar transacciones para operaciones múltiples

```kotlin
@Dao
interface UsuarioDao {
    
    @Transaction
    suspend fun transferirDatos(origen: Usuario, destino: Usuario) {
        actualizar(origen)
        actualizar(destino)
        // Si falla alguna, se hace rollback automático
    }

    @Transaction
    suspend fun eliminarYReasignar(usuarioEliminado: Usuario, nuevoUsuario: Usuario) {
        // Reasignar pedidos
        reasignarPedidos(usuarioEliminado.id, nuevoUsuario.id)
        // Eliminar usuario
        eliminar(usuarioEliminado)
    }
}
```

### 3. Índices para consultas frecuentes

```kotlin
@Entity(
    tableName = "usuarios",
    indices = [
        Index(value = ["email"], unique = true),   // Búsqueda por email
        Index(value = ["apellido"]),               // Búsqueda por apellido
        Index(value = ["edad"]),                   // Filtros por edad
        Index(value = ["apellido", "nombre"])      // Búsquedas compuestas
    ]
)
data class Usuario(...)
```

### 4. Singleton para Database

```kotlin
// ✅ Una sola instancia
val database = AppDatabase.getDatabase(context)

// ❌ Múltiples instancias (consume recursos)
val db1 = AppDatabase.getDatabase(context)
val db2 = AppDatabase.getDatabase(context)
```

### 5. Manejo de errores

```kotlin
class UsuarioRepository(private val dao: UsuarioDao) {
    
    suspend fun insertar(usuario: Usuario): Result<Long> {
        return try {
            val id = dao.insertar(usuario)
            Result.success(id)
        } catch (e: SQLiteConstraintException) {
            Result.failure(Exception("Email ya existe"))
        } catch (e: Exception) {
            Result.failure(e)
        }
    }
}
```

## Troubleshooting

### Problema 1: Cannot access database on main thread

```
Error: java.lang.IllegalStateException: Cannot access database on the main thread

Solución 1: Usar suspend functions
@Query("SELECT * FROM usuarios")
suspend fun obtenerTodos(): List<Usuario>

Solución 2: Usar Flow
@Query("SELECT * FROM usuarios")
fun obtenerTodos(): Flow<List<Usuario>>

Solución 3: Solo para desarrollo (NO producción)
Room.databaseBuilder(...)
    .allowMainThreadQueries()  // ⚠️ Solo testing
    .build()
```

### Problema 2: No se generan clases de Room

```
Síntoma: Cannot find implementation for Database_Impl

Solución 1: Verificar dependencias
dependencies {
    implementation("androidx.room:room-runtime:2.6.1")
    ksp("androidx.room:room-compiler:2.6.1")  // ✅ No kapt
}

Solución 2: Clean y rebuild
./gradlew clean
./gradlew build

Solución 3: Invalidar cache
Android Studio → File → Invalidate Caches → Restart
```

### Problema 3: Foreign key constraint failed

```
Error: SQLiteConstraintException: FOREIGN KEY constraint failed

Causa: Intentar insertar con FK inválido

Solución: Verificar que el padre existe
val usuario = usuarioDao.obtenerPorId(pedido.usuarioId)
if (usuario != null) {
    pedidoDao.insertar(pedido)
} else {
    throw IllegalArgumentException("Usuario no existe")
}
```

### Problema 4: TypeConverter no funciona

```
Síntoma: Cannot figure out how to save this field into database

Solución: Agregar @TypeConverters en Database
@Database(...)
@TypeConverters(Converters::class)  // ✅ No olvidar
abstract class AppDatabase : RoomDatabase()
```

### Problema 5: Migration falla

```
Error: Migration didn't properly handle

Solución: Verificar que la migración es correcta
val MIGRATION_1_2 = object : Migration(1, 2) {
    override fun migrate(database: SupportSQLiteDatabase) {
        database.execSQL("ALTER TABLE usuarios ADD COLUMN telefono TEXT NOT NULL DEFAULT ''")
    }
}

// Verificar esquema exportado en schemas/
```

## Recursos adicionales

```
📚 Documentación oficial:
https://developer.android.com/training/data-storage/room

🎓 Codelabs:
https://developer.android.com/codelabs/android-room-with-a-view-kotlin

📖 Guías:
- Room con Paging: https://developer.android.com/topic/libraries/architecture/paging/v3-overview
- Room con Flow: https://developer.android.com/kotlin/flow
- Testing Room: https://developer.android.com/training/data-storage/room/testing-db

🛠️ Herramientas:
- DB Browser for SQLite: https://sqlitebrowser.org/
- Stetho (debug): http://facebook.github.io/stetho/
```

## Checklist de implementación

```
CONFIGURACIÓN:
☑ Dependencias Room agregadas (runtime, ktx, compiler)
☑ KSP configurado (no KAPT)
☑ TypeConverters implementados
☑ Proguard rules (si aplica)

ENTITIES:
☑ @Entity con tableName
☑ @PrimaryKey definida
☑ @ColumnInfo para nombres personalizados
☑ Índices para consultas frecuentes
☑ Foreign keys para relaciones

DAOS:
☑ @Dao interface
☑ Métodos con suspend o Flow
☑ @Query con SQL verificado
☑ @Insert/@Update/@Delete
☑ @Transaction para operaciones complejas

DATABASE:
☑ @Database con entities y version
☑ Singleton pattern implementado
☑ Migraciones definidas
☑ Callback para datos iniciales (opcional)

ARQUITECTURA:
☑ Repository pattern
☑ ViewModel con StateFlow/LiveData
☑ Coroutines para operaciones asíncronas
☑ Manejo de errores

TESTING:
☑ Tests unitarios de DAO
☑ Tests de migraciones
☑ InMemoryDatabase para tests
☑ Cobertura adecuada

OPTIMIZACIÓN:
☑ Índices en columnas frecuentes
☑ Transacciones para operaciones múltiples
☑ Paginación para listas grandes
☑ Cache en Repository
```

## Conclusión

Has aprendido a implementar Room Database de forma profesional en Android:

**✅ Fundamentos sólidos:**
- Arquitectura de tres componentes (Entity, DAO, Database)
- Configuración con KSP (más rápido que KAPT)
- Singleton pattern para Database
- Coroutines y Flow para operaciones reactivas

**✅ Funcionalidades avanzadas:**
- Relaciones entre tablas (1:1, 1:N, N:M)
- TypeConverters para tipos complejos
- Migraciones de esquema seguras
- Consultas complejas con JOIN
- Paginación con Paging 3
- Transacciones ACID

**✅ Mejores prácticas:**
- Nunca bloquear main thread
- Usar índices estratégicamente
- Repository pattern para abstracción
- ViewModel para lógica de presentación
- Testing completo de base de datos

**✅ Próximos pasos:**
1. Implementar sincronización con servidor
2. Agregar cifrado de base de datos (SQLCipher)
3. Optimizar consultas con EXPLAIN QUERY PLAN
4. Implementar backup automático
5. Migrar a Room con multiplatform (KMP)

Room Database es la base de datos local estándar para Android y dominar su uso te permite crear aplicaciones robustas, rápidas y mantenibles que funcionan perfectamente offline.

---

**Fecha:** 09-2023
**Referencia:** [Implementación de Room Database en Android con Kotlin](https://www.youtube.com/watch?v=exemplo)