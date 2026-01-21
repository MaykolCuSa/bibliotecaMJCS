# Crear y gestionar bases de datos SQLite en Android Studio

Guía completa sobre cómo implementar bases de datos locales con SQLite en Android usando SQLiteOpenHelper, incluyendo creación de tablas, operaciones CRUD (Create, Read, Update, Delete), migraciones de versiones, mejores prácticas y herramientas de debugging.

## Introducción

SQLite es el motor de base de datos relacional integrado en Android. A diferencia de otras bases de datos que requieren un servidor separado, SQLite almacena toda la información en un único archivo local dentro de la aplicación.

**¿Por qué usar SQLite?**

```
✅ Ventajas:
- Sin configuración: Integrado en Android desde API 1
- Ligero: ~275 KB de footprint
- Rápido: Ideal para operaciones locales
- ACID compliant: Transacciones seguras
- Sin servidor: Todo en archivo local
- Multiplataforma: Mismo formato en iOS, Desktop, Web

📱 Casos de uso ideales:
- Apps offline-first
- Cache local de datos
- Configuraciones complejas
- Historial de actividad
- Datos estructurados relacionales

⚠️ Limitaciones:
- No es ideal para grandes volúmenes (>100MB)
- Un solo writer a la vez
- No reemplaza backend para datos compartidos
- Migraciones manuales (sin Room)
```

**SQLite vs Room:**

```
🔧 SQLite nativo (SQLiteOpenHelper):
+ Control total sobre SQL
+ Sin dependencias adicionales
+ Ligero
- Mucho código boilerplate
- Propenso a errores (SQL strings)
- Migraciones manuales complejas

🏗️ Room (Jetpack):
+ Validación en compile-time
+ Menos boilerplate
+ Migraciones automáticas
+ LiveData/Flow integration
- Dependencia adicional
- Curva de aprendizaje

Recomendación:
- Proyectos nuevos: Usar Room
- Proyectos legacy: SQLite nativo (esta guía)
- Aprendizaje: SQLite nativo primero para entender fundamentos
```

## Arquitectura y conceptos clave

### Componentes principales

```
📦 Estructura de SQLite en Android:

1. SQLiteOpenHelper
   └─ Clase abstracta que gestiona creación y versiones
   
2. SQLiteDatabase
   └─ Representa la conexión a la BD
   └─ Métodos: insert(), query(), update(), delete()
   
3. ContentValues
   └─ Contenedor clave-valor para inserts/updates
   
4. Cursor
   └─ Iterador para leer resultados de queries

5. DatabaseUtils
   └─ Utilidades para operaciones comunes
```

**Ubicación de la base de datos:**

```
Ruta en dispositivo:
/data/data/com.tu.paquete/databases/nombre_bd.db

Archivos generados:
- nombre_bd.db          (archivo principal)
- nombre_bd.db-journal  (para transacciones)
- nombre_bd.db-wal      (write-ahead log, opcional)

⚠️ Solo accesible con:
- Root en dispositivo físico
- Device File Explorer (emulador)
- Backup de app (adb backup)
```

## Paso 1: Crear el proyecto

### Configuración inicial

```xml
<!-- AndroidManifest.xml - Sin permisos especiales requeridos -->
<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="http://schemas.android.com/apk/res/android"
    package="com.ejemplo.sqliteapp">

    <application
        android:allowBackup="true"
        android:icon="@mipmap/ic_launcher"
        android:label="@string/app_name"
        android:theme="@style/AppTheme">
        <activity android:name=".MainActivity">
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>
        </activity>
    </application>

</manifest>
```

### Estructura de carpetas

```
app/src/main/java/com/ejemplo/sqliteapp/
├── MainActivity.java
├── db/
│   ├── DbHelper.java          (SQLiteOpenHelper)
│   ├── DbContract.java        (Schema contract)
│   └── DbManager.java         (CRUD operations)
└── models/
    └── Contacto.java          (Modelo de datos)
```

## Paso 2: Definir el contrato de la base de datos

### DbContract.java - Schema definition

```java
package com.ejemplo.sqliteapp.db;

import android.provider.BaseColumns;

/**
 * Contrato de la base de datos
 * Define nombres de tablas y columnas como constantes
 */
public final class DbContract {
    
    // Constructor privado para prevenir instanciación
    private DbContract() {}
    
    /**
     * Tabla de contactos
     */
    public static class ContactoEntry implements BaseColumns {
        // Nombre de la tabla
        public static final String TABLE_NAME = "contactos";
        
        // Columnas (BaseColumns ya incluye _ID)
        public static final String COLUMN_NOMBRE = "nombre";
        public static final String COLUMN_TELEFONO = "telefono";
        public static final String COLUMN_EMAIL = "email";
        public static final String COLUMN_DIRECCION = "direccion";
        public static final String COLUMN_FECHA_CREACION = "fecha_creacion";
        public static final String COLUMN_FAVORITO = "favorito";
    }
    
    /**
     * SQL para crear la tabla
     */
    public static final String SQL_CREATE_CONTACTOS =
        "CREATE TABLE " + ContactoEntry.TABLE_NAME + " (" +
        ContactoEntry._ID + " INTEGER PRIMARY KEY AUTOINCREMENT," +
        ContactoEntry.COLUMN_NOMBRE + " TEXT NOT NULL," +
        ContactoEntry.COLUMN_TELEFONO + " TEXT," +
        ContactoEntry.COLUMN_EMAIL + " TEXT," +
        ContactoEntry.COLUMN_DIRECCION + " TEXT," +
        ContactoEntry.COLUMN_FECHA_CREACION + " INTEGER DEFAULT (strftime('%s', 'now'))," +
        ContactoEntry.COLUMN_FAVORITO + " INTEGER DEFAULT 0)";
    
    /**
     * SQL para eliminar la tabla
     */
    public static final String SQL_DROP_CONTACTOS =
        "DROP TABLE IF EXISTS " + ContactoEntry.TABLE_NAME;
    
    /**
     * Índices para mejorar búsquedas
     */
    public static final String SQL_CREATE_INDEX_NOMBRE =
        "CREATE INDEX idx_nombre ON " + ContactoEntry.TABLE_NAME + 
        "(" + ContactoEntry.COLUMN_NOMBRE + ")";
    
    public static final String SQL_CREATE_INDEX_FAVORITO =
        "CREATE INDEX idx_favorito ON " + ContactoEntry.TABLE_NAME + 
        "(" + ContactoEntry.COLUMN_FAVORITO + ")";
}
```

**Tipos de datos SQLite:**

```
SQLite solo tiene 5 tipos de almacenamiento:

1. NULL      → null
2. INTEGER   → long, int, boolean (0/1)
3. REAL      → double, float
4. TEXT      → String
5. BLOB      → byte[], imágenes, archivos

Mapeo Java → SQLite:
- int/long/boolean     → INTEGER
- float/double         → REAL
- String               → TEXT
- byte[]               → BLOB
- Date                 → INTEGER (timestamp Unix)
```

## Paso 3: Implementar SQLiteOpenHelper

### DbHelper.java - Gestión de la base de datos

```java
package com.ejemplo.sqliteapp.db;

import android.content.Context;
import android.database.sqlite.SQLiteDatabase;
import android.database.sqlite.SQLiteOpenHelper;
import android.util.Log;

/**
 * Helper para gestionar creación y versiones de la base de datos
 */
public class DbHelper extends SQLiteOpenHelper {
    
    private static final String TAG = "DbHelper";
    
    // Configuración de la base de datos
    public static final String DATABASE_NAME = "agenda.db";
    public static final int DATABASE_VERSION = 1;
    
    // Instancia singleton
    private static DbHelper instance;
    
    /**
     * Constructor privado (patrón Singleton)
     */
    private DbHelper(Context context) {
        super(context, DATABASE_NAME, null, DATABASE_VERSION);
    }
    
    /**
     * Obtener instancia única del helper (Singleton)
     * Evita múltiples conexiones concurrentes
     */
    public static synchronized DbHelper getInstance(Context context) {
        if (instance == null) {
            instance = new DbHelper(context.getApplicationContext());
        }
        return instance;
    }
    
    /**
     * Se ejecuta la primera vez que se accede a la BD
     * Crear tablas e índices iniciales
     */
    @Override
    public void onCreate(SQLiteDatabase db) {
        Log.d(TAG, "onCreate: Creando base de datos...");
        
        try {
            // Crear tabla de contactos
            db.execSQL(DbContract.SQL_CREATE_CONTACTOS);
            Log.d(TAG, "Tabla contactos creada exitosamente");
            
            // Crear índices para mejorar rendimiento
            db.execSQL(DbContract.SQL_CREATE_INDEX_NOMBRE);
            db.execSQL(DbContract.SQL_CREATE_INDEX_FAVORITO);
            Log.d(TAG, "Índices creados exitosamente");
            
            // Insertar datos de ejemplo (opcional)
            insertarDatosIniciales(db);
            
        } catch (Exception e) {
            Log.e(TAG, "Error al crear la base de datos", e);
        }
    }
    
    /**
     * Se ejecuta cuando cambia DATABASE_VERSION
     * Migrar datos entre versiones
     */
    @Override
    public void onUpgrade(SQLiteDatabase db, int oldVersion, int newVersion) {
        Log.d(TAG, "onUpgrade: Actualizando de versión " + oldVersion + " a " + newVersion);
        
        // Estrategia 1: Eliminar y recrear (PIERDE DATOS)
        // db.execSQL(DbContract.SQL_DROP_CONTACTOS);
        // onCreate(db);
        
        // Estrategia 2: Migraciones incrementales (RECOMENDADO)
        if (oldVersion < 2) {
            // Migración de v1 a v2
            db.execSQL("ALTER TABLE " + DbContract.ContactoEntry.TABLE_NAME + 
                       " ADD COLUMN " + DbContract.ContactoEntry.COLUMN_DIRECCION + " TEXT");
        }
        
        if (oldVersion < 3) {
            // Migración de v2 a v3
            db.execSQL(DbContract.SQL_CREATE_INDEX_FAVORITO);
        }
        
        // Puedes encadenar múltiples migraciones
    }
    
    /**
     * Se ejecuta cuando se reduce DATABASE_VERSION (raro)
     */
    @Override
    public void onDowngrade(SQLiteDatabase db, int oldVersion, int newVersion) {
        Log.w(TAG, "onDowngrade: Reduciendo versión de " + oldVersion + " a " + newVersion);
        // Generalmente se trata como upgrade
        onUpgrade(db, oldVersion, newVersion);
    }
    
    /**
     * Se ejecuta cada vez que se abre la BD
     * Configuraciones que deben aplicarse siempre
     */
    @Override
    public void onOpen(SQLiteDatabase db) {
        super.onOpen(db);
        // Habilitar foreign keys (deshabilitadas por defecto)
        if (!db.isReadOnly()) {
            db.execSQL("PRAGMA foreign_keys=ON;");
        }
    }
    
    /**
     * Insertar datos de prueba iniciales
     */
    private void insertarDatosIniciales(SQLiteDatabase db) {
        String insertSQL = "INSERT INTO " + DbContract.ContactoEntry.TABLE_NAME + 
            " (" + DbContract.ContactoEntry.COLUMN_NOMBRE + ", " + 
            DbContract.ContactoEntry.COLUMN_TELEFONO + ", " +
            DbContract.ContactoEntry.COLUMN_EMAIL + ") VALUES " +
            "('Juan Pérez', '555-1234', 'juan@example.com')," +
            "('María García', '555-5678', 'maria@example.com')," +
            "('Carlos López', '555-9012', 'carlos@example.com')";
        
        db.execSQL(insertSQL);
        Log.d(TAG, "Datos iniciales insertados");
    }
}
```

**Patrón Singleton explicado:**

```java
/**
 * ❌ PROBLEMA sin Singleton:
 * 
 * Activity A: DbHelper helper1 = new DbHelper(context);
 * Activity B: DbHelper helper2 = new DbHelper(context);
 * 
 * → 2 instancias diferentes
 * → 2 conexiones a la misma BD
 * → Posibles locks y corruption
 * 
 * 
 * ✅ SOLUCIÓN con Singleton:
 * 
 * Activity A: DbHelper helper = DbHelper.getInstance(context);
 * Activity B: DbHelper helper = DbHelper.getInstance(context);
 * 
 * → Misma instancia compartida
 * → Una sola conexión
 * → Sin conflicts
 */
```

## Paso 4: Modelo de datos

### Contacto.java - Clase modelo

```java
package com.ejemplo.sqliteapp.models;

import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.Locale;

/**
 * Modelo que representa un contacto
 */
public class Contacto {
    
    private long id;
    private String nombre;
    private String telefono;
    private String email;
    private String direccion;
    private long fechaCreacion; // Timestamp Unix
    private boolean favorito;
    
    // Constructor vacío
    public Contacto() {
        this.fechaCreacion = System.currentTimeMillis() / 1000; // Segundos
    }
    
    // Constructor con parámetros
    public Contacto(String nombre, String telefono, String email) {
        this();
        this.nombre = nombre;
        this.telefono = telefono;
        this.email = email;
    }
    
    // Getters y Setters
    public long getId() {
        return id;
    }
    
    public void setId(long id) {
        this.id = id;
    }
    
    public String getNombre() {
        return nombre;
    }
    
    public void setNombre(String nombre) {
        this.nombre = nombre;
    }
    
    public String getTelefono() {
        return telefono;
    }
    
    public void setTelefono(String telefono) {
        this.telefono = telefono;
    }
    
    public String getEmail() {
        return email;
    }
    
    public void setEmail(String email) {
        this.email = email;
    }
    
    public String getDireccion() {
        return direccion;
    }
    
    public void setDireccion(String direccion) {
        this.direccion = direccion;
    }
    
    public long getFechaCreacion() {
        return fechaCreacion;
    }
    
    public void setFechaCreacion(long fechaCreacion) {
        this.fechaCreacion = fechaCreacion;
    }
    
    public boolean isFavorito() {
        return favorito;
    }
    
    public void setFavorito(boolean favorito) {
        this.favorito = favorito;
    }
    
    // Método helper para formatear fecha
    public String getFechaFormateada() {
        Date date = new Date(fechaCreacion * 1000); // Convertir a milisegundos
        SimpleDateFormat formatter = new SimpleDateFormat("dd/MM/yyyy HH:mm", Locale.getDefault());
        return formatter.format(date);
    }
    
    @Override
    public String toString() {
        return "Contacto{" +
                "id=" + id +
                ", nombre='" + nombre + '\'' +
                ", telefono='" + telefono + '\'' +
                ", email='" + email + '\'' +
                ", favorito=" + favorito +
                '}';
    }
}
```

## Paso 5: Operaciones CRUD

### DbManager.java - Gestión de operaciones

```java
package com.ejemplo.sqliteapp.db;

import android.content.ContentValues;
import android.content.Context;
import android.database.Cursor;
import android.database.sqlite.SQLiteDatabase;
import android.util.Log;

import com.ejemplo.sqliteapp.models.Contacto;

import java.util.ArrayList;
import java.util.List;

/**
 * Manager para operaciones CRUD en la base de datos
 */
public class DbManager {
    
    private static final String TAG = "DbManager";
    private DbHelper dbHelper;
    
    public DbManager(Context context) {
        this.dbHelper = DbHelper.getInstance(context);
    }
    
    // ========== CREATE ==========
    
    /**
     * Insertar un nuevo contacto
     * @return ID del contacto insertado, -1 si falla
     */
    public long insertarContacto(Contacto contacto) {
        SQLiteDatabase db = dbHelper.getWritableDatabase();
        long id = -1;
        
        try {
            ContentValues values = new ContentValues();
            values.put(DbContract.ContactoEntry.COLUMN_NOMBRE, contacto.getNombre());
            values.put(DbContract.ContactoEntry.COLUMN_TELEFONO, contacto.getTelefono());
            values.put(DbContract.ContactoEntry.COLUMN_EMAIL, contacto.getEmail());
            values.put(DbContract.ContactoEntry.COLUMN_DIRECCION, contacto.getDireccion());
            values.put(DbContract.ContactoEntry.COLUMN_FAVORITO, contacto.isFavorito() ? 1 : 0);
            
            id = db.insert(DbContract.ContactoEntry.TABLE_NAME, null, values);
            
            if (id != -1) {
                Log.d(TAG, "Contacto insertado con ID: " + id);
                contacto.setId(id);
            } else {
                Log.e(TAG, "Error al insertar contacto");
            }
            
        } catch (Exception e) {
            Log.e(TAG, "Error al insertar contacto", e);
        }
        
        return id;
    }
    
    /**
     * Insertar múltiples contactos en una transacción
     * @return Número de contactos insertados exitosamente
     */
    public int insertarContactos(List<Contacto> contactos) {
        SQLiteDatabase db = dbHelper.getWritableDatabase();
        int insertados = 0;
        
        db.beginTransaction();
        try {
            for (Contacto contacto : contactos) {
                ContentValues values = new ContentValues();
                values.put(DbContract.ContactoEntry.COLUMN_NOMBRE, contacto.getNombre());
                values.put(DbContract.ContactoEntry.COLUMN_TELEFONO, contacto.getTelefono());
                values.put(DbContract.ContactoEntry.COLUMN_EMAIL, contacto.getEmail());
                
                long id = db.insert(DbContract.ContactoEntry.TABLE_NAME, null, values);
                if (id != -1) {
                    insertados++;
                }
            }
            db.setTransactionSuccessful();
            Log.d(TAG, insertados + " contactos insertados en transacción");
            
        } catch (Exception e) {
            Log.e(TAG, "Error en transacción de inserción", e);
        } finally {
            db.endTransaction();
        }
        
        return insertados;
    }
    
    // ========== READ ==========
    
    /**
     * Obtener todos los contactos
     */
    public List<Contacto> obtenerTodosLosContactos() {
        List<Contacto> contactos = new ArrayList<>();
        SQLiteDatabase db = dbHelper.getReadableDatabase();
        
        // Definir columnas a retornar
        String[] projection = {
            DbContract.ContactoEntry._ID,
            DbContract.ContactoEntry.COLUMN_NOMBRE,
            DbContract.ContactoEntry.COLUMN_TELEFONO,
            DbContract.ContactoEntry.COLUMN_EMAIL,
            DbContract.ContactoEntry.COLUMN_DIRECCION,
            DbContract.ContactoEntry.COLUMN_FECHA_CREACION,
            DbContract.ContactoEntry.COLUMN_FAVORITO
        };
        
        // Ordenar por nombre
        String sortOrder = DbContract.ContactoEntry.COLUMN_NOMBRE + " ASC";
        
        Cursor cursor = null;
        try {
            cursor = db.query(
                DbContract.ContactoEntry.TABLE_NAME,  // Tabla
                projection,                           // Columnas
                null,                                 // WHERE (null = todos)
                null,                                 // WHERE args
                null,                                 // GROUP BY
                null,                                 // HAVING
                sortOrder                             // ORDER BY
            );
            
            if (cursor != null && cursor.moveToFirst()) {
                do {
                    Contacto contacto = cursorToContacto(cursor);
                    contactos.add(contacto);
                } while (cursor.moveToNext());
            }
            
            Log.d(TAG, "Se obtuvieron " + contactos.size() + " contactos");
            
        } catch (Exception e) {
            Log.e(TAG, "Error al obtener contactos", e);
        } finally {
            if (cursor != null) {
                cursor.close();
            }
        }
        
        return contactos;
    }
    
    /**
     * Obtener contacto por ID
     */
    public Contacto obtenerContactoPorId(long id) {
        SQLiteDatabase db = dbHelper.getReadableDatabase();
        Contacto contacto = null;
        
        String selection = DbContract.ContactoEntry._ID + " = ?";
        String[] selectionArgs = { String.valueOf(id) };
        
        Cursor cursor = null;
        try {
            cursor = db.query(
                DbContract.ContactoEntry.TABLE_NAME,
                null,
                selection,
                selectionArgs,
                null,
                null,
                null
            );
            
            if (cursor != null && cursor.moveToFirst()) {
                contacto = cursorToContacto(cursor);
            }
            
        } catch (Exception e) {
            Log.e(TAG, "Error al obtener contacto por ID", e);
        } finally {
            if (cursor != null) {
                cursor.close();
            }
        }
        
        return contacto;
    }
    
    /**
     * Buscar contactos por nombre (LIKE)
     */
    public List<Contacto> buscarContactosPorNombre(String busqueda) {
        List<Contacto> contactos = new ArrayList<>();
        SQLiteDatabase db = dbHelper.getReadableDatabase();
        
        String selection = DbContract.ContactoEntry.COLUMN_NOMBRE + " LIKE ?";
        String[] selectionArgs = { "%" + busqueda + "%" };
        
        Cursor cursor = null;
        try {
            cursor = db.query(
                DbContract.ContactoEntry.TABLE_NAME,
                null,
                selection,
                selectionArgs,
                null,
                null,
                DbContract.ContactoEntry.COLUMN_NOMBRE + " ASC"
            );
            
            if (cursor != null && cursor.moveToFirst()) {
                do {
                    contactos.add(cursorToContacto(cursor));
                } while (cursor.moveToNext());
            }
            
        } catch (Exception e) {
            Log.e(TAG, "Error al buscar contactos", e);
        } finally {
            if (cursor != null) {
                cursor.close();
            }
        }
        
        return contactos;
    }
    
    /**
     * Obtener solo contactos favoritos
     */
    public List<Contacto> obtenerContactosFavoritos() {
        List<Contacto> contactos = new ArrayList<>();
        SQLiteDatabase db = dbHelper.getReadableDatabase();
        
        String selection = DbContract.ContactoEntry.COLUMN_FAVORITO + " = ?";
        String[] selectionArgs = { "1" };
        
        Cursor cursor = null;
        try {
            cursor = db.query(
                DbContract.ContactoEntry.TABLE_NAME,
                null,
                selection,
                selectionArgs,
                null,
                null,
                DbContract.ContactoEntry.COLUMN_NOMBRE + " ASC"
            );
            
            if (cursor != null && cursor.moveToFirst()) {
                do {
                    contactos.add(cursorToContacto(cursor));
                } while (cursor.moveToNext());
            }
            
        } catch (Exception e) {
            Log.e(TAG, "Error al obtener favoritos", e);
        } finally {
            if (cursor != null) {
                cursor.close();
            }
        }
        
        return contactos;
    }
    
    /**
     * Contar total de contactos
     */
    public int contarContactos() {
        SQLiteDatabase db = dbHelper.getReadableDatabase();
        int count = 0;
        
        String query = "SELECT COUNT(*) FROM " + DbContract.ContactoEntry.TABLE_NAME;
        Cursor cursor = null;
        
        try {
            cursor = db.rawQuery(query, null);
            if (cursor != null && cursor.moveToFirst()) {
                count = cursor.getInt(0);
            }
        } catch (Exception e) {
            Log.e(TAG, "Error al contar contactos", e);
        } finally {
            if (cursor != null) {
                cursor.close();
            }
        }
        
        return count;
    }
    
    // ========== UPDATE ==========
    
    /**
     * Actualizar un contacto existente
     * @return Número de filas afectadas
     */
    public int actualizarContacto(Contacto contacto) {
        SQLiteDatabase db = dbHelper.getWritableDatabase();
        int filasAfectadas = 0;
        
        try {
            ContentValues values = new ContentValues();
            values.put(DbContract.ContactoEntry.COLUMN_NOMBRE, contacto.getNombre());
            values.put(DbContract.ContactoEntry.COLUMN_TELEFONO, contacto.getTelefono());
            values.put(DbContract.ContactoEntry.COLUMN_EMAIL, contacto.getEmail());
            values.put(DbContract.ContactoEntry.COLUMN_DIRECCION, contacto.getDireccion());
            values.put(DbContract.ContactoEntry.COLUMN_FAVORITO, contacto.isFavorito() ? 1 : 0);
            
            String selection = DbContract.ContactoEntry._ID + " = ?";
            String[] selectionArgs = { String.valueOf(contacto.getId()) };
            
            filasAfectadas = db.update(
                DbContract.ContactoEntry.TABLE_NAME,
                values,
                selection,
                selectionArgs
            );
            
            if (filasAfectadas > 0) {
                Log.d(TAG, "Contacto actualizado: ID " + contacto.getId());
            } else {
                Log.w(TAG, "No se encontró contacto con ID " + contacto.getId());
            }
            
        } catch (Exception e) {
            Log.e(TAG, "Error al actualizar contacto", e);
        }
        
        return filasAfectadas;
    }
    
    /**
     * Marcar/desmarcar contacto como favorito
     */
    public boolean toggleFavorito(long id) {
        SQLiteDatabase db = dbHelper.getWritableDatabase();
        boolean exito = false;
        
        try {
            // Obtener estado actual
            Contacto contacto = obtenerContactoPorId(id);
            if (contacto != null) {
                ContentValues values = new ContentValues();
                values.put(DbContract.ContactoEntry.COLUMN_FAVORITO, contacto.isFavorito() ? 0 : 1);
                
                String selection = DbContract.ContactoEntry._ID + " = ?";
                String[] selectionArgs = { String.valueOf(id) };
                
                int updated = db.update(
                    DbContract.ContactoEntry.TABLE_NAME,
                    values,
                    selection,
                    selectionArgs
                );
                
                exito = updated > 0;
            }
            
        } catch (Exception e) {
            Log.e(TAG, "Error al cambiar favorito", e);
        }
        
        return exito;
    }
    
    // ========== DELETE ==========
    
    /**
     * Eliminar un contacto por ID
     * @return Número de filas eliminadas
     */
    public int eliminarContacto(long id) {
        SQLiteDatabase db = dbHelper.getWritableDatabase();
        int filasEliminadas = 0;
        
        try {
            String selection = DbContract.ContactoEntry._ID + " = ?";
            String[] selectionArgs = { String.valueOf(id) };
            
            filasEliminadas = db.delete(
                DbContract.ContactoEntry.TABLE_NAME,
                selection,
                selectionArgs
            );
            
            if (filasEliminadas > 0) {
                Log.d(TAG, "Contacto eliminado: ID " + id);
            } else {
                Log.w(TAG, "No se encontró contacto con ID " + id);
            }
            
        } catch (Exception e) {
            Log.e(TAG, "Error al eliminar contacto", e);
        }
        
        return filasEliminadas;
    }
    
    /**
     * Eliminar todos los contactos
     */
    public int eliminarTodosLosContactos() {
        SQLiteDatabase db = dbHelper.getWritableDatabase();
        int filasEliminadas = 0;
        
        try {
            filasEliminadas = db.delete(DbContract.ContactoEntry.TABLE_NAME, null, null);
            Log.d(TAG, filasEliminadas + " contactos eliminados");
            
        } catch (Exception e) {
            Log.e(TAG, "Error al eliminar todos los contactos", e);
        }
        
        return filasEliminadas;
    }
    
    // ========== HELPERS ==========
    
    /**
     * Convertir cursor a objeto Contacto
     */
    private Contacto cursorToContacto(Cursor cursor) {
        Contacto contacto = new Contacto();
        
        int idIndex = cursor.getColumnIndex(DbContract.ContactoEntry._ID);
        int nombreIndex = cursor.getColumnIndex(DbContract.ContactoEntry.COLUMN_NOMBRE);
        int telefonoIndex = cursor.getColumnIndex(DbContract.ContactoEntry.COLUMN_TELEFONO);
        int emailIndex = cursor.getColumnIndex(DbContract.ContactoEntry.COLUMN_EMAIL);
        int direccionIndex = cursor.getColumnIndex(DbContract.ContactoEntry.COLUMN_DIRECCION);
        int fechaIndex = cursor.getColumnIndex(DbContract.ContactoEntry.COLUMN_FECHA_CREACION);
        int favoritoIndex = cursor.getColumnIndex(DbContract.ContactoEntry.COLUMN_FAVORITO);
        
        if (idIndex >= 0) contacto.setId(cursor.getLong(idIndex));
        if (nombreIndex >= 0) contacto.setNombre(cursor.getString(nombreIndex));
        if (telefonoIndex >= 0) contacto.setTelefono(cursor.getString(telefonoIndex));
        if (emailIndex >= 0) contacto.setEmail(cursor.getString(emailIndex));
        if (direccionIndex >= 0) contacto.setDireccion(cursor.getString(direccionIndex));
        if (fechaIndex >= 0) contacto.setFechaCreacion(cursor.getLong(fechaIndex));
        if (favoritoIndex >= 0) contacto.setFavorito(cursor.getInt(favoritoIndex) == 1);
        
        return contacto;
    }
    
    /**
     * Cerrar conexión (llamar en onDestroy)
     */
    public void cerrar() {
        if (dbHelper != null) {
            dbHelper.close();
        }
    }
}
```

## Paso 6: Usar en MainActivity

### MainActivity.java - Ejemplo de uso

```java
package com.ejemplo.sqliteapp;

import android.os.Bundle;
import android.util.Log;
import android.view.View;
import android.widget.Button;
import android.widget.EditText;
import android.widget.Toast;

import androidx.appcompat.app.AppCompatActivity;
import androidx.recyclerview.widget.LinearLayoutManager;
import androidx.recyclerview.widget.RecyclerView;

import com.ejemplo.sqliteapp.db.DbManager;
import com.ejemplo.sqliteapp.models.Contacto;

import java.util.List;

public class MainActivity extends AppCompatActivity {
    
    private static final String TAG = "MainActivity";
    
    private DbManager dbManager;
    private EditText etNombre, etTelefono, etEmail;
    private Button btnGuardar, btnListar, btnBuscar;
    
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_main);
        
        // Inicializar DbManager
        dbManager = new DbManager(this);
        
        // Inicializar vistas
        etNombre = findViewById(R.id.etNombre);
        etTelefono = findViewById(R.id.etTelefono);
        etEmail = findViewById(R.id.etEmail);
        btnGuardar = findViewById(R.id.btnGuardar);
        btnListar = findViewById(R.id.btnListar);
        btnBuscar = findViewById(R.id.btnBuscar);
        
        // Configurar listeners
        setupListeners();
        
        // Mostrar estadísticas
        mostrarEstadisticas();
    }
    
    private void setupListeners() {
        // Guardar contacto
        btnGuardar.setOnClickListener(v -> guardarContacto());
        
        // Listar todos
        btnListar.setOnClickListener(v -> listarContactos());
        
        // Buscar
        btnBuscar.setOnClickListener(v -> buscarContactos());
    }
    
    private void guardarContacto() {
        String nombre = etNombre.getText().toString().trim();
        String telefono = etTelefono.getText().toString().trim();
        String email = etEmail.getText().toString().trim();
        
        if (nombre.isEmpty()) {
            Toast.makeText(this, "El nombre es obligatorio", Toast.LENGTH_SHORT).show();
            return;
        }
        
        Contacto contacto = new Contacto(nombre, telefono, email);
        long id = dbManager.insertarContacto(contacto);
        
        if (id != -1) {
            Toast.makeText(this, "Contacto guardado con ID: " + id, Toast.LENGTH_SHORT).show();
            limpiarCampos();
            mostrarEstadisticas();
        } else {
            Toast.makeText(this, "Error al guardar contacto", Toast.LENGTH_SHORT).show();
        }
    }
    
    private void listarContactos() {
        List<Contacto> contactos = dbManager.obtenerTodosLosContactos();
        
        Log.d(TAG, "=== LISTA DE CONTACTOS ===");
        for (Contacto c : contactos) {
            Log.d(TAG, c.toString());
        }
        
        Toast.makeText(this, "Total: " + contactos.size() + " contactos", Toast.LENGTH_SHORT).show();
    }
    
    private void buscarContactos() {
        String busqueda = etNombre.getText().toString().trim();
        
        if (busqueda.isEmpty()) {
            Toast.makeText(this, "Ingresa un texto para buscar", Toast.LENGTH_SHORT).show();
            return;
        }
        
        List<Contacto> resultados = dbManager.buscarContactosPorNombre(busqueda);
        
        Log.d(TAG, "=== RESULTADOS DE BÚSQUEDA ===");
        for (Contacto c : resultados) {
            Log.d(TAG, c.toString());
        }
        
        Toast.makeText(this, "Encontrados: " + resultados.size() + " contactos", Toast.LENGTH_SHORT).show();
    }
    
    private void mostrarEstadisticas() {
        int total = dbManager.contarContactos();
        Log.d(TAG, "Total de contactos en BD: " + total);
    }
    
    private void limpiarCampos() {
        etNombre.setText("");
        etTelefono.setText("");
        etEmail.setText("");
    }
    
    @Override
    protected void onDestroy() {
        super.onDestroy();
        // Cerrar conexión a BD
        if (dbManager != null) {
            dbManager.cerrar();
        }
    }
}
```

### Layout XML

```xml
<!-- res/layout/activity_main.xml -->
<?xml version="1.0" encoding="utf-8"?>
<LinearLayout xmlns:android="http://schemas.android.com/apk/res/android"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    android:orientation="vertical"
    android:padding="16dp">
    
    <TextView
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:text="SQLite Database Example"
        android:textSize="20sp"
        android:textStyle="bold"
        android:gravity="center"
        android:layout_marginBottom="24dp"/>
    
    <com.google.android.material.textfield.TextInputLayout
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:hint="Nombre">
        
        <com.google.android.material.textfield.TextInputEditText
            android:id="@+id/etNombre"
            android:layout_width="match_parent"
            android:layout_height="wrap_content"/>
    </com.google.android.material.textfield.TextInputLayout>
    
    <com.google.android.material.textfield.TextInputLayout
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:hint="Teléfono">
        
        <com.google.android.material.textfield.TextInputEditText
            android:id="@+id/etTelefono"
            android:layout_width="match_parent"
            android:layout_height="wrap_content"
            android:inputType="phone"/>
    </com.google.android.material.textfield.TextInputLayout>
    
    <com.google.android.material.textfield.TextInputLayout
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:hint="Email">
        
        <com.google.android.material.textfield.TextInputEditText
            android:id="@+id/etEmail"
            android:layout_width="match_parent"
            android:layout_height="wrap_content"
            android:inputType="textEmailAddress"/>
    </com.google.android.material.textfield.TextInputLayout>
    
    <Button
        android:id="@+id/btnGuardar"
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:text="Guardar Contacto"
        android:layout_marginTop="16dp"/>
    
    <Button
        android:id="@+id/btnListar"
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:text="Listar Todos"/>
    
    <Button
        android:id="@+id/btnBuscar"
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:text="Buscar por Nombre"/>
    
</LinearLayout>
```

## Migraciones de versiones

### Ejemplo práctico de migración

```java
@Override
public void onUpgrade(SQLiteDatabase db, int oldVersion, int newVersion) {
    Log.d(TAG, "Upgrading database from version " + oldVersion + " to " + newVersion);
    
    // Migración incremental
    if (oldVersion < 2) {
        // v1 → v2: Agregar columna direccion
        try {
            db.execSQL("ALTER TABLE " + DbContract.ContactoEntry.TABLE_NAME + 
                       " ADD COLUMN " + DbContract.ContactoEntry.COLUMN_DIRECCION + " TEXT");
            Log.d(TAG, "Columna direccion agregada");
        } catch (Exception e) {
            Log.e(TAG, "Error al agregar columna direccion", e);
        }
    }
    
    if (oldVersion < 3) {
        // v2 → v3: Agregar índice en favoritos
        try {
            db.execSQL(DbContract.SQL_CREATE_INDEX_FAVORITO);
            Log.d(TAG, "Índice favorito creado");
        } catch (Exception e) {
            Log.e(TAG, "Error al crear índice favorito", e);
        }
    }
    
    if (oldVersion < 4) {
        // v3 → v4: Renombrar columna (requiere recrear tabla)
        try {
            // 1. Crear tabla temporal con nueva estructura
            db.execSQL("CREATE TABLE contactos_temp (" +
                      "_id INTEGER PRIMARY KEY AUTOINCREMENT," +
                      "nombre_completo TEXT NOT NULL," + // Renombrado
                      "telefono TEXT," +
                      "email TEXT," +
                      "direccion TEXT," +
                      "fecha_creacion INTEGER," +
                      "favorito INTEGER DEFAULT 0)");
            
            // 2. Copiar datos de tabla vieja a nueva
            db.execSQL("INSERT INTO contactos_temp " +
                      "(_id, nombre_completo, telefono, email, direccion, fecha_creacion, favorito) " +
                      "SELECT _id, nombre, telefono, email, direccion, fecha_creacion, favorito " +
                      "FROM " + DbContract.ContactoEntry.TABLE_NAME);
            
            // 3. Eliminar tabla vieja
            db.execSQL("DROP TABLE " + DbContract.ContactoEntry.TABLE_NAME);
            
            // 4. Renombrar tabla temporal
            db.execSQL("ALTER TABLE contactos_temp RENAME TO " + DbContract.ContactoEntry.TABLE_NAME);
            
            Log.d(TAG, "Tabla migrada a v4");
        } catch (Exception e) {
            Log.e(TAG, "Error al migrar a v4", e);
        }
    }
}
```

**Estrategias de migración:**

```
📋 Tipos de cambios:

1. AGREGAR COLUMNA (fácil):
   ALTER TABLE tabla ADD COLUMN columna TIPO;
   
2. ELIMINAR COLUMNA (complejo):
   - SQLite no soporta DROP COLUMN directamente
   - Requiere recrear tabla

3. RENOMBRAR COLUMNA (complejo):
   - Recrear tabla con nuevo esquema
   - Copiar datos
   - Renombrar tabla

4. CAMBIAR TIPO (muy complejo):
   - Recrear tabla
   - Convertir datos en el proceso

⚠️ IMPORTANTE:
- Siempre respaldar datos antes de migrar
- Probar migraciones exhaustivamente
- No eliminar datos del usuario sin avisar
- Considerar usar Room para migraciones automáticas
```

## Debugging y herramientas

### 1. Device File Explorer (Android Studio)

```
Acceso:
View → Tool Windows → Device File Explorer

Ruta de la BD:
/data/data/com.tu.paquete/databases/agenda.db

Acciones:
1. Navegar a la carpeta databases
2. Click derecho en agenda.db
3. "Save As..." para exportar
4. Abrir con DB Browser for SQLite
```

### 2. DB Browser for SQLite

```bash
# Descargar desde:
https://sqlitebrowser.org/

Características:
✅ Ver estructura de tablas
✅ Ejecutar queries SQL
✅ Editar datos directamente
✅ Exportar a CSV/JSON
✅ Ver índices y triggers
✅ Analyzer de performance
```

### 3. adb shell para inspección

```bash
# Conectar por adb shell
adb shell

# Navegar a carpeta de bases de datos
cd /data/data/com.ejemplo.sqliteapp/databases

# Listar archivos
ls -l

# Abrir SQLite CLI
sqlite3 agenda.db

# Comandos SQLite CLI:
.tables                    # Listar tablas
.schema contactos          # Ver estructura de tabla
SELECT * FROM contactos;   # Query
.dump                      # Exportar todo a SQL
.quit                      # Salir
```

### 4. Logcat para debugging

```java
// Habilitar logging de SQL (solo desarrollo)
if (BuildConfig.DEBUG) {
    SQLiteDatabase.enableWriteAheadLogging();
}

// Ver queries ejecutadas en Logcat
adb logcat -s Database:V SQLiteOpenHelper:V
```

### 5. Stetho (Facebook)

```gradle
// build.gradle (app)
dependencies {
    debugImplementation 'com.facebook.stetho:stetho:1.6.0'
}
```

```java
// Application class
public class MyApplication extends Application {
    @Override
    public void onCreate() {
        super.onCreate();
        
        if (BuildConfig.DEBUG) {
            Stetho.initializeWithDefaults(this);
        }
    }
}
```

```
Uso:
1. Ejecutar app
2. Abrir Chrome: chrome://inspect
3. Click en "inspect" bajo tu app
4. Resources → Web SQL → agenda.db
5. Ejecutar queries directamente desde Chrome DevTools
```

## Mejores prácticas

### 1. Gestión de conexiones

```java
// ❌ MAL: Crear nueva instancia cada vez
public void malEjemplo() {
    DbHelper helper1 = new DbHelper(context);
    SQLiteDatabase db1 = helper1.getWritableDatabase();
    
    // ... operaciones ...
    
    DbHelper helper2 = new DbHelper(context);
    SQLiteDatabase db2 = helper2.getWritableDatabase();
    
    // Múltiples conexiones = problemas
}

// ✅ BIEN: Singleton + reusar conexión
public void buenEjemplo() {
    DbHelper helper = DbHelper.getInstance(context);
    SQLiteDatabase db = helper.getWritableDatabase();
    
    // ... múltiples operaciones con misma conexión ...
}
```

### 2. Usar transacciones

```java
// ❌ MAL: Sin transacciones (lento)
public void insertarMuchosSinTransaccion(List<Contacto> contactos) {
    for (Contacto c : contactos) {
        insertarContacto(c); // Cada insert es una transacción
    }
    // 1000 contactos = ~5 segundos
}

// ✅ BIEN: Con transacción (rápido)
public void insertarMuchosConTransaccion(List<Contacto> contactos) {
    SQLiteDatabase db = dbHelper.getWritableDatabase();
    db.beginTransaction();
    try {
        for (Contacto c : contactos) {
            // ... insert ...
        }
        db.setTransactionSuccessful();
    } finally {
        db.endTransaction();
    }
    // 1000 contactos = ~0.5 segundos (10x más rápido)
}
```

### 3. Cerrar Cursors

```java
// ❌ MAL: No cerrar cursor
public List<Contacto> malEjemplo() {
    Cursor cursor = db.query(...);
    // ... usar cursor ...
    return contactos;
    // Cursor nunca se cierra = memory leak
}

// ✅ BIEN: Cerrar en finally
public List<Contacto> buenEjemplo() {
    Cursor cursor = null;
    try {
        cursor = db.query(...);
        // ... usar cursor ...
        return contactos;
    } finally {
        if (cursor != null) {
            cursor.close();
        }
    }
}

// ✅ MEJOR: Try-with-resources (API 16+)
public List<Contacto> mejorEjemplo() {
    try (Cursor cursor = db.query(...)) {
        // ... usar cursor ...
        return contactos;
    } // Se cierra automáticamente
}
```

### 4. Prevenir SQL Injection

```java
// ❌ MAL: Concatenar strings (vulnerable)
public void buscarMal(String nombre) {
    String query = "SELECT * FROM contactos WHERE nombre = '" + nombre + "'";
    Cursor cursor = db.rawQuery(query, null);
    // Si nombre = "'; DROP TABLE contactos; --" = desastre
}

// ✅ BIEN: Usar placeholders
public void buscarBien(String nombre) {
    String query = "SELECT * FROM contactos WHERE nombre = ?";
    String[] args = {nombre};
    Cursor cursor = db.rawQuery(query, args);
    // Valores escapados automáticamente
}

// ✅ MEJOR: Usar métodos helper
public void buscarMejor(String nombre) {
    String selection = "nombre = ?";
    String[] selectionArgs = {nombre};
    Cursor cursor = db.query("contactos", null, selection, selectionArgs, null, null, null);
    // Más legible y seguro
}
```

### 5. Operaciones en background

```java
// ❌ MAL: Operaciones largas en UI thread
button.setOnClickListener(v -> {
    List<Contacto> contactos = dbManager.obtenerTodosLosContactos(); // Bloquea UI
    // ... actualizar UI ...
});

// ✅ BIEN: Usar AsyncTask o Coroutines
button.setOnClickListener(v -> {
    new AsyncTask<Void, Void, List<Contacto>>() {
        @Override
        protected List<Contacto> doInBackground(Void... voids) {
            return dbManager.obtenerTodosLosContactos();
        }
        
        @Override
        protected void onPostExecute(List<Contacto> contactos) {
            // ... actualizar UI ...
        }
    }.execute();
});

// ✅ MEJOR: Usar LiveData + Room (arquitectura moderna)
```

### 6. Índices para performance

```java
// Crear índices en columnas frecuentemente buscadas
db.execSQL("CREATE INDEX idx_nombre ON contactos(nombre)");
db.execSQL("CREATE INDEX idx_email ON contactos(email)");

// Índice compuesto para búsquedas combinadas
db.execSQL("CREATE INDEX idx_favorito_nombre ON contactos(favorito, nombre)");

// Ver uso de índices en query
EXPLAIN QUERY PLAN SELECT * FROM contactos WHERE nombre = 'Juan';
```

## Troubleshooting

### Problema 1: "Database locked"

```
Error:
android.database.sqlite.SQLiteDatabaseLockedException

Causas:
- Múltiples instancias de DbHelper
- Operación larga sin transacción
- No cerrar conexiones

Solución:
✅ Usar patrón Singleton
✅ Habilitar WAL: db.enableWriteAheadLogging()
✅ Cerrar cursors y databases
```

### Problema 2: "No such table"

```
Error:
android.database.sqlite.SQLiteException: no such table: contactos

Causas:
- onCreate no se ejecutó
- Nombre de tabla incorrecto
- BD anterior no eliminada

Solución:
✅ Limpiar datos de app: Settings → Apps → Clear Data
✅ Desinstalar y reinstalar app
✅ Incrementar DATABASE_VERSION para forzar onUpgrade
```

### Problema 3: "Column not found"

```
Error:
Cursor: Failed to read row 0, column -1 from a CursorWindow

Causa:
- Nombre de columna incorrecto
- Proyección no incluye esa columna

Solución:
✅ Verificar nombres en DbContract
✅ Verificar proyección en query
✅ Usar cursor.getColumnIndex() y verificar >= 0
```

### Problema 4: Memory leaks

```
Síntoma:
- App se vuelve lenta
- Crashes por OutOfMemoryError

Causas:
- Cursors no cerrados
- Conexiones no cerradas
- Referencias estáticas a Context

Solución:
✅ Siempre cerrar Cursors en finally
✅ Usar try-with-resources
✅ LeakCanary para detectar leaks
```

### Problema 5: Corrupted database

```
Error:
android.database.sqlite.SQLiteDatabaseCorruptException

Causas:
- Crash durante escritura
- Disco lleno
- Hardware defectuoso

Solución:
✅ Implementar backup automático
✅ Usar transacciones para operaciones críticas
✅ Detectar corruption y recrear BD:
```

```java
try {
    db = dbHelper.getReadableDatabase();
} catch (SQLiteDatabaseCorruptException e) {
    // Eliminar BD corrupta
    context.deleteDatabase(DbHelper.DATABASE_NAME);
    // Recrear
    db = dbHelper.getReadableDatabase();
}
```

## Checklist de implementación

```
ESTRUCTURA:
☑ Crear DbContract con constantes
☑ Implementar DbHelper con Singleton
☑ Crear modelos (POJOs)
☑ Implementar DbManager con CRUD
☑ Separar en paquetes: db/, models/

SEGURIDAD:
☑ Usar placeholders en queries
☑ No concatenar SQL strings
☑ Validar inputs antes de insertar
☑ Implementar permisos si es necesario

PERFORMANCE:
☑ Usar transacciones para operaciones batch
☑ Crear índices en columnas buscadas
☑ Operaciones en background threads
☑ Cerrar cursors inmediatamente
☑ Limitar tamaño de queries

MIGRACIONES:
☑ Incrementar DATABASE_VERSION
☑ Implementar onUpgrade correctamente
☑ Probar migración en versiones antiguas
☑ No perder datos del usuario

DEBUGGING:
☑ Logging en operaciones críticas
☑ Probar con Device File Explorer
☑ Usar DB Browser for SQLite
☑ Implementar Stetho en debug builds

MANTENIMIENTO:
☑ Documentar schema de BD
☑ Unit tests para operaciones CRUD
☑ Instrumentation tests para migraciones
☑ Considerar migrar a Room
```

## Recursos adicionales

```
📚 Documentación oficial:
- SQLite en Android: https://developer.android.com/training/data-storage/sqlite
- SQLiteOpenHelper: https://developer.android.com/reference/android/database/sqlite/SQLiteOpenHelper
- Cursor: https://developer.android.com/reference/android/database/Cursor

🛠️ Herramientas:
- DB Browser for SQLite: https://sqlitebrowser.org/
- Stetho: https://facebook.github.io/stetho/
- Android Studio Device File Explorer

📖 Recursos de aprendizaje:
- SQLite Tutorial: https://www.sqlitetutorial.net/
- SQL básico: https://www.w3schools.com/sql/

🔄 Alternativas modernas:
- Room (Jetpack): https://developer.android.com/training/data-storage/room
- Realm: https://realm.io/
- ObjectBox: https://objectbox.io/
```

## Conclusión

SQLite es la solución integrada en Android para almacenamiento local estructurado. Aunque Room es la alternativa moderna recomendada, entender SQLite nativo es fundamental para:

**✅ Beneficios de SQLite nativo:**

1. **Control total:** SQL directo sin abstracción
2. **Ligero:** Sin dependencias adicionales
3. **Universal:** Mismo formato en todas las plataformas
4. **Aprendizaje:** Base para entender Room

**✅ Implementación profesional:**

- **DbContract:** Centralizar nombres de tablas y columnas
- **Singleton:** Una sola instancia de DbHelper
- **Transacciones:** Para operaciones batch
- **Índices:** En columnas frecuentemente buscadas
- **Background:** Operaciones largas fuera de UI thread

**✅ Flujo CRUD completo:**

```
CREATE:  ContentValues + db.insert()
READ:    db.query() + Cursor
UPDATE:  ContentValues + db.update()
DELETE:  db.delete()
```

**✅ Migraciones:**

- Incrementar `DATABASE_VERSION`
- Implementar `onUpgrade` con migraciones incrementales
- Nunca eliminar datos sin avisar al usuario

**✅ Siguiente paso:**

Para proyectos nuevos, considera migrar a **Room** que ofrece:
- Validación en compile-time
- Menos código boilerplate
- Integración con LiveData/Flow
- Migraciones automáticas

SQLite es el motor confiable que ha estado en Android desde el inicio, perfecto para apps offline-first y almacenamiento local estructurado.

---
**Fecha:** 08-2019  
**Referencia:** [Crear y gestionar bases de datos SQLite en Android Studio](https://www.youtube.com/watch?v=iWQIXjQ8ucA)