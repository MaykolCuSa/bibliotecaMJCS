# Ocultar ActionBar en Android Studio

Guía completa para ocultar o quitar la ActionBar en aplicaciones Android, tanto de forma global en toda la app como en Activities específicas, incluyendo métodos mediante temas XML, código programático y alternativas modernas con Toolbar y Material Design.

## Introducción

El ActionBar es la barra superior que aparece por defecto en las aplicaciones Android, mostrando el título de la app, íconos de acción y menús. Existen múltiples escenarios donde querrás ocultarlo:

**Casos de uso comunes:**

```
✅ Splash screens o pantallas de inicio
✅ Pantallas fullscreen (videos, juegos, galerías)
✅ Diseños personalizados con Toolbar custom
✅ Aplicaciones con navegación inmersiva
✅ Pantallas de login/registro minimalistas
✅ Apps que usan Material Design 3 con TopAppBar
```

**Métodos disponibles:**

```
1. Mediante themes.xml (recomendado)
2. Programáticamente en el Activity
3. Usando Material Toolbar personalizado
4. Modo fullscreen completo
5. Ocultación temporal (show/hide)
```

## Método 1: Ocultar ActionBar con themes.xml

### Ocultar en toda la aplicación

La forma más limpia es modificar el tema base de la aplicación.

**Ubicación del archivo:**

```
Android Studio < 4.1:
res/values/styles.xml

Android Studio >= 4.1:
res/values/themes.xml
```

**Código XML (themes.xml):**

```xml
<resources xmlns:tools="http://schemas.android.com/tools">
    <!-- Theme base sin ActionBar -->
    <style name="Theme.MiApp" parent="Theme.MaterialComponents.DayNight.NoActionBar">
        <!-- Colores primarios -->
        <item name="colorPrimary">@color/purple_500</item>
        <item name="colorPrimaryVariant">@color/purple_700</item>
        <item name="colorOnPrimary">@color/white</item>
        
        <!-- Colores secundarios -->
        <item name="colorSecondary">@color/teal_200</item>
        <item name="colorSecondaryVariant">@color/teal_700</item>
        <item name="colorOnSecondary">@color/black</item>
        
        <!-- Status bar -->
        <item name="android:statusBarColor">?attr/colorPrimaryVariant</item>
    </style>
</resources>
```

**Opciones de temas sin ActionBar:**

```xml
<!-- Material Components (recomendado 2024) -->
<style name="Theme.MiApp" parent="Theme.MaterialComponents.DayNight.NoActionBar">

<!-- Material 3 (última versión) -->
<style name="Theme.MiApp" parent="Theme.Material3.DayNight.NoActionBar">

<!-- AppCompat (legacy) -->
<style name="Theme.MiApp" parent="Theme.AppCompat.Light.NoActionBar">

<!-- AppCompat Dark -->
<style name="Theme.MiApp" parent="Theme.AppCompat.NoActionBar">
```

**Aplicar el tema en AndroidManifest.xml:**

```xml
<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="http://schemas.android.com/apk/res/android"
    package="com.ejemplo.miapp">

    <application
        android:allowBackup="true"
        android:icon="@mipmap/ic_launcher"
        android:label="@string/app_name"
        android:roundIcon="@mipmap/ic_launcher_round"
        android:supportsRtl="true"
        android:theme="@style/Theme.MiApp">
        
        <activity
            android:name=".MainActivity"
            android:exported="true">
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>
        </activity>
        
    </application>

</manifest>
```

### Ocultar solo en Activities específicas

Puedes crear temas específicos para diferentes pantallas.

**1. Definir múltiples temas (themes.xml):**

```xml
<resources xmlns:tools="http://schemas.android.com/tools">
    
    <!-- Tema principal CON ActionBar -->
    <style name="Theme.MiApp" parent="Theme.MaterialComponents.DayNight.DarkActionBar">
        <item name="colorPrimary">@color/purple_500</item>
        <item name="colorPrimaryVariant">@color/purple_700</item>
        <item name="colorOnPrimary">@color/white</item>
    </style>
    
    <!-- Tema secundario SIN ActionBar -->
    <style name="Theme.MiApp.NoActionBar">
        <item name="windowActionBar">false</item>
        <item name="windowNoTitle">true</item>
    </style>
    
    <!-- Tema fullscreen (sin ActionBar ni status bar) -->
    <style name="Theme.MiApp.Fullscreen">
        <item name="windowActionBar">false</item>
        <item name="windowNoTitle">true</item>
        <item name="android:windowFullscreen">true</item>
    </style>
    
    <!-- Tema splash screen -->
    <style name="Theme.MiApp.Splash" parent="Theme.SplashScreen">
        <item name="windowSplashScreenBackground">@color/purple_500</item>
        <item name="windowSplashScreenAnimatedIcon">@drawable/ic_launcher_foreground</item>
        <item name="postSplashScreenTheme">@style/Theme.MiApp</item>
    </style>
    
</resources>
```

**2. Aplicar temas por Activity (AndroidManifest.xml):**

```xml
<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="http://schemas.android.com/apk/res/android"
    package="com.ejemplo.miapp">

    <application
        android:allowBackup="true"
        android:icon="@mipmap/ic_launcher"
        android:label="@string/app_name"
        android:theme="@style/Theme.MiApp">
        
        <!-- Activity principal con ActionBar -->
        <activity
            android:name=".MainActivity"
            android:exported="true"
            android:label="@string/app_name">
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>
        </activity>
        
        <!-- Activity sin ActionBar -->
        <activity
            android:name=".SecondActivity"
            android:label="Segunda Pantalla"
            android:theme="@style/Theme.MiApp.NoActionBar" />
        
        <!-- Activity fullscreen -->
        <activity
            android:name=".VideoPlayerActivity"
            android:label="Reproductor"
            android:screenOrientation="landscape"
            android:theme="@style/Theme.MiApp.Fullscreen" />
        
        <!-- Splash screen -->
        <activity
            android:name=".SplashActivity"
            android:exported="true"
            android:theme="@style/Theme.MiApp.Splash">
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>
        </activity>
        
    </application>

</manifest>
```

## Método 2: Ocultar ActionBar programáticamente

### En Kotlin

**Ocultar en onCreate():**

```kotlin
package com.ejemplo.miapp

import android.os.Bundle
import androidx.appcompat.app.AppCompatActivity

class MainActivity : AppCompatActivity() {
    
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        
        // Ocultar ActionBar antes de setContentView
        supportActionBar?.hide()
        
        setContentView(R.layout.activity_main)
    }
}
```

**Ocultar con verificación de nulidad:**

```kotlin
class SecondActivity : AppCompatActivity() {
    
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_second)
        
        // Verificar si existe ActionBar antes de ocultar
        if (supportActionBar != null) {
            supportActionBar?.hide()
        }
    }
}
```

**Modo fullscreen completo:**

```kotlin
import android.view.WindowManager

class VideoPlayerActivity : AppCompatActivity() {
    
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        
        // Ocultar ActionBar
        supportActionBar?.hide()
        
        // Fullscreen (ocultar status bar también)
        window.setFlags(
            WindowManager.LayoutParams.FLAG_FULLSCREEN,
            WindowManager.LayoutParams.FLAG_FULLSCREEN
        )
        
        setContentView(R.layout.activity_video_player)
    }
}
```

**Modo inmersivo (API 19+):**

```kotlin
import android.os.Build
import android.view.View
import android.view.WindowInsets
import android.view.WindowInsetsController

class ImmersiveActivity : AppCompatActivity() {
    
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_immersive)
        
        // Ocultar ActionBar
        supportActionBar?.hide()
        
        // Modo inmersivo según versión de Android
        hideSystemUI()
    }
    
    private fun hideSystemUI() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
            // API 30+
            window.insetsController?.let {
                it.hide(WindowInsets.Type.statusBars() or WindowInsets.Type.navigationBars())
                it.systemBarsBehavior = WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE
            }
        } else {
            // API 19-29
            @Suppress("DEPRECATION")
            window.decorView.systemUiVisibility = (
                View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
                or View.SYSTEM_UI_FLAG_FULLSCREEN
                or View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                or View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                or View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
                or View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
            )
        }
    }
}
```

**Toggle show/hide dinámico:**

```kotlin
class ToggleActivity : AppCompatActivity() {
    
    private var isActionBarVisible = true
    
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_toggle)
        
        // Botón para toggle
        findViewById<Button>(R.id.btnToggle).setOnClickListener {
            toggleActionBar()
        }
    }
    
    private fun toggleActionBar() {
        if (isActionBarVisible) {
            supportActionBar?.hide()
        } else {
            supportActionBar?.show()
        }
        isActionBarVisible = !isActionBarVisible
    }
}
```

### En Java

**Ocultar en onCreate():**

```java
package com.ejemplo.miapp;

import android.os.Bundle;
import androidx.appcompat.app.ActionBar;
import androidx.appcompat.app.AppCompatActivity;

public class MainActivity extends AppCompatActivity {
    
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        
        // Ocultar ActionBar
        ActionBar actionBar = getSupportActionBar();
        if (actionBar != null) {
            actionBar.hide();
        }
        
        setContentView(R.layout.activity_main);
    }
}
```

**Modo fullscreen:**

```java
import android.view.WindowManager;

public class VideoPlayerActivity extends AppCompatActivity {
    
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        
        // Ocultar ActionBar
        ActionBar actionBar = getSupportActionBar();
        if (actionBar != null) {
            actionBar.hide();
        }
        
        // Fullscreen
        getWindow().setFlags(
            WindowManager.LayoutParams.FLAG_FULLSCREEN,
            WindowManager.LayoutParams.FLAG_FULLSCREEN
        );
        
        setContentView(R.layout.activity_video_player);
    }
}
```

**Toggle dinámico:**

```java
import android.view.View;
import android.widget.Button;

public class ToggleActivity extends AppCompatActivity {
    
    private boolean isActionBarVisible = true;
    private ActionBar actionBar;
    
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_toggle);
        
        actionBar = getSupportActionBar();
        
        Button btnToggle = findViewById(R.id.btnToggle);
        btnToggle.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                toggleActionBar();
            }
        });
    }
    
    private void toggleActionBar() {
        if (actionBar != null) {
            if (isActionBarVisible) {
                actionBar.hide();
            } else {
                actionBar.show();
            }
            isActionBarVisible = !isActionBarVisible;
        }
    }
}
```

## Método 3: Usar Toolbar personalizado (Material Design)

Reemplazar ActionBar con Toolbar personalizado te da control total sobre el diseño.

### Configuración inicial

**1. Tema sin ActionBar (themes.xml):**

```xml
<style name="Theme.MiApp" parent="Theme.MaterialComponents.DayNight.NoActionBar">
    <item name="colorPrimary">@color/purple_500</item>
    <item name="colorPrimaryVariant">@color/purple_700</item>
    <item name="colorOnPrimary">@color/white</item>
</style>
```

**2. Layout con Toolbar (activity_main.xml):**

```xml
<?xml version="1.0" encoding="utf-8"?>
<androidx.coordinatorlayout.widget.CoordinatorLayout 
    xmlns:android="http://schemas.android.com/apk/res/android"
    xmlns:app="http://schemas.android.com/apk/res-auto"
    xmlns:tools="http://schemas.android.com/tools"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    tools:context=".MainActivity">

    <com.google.android.material.appbar.AppBarLayout
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:theme="@style/ThemeOverlay.MaterialComponents.Dark.ActionBar">

        <com.google.android.material.appbar.MaterialToolbar
            android:id="@+id/toolbar"
            android:layout_width="match_parent"
            android:layout_height="?attr/actionBarSize"
            android:background="?attr/colorPrimary"
            android:elevation="4dp"
            app:popupTheme="@style/ThemeOverlay.MaterialComponents.Light"
            app:title="Mi Aplicación"
            app:titleTextColor="@android:color/white" />

    </com.google.android.material.appbar.AppBarLayout>

    <androidx.core.widget.NestedScrollView
        android:layout_width="match_parent"
        android:layout_height="match_parent"
        app:layout_behavior="@string/appbar_scrolling_view_behavior">

        <!-- Tu contenido aquí -->
        <LinearLayout
            android:layout_width="match_parent"
            android:layout_height="wrap_content"
            android:orientation="vertical"
            android:padding="16dp">

            <TextView
                android:layout_width="wrap_content"
                android:layout_height="wrap_content"
                android:text="Contenido de la aplicación"
                android:textSize="18sp" />

        </LinearLayout>

    </androidx.core.widget.NestedScrollView>

</androidx.coordinatorlayout.widget.CoordinatorLayout>
```

**3. Configurar Toolbar en Activity (Kotlin):**

```kotlin
import androidx.appcompat.widget.Toolbar

class MainActivity : AppCompatActivity() {
    
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_main)
        
        // Configurar Toolbar como ActionBar
        val toolbar = findViewById<Toolbar>(R.id.toolbar)
        setSupportActionBar(toolbar)
        
        // Opcional: Configurar título y botón back
        supportActionBar?.apply {
            title = "Mi Pantalla Principal"
            setDisplayHomeAsUpEnabled(true)
            setDisplayShowHomeEnabled(true)
        }
    }
    
    override fun onSupportNavigateUp(): Boolean {
        onBackPressed()
        return true
    }
}
```

**4. Configurar Toolbar en Activity (Java):**

```java
import androidx.appcompat.widget.Toolbar;

public class MainActivity extends AppCompatActivity {
    
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_main);
        
        // Configurar Toolbar
        Toolbar toolbar = findViewById(R.id.toolbar);
        setSupportActionBar(toolbar);
        
        // Configuración opcional
        ActionBar actionBar = getSupportActionBar();
        if (actionBar != null) {
            actionBar.setTitle("Mi Pantalla Principal");
            actionBar.setDisplayHomeAsUpEnabled(true);
            actionBar.setDisplayShowHomeEnabled(true);
        }
    }
    
    @Override
    public boolean onSupportNavigateUp() {
        onBackPressed();
        return true;
    }
}
```

### Ocultar/mostrar Toolbar dinámicamente

**Ocultar con animación:**

```kotlin
import android.view.View
import com.google.android.material.appbar.AppBarLayout

class ScrollableActivity : AppCompatActivity() {
    
    private lateinit var appBarLayout: AppBarLayout
    
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_scrollable)
        
        appBarLayout = findViewById(R.id.appBarLayout)
        
        // Botón para ocultar
        findViewById<Button>(R.id.btnHide).setOnClickListener {
            hideToolbar()
        }
        
        // Botón para mostrar
        findViewById<Button>(R.id.btnShow).setOnClickListener {
            showToolbar()
        }
    }
    
    private fun hideToolbar() {
        appBarLayout.animate()
            .translationY(-appBarLayout.height.toFloat())
            .setDuration(300)
            .start()
    }
    
    private fun showToolbar() {
        appBarLayout.animate()
            .translationY(0f)
            .setDuration(300)
            .start()
    }
}
```

**Ocultar al hacer scroll:**

```xml
<!-- Layout con scroll automático -->
<com.google.android.material.appbar.AppBarLayout
    android:id="@+id/appBarLayout"
    android:layout_width="match_parent"
    android:layout_height="wrap_content">

    <com.google.android.material.appbar.MaterialToolbar
        android:id="@+id/toolbar"
        android:layout_width="match_parent"
        android:layout_height="?attr/actionBarSize"
        app:layout_scrollFlags="scroll|enterAlways|snap" />

</com.google.android.material.appbar.AppBarLayout>
```

## Personalizar título del ActionBar

### Cambiar título en AndroidManifest.xml

```xml
<activity
    android:name=".PerfilActivity"
    android:label="Mi Perfil"
    android:theme="@style/Theme.MiApp" />

<activity
    android:name=".ConfiguracionActivity"
    android:label="Configuración"
    android:theme="@style/Theme.MiApp" />
```

### Cambiar título programáticamente

**Kotlin:**

```kotlin
class PerfilActivity : AppCompatActivity() {
    
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_perfil)
        
        // Método 1: Usando supportActionBar
        supportActionBar?.title = "Mi Perfil Actualizado"
        
        // Método 2: Usando setTitle
        title = "Mi Perfil"
        
        // Método 3: Con string resource
        supportActionBar?.setTitle(R.string.perfil_title)
    }
    
    // Cambiar título dinámicamente
    private fun updateTitle(userName: String) {
        supportActionBar?.title = "Perfil de $userName"
    }
}
```

**Java:**

```java
public class PerfilActivity extends AppCompatActivity {
    
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_perfil);
        
        ActionBar actionBar = getSupportActionBar();
        if (actionBar != null) {
            // Método 1
            actionBar.setTitle("Mi Perfil Actualizado");
            
            // Método 2: Con string resource
            actionBar.setTitle(R.string.perfil_title);
        }
    }
    
    private void updateTitle(String userName) {
        ActionBar actionBar = getSupportActionBar();
        if (actionBar != null) {
            actionBar.setTitle("Perfil de " + userName);
        }
    }
}
```

### Subtítulo en ActionBar

```kotlin
class DetalleActivity : AppCompatActivity() {
    
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_detalle)
        
        supportActionBar?.apply {
            title = "Producto"
            subtitle = "Categoría: Electrónica"
            setDisplayHomeAsUpEnabled(true)
        }
    }
}
```

## Dependencias necesarias (build.gradle)

```groovy
dependencies {
    // AppCompat (básico)
    implementation 'androidx.appcompat:appcompat:1.6.1'
    
    // Material Components (recomendado)
    implementation 'com.google.android.material:material:1.11.0'
    
    // Constraint Layout
    implementation 'androidx.constraintlayout:constraintlayout:2.1.4'
    
    // Coordinator Layout (para Toolbar avanzado)
    implementation 'androidx.coordinatorlayout:coordinatorlayout:1.2.0'
    
    // Core KTX (Kotlin)
    implementation 'androidx.core:core-ktx:1.12.0'
}
```

## Problemas comunes y soluciones

### Problema 1: NullPointerException al usar supportActionBar

```kotlin
// ❌ Error común
supportActionBar.hide() // Crash si es null

// ✅ Solución
supportActionBar?.hide() // Safe call en Kotlin

// ✅ En Java
ActionBar actionBar = getSupportActionBar();
if (actionBar != null) {
    actionBar.hide();
}
```

### Problema 2: ActionBar no desaparece completamente

```xml
<!-- ❌ No funciona completamente -->
<style name="Theme.MiApp" parent="Theme.MaterialComponents.DayNight.DarkActionBar">
    <item name="windowActionBar">false</item>
</style>

<!-- ✅ Solución correcta -->
<style name="Theme.MiApp" parent="Theme.MaterialComponents.DayNight.NoActionBar">
    <!-- O agregar ambos atributos -->
    <item name="windowActionBar">false</item>
    <item name="windowNoTitle">true</item>
</style>
```

### Problema 3: Espacio en blanco donde estaba ActionBar

```kotlin
// El ActionBar ocultado deja espacio vacío
supportActionBar?.hide()

// Solución: Usar tema NoActionBar en lugar de ocultar programáticamente
// O ajustar layout con:
window.decorView.systemUiVisibility = View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
```

### Problema 4: Toolbar no funciona como ActionBar

```kotlin
// ❌ Error: No llamar setSupportActionBar
val toolbar = findViewById<Toolbar>(R.id.toolbar)
// toolbar no se comporta como ActionBar

// ✅ Solución
val toolbar = findViewById<Toolbar>(R.id.toolbar)
setSupportActionBar(toolbar)
// Ahora puedes usar supportActionBar
```

### Problema 5: Menú no aparece en Toolbar

```kotlin
// Inflar menú en onCreateOptionsMenu
override fun onCreateOptionsMenu(menu: Menu?): Boolean {
    menuInflater.inflate(R.menu.menu_main, menu)
    return true
}

override fun onOptionsItemSelected(item: MenuItem): Boolean {
    return when (item.itemId) {
        R.id.action_settings -> {
            // Acción del menú
            true
        }
        else -> super.onOptionsItemSelected(item)
    }
}
```

### Problema 6: Status bar transparente con ActionBar oculto

```xml
<!-- themes.xml -->
<style name="Theme.MiApp.Transparent" parent="Theme.MaterialComponents.DayNight.NoActionBar">
    <!-- Status bar transparente -->
    <item name="android:statusBarColor">@android:color/transparent</item>
    <item name="android:windowTranslucentStatus">true</item>
    
    <!-- Layout detrás del status bar -->
    <item name="android:windowDrawsSystemBarBackgrounds">true</item>
</style>
```

```kotlin
// Ajustar padding del layout
override fun onCreate(savedInstanceState: Bundle?) {
    super.onCreate(savedInstanceState)
    setContentView(R.layout.activity_main)
    
    // Hacer que el layout vaya detrás del status bar
    window.decorView.systemUiVisibility = (
        View.SYSTEM_UI_FLAG_LAYOUT_STABLE 
        or View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
    )
}
```

## Comparación de métodos

```
╔════════════════════╦══════════╦═══════════╦══════════════╦════════════╗
║ Método             ║ Facilidad║ Flexible  ║ Recomendado  ║ Uso        ║
╠════════════════════╬══════════╬═══════════╬══════════════╬════════════╣
║ Theme NoActionBar  ║ ⭐⭐⭐⭐⭐  ║ ⭐⭐⭐      ║ ✅ Sí        ║ Permanente ║
║ Programático       ║ ⭐⭐⭐⭐    ║ ⭐⭐⭐⭐⭐   ║ ⚠️  Casos   ║ Dinámico   ║
║ Toolbar custom     ║ ⭐⭐⭐      ║ ⭐⭐⭐⭐⭐   ║ ✅ Moderno   ║ Control++  ║
║ Fullscreen mode    ║ ⭐⭐       ║ ⭐⭐⭐⭐    ║ ⚠️  Videos   ║ Inmersivo  ║
╚════════════════════╩══════════╩═══════════╩══════════════╩════════════╝
```

**Recomendaciones por caso:**

```
📱 App completa sin ActionBar:
   → Usar Theme NoActionBar

📱 Algunas pantallas sin ActionBar:
   → Crear tema específico en manifest

📱 Control dinámico show/hide:
   → Ocultar programáticamente

📱 Diseño personalizado moderno:
   → Usar Toolbar con Material Components

📱 Video player o juegos:
   → Modo fullscreen inmersivo

📱 Splash screen:
   → Theme.SplashScreen con NoActionBar
```

## Alternativas modernas (2024-2026)

### Material 3 TopAppBar

```xml
<!-- Layout con Material 3 -->
<androidx.coordinatorlayout.widget.CoordinatorLayout
    xmlns:android="http://schemas.android.com/apk/res/android"
    xmlns:app="http://schemas.android.com/apk/res-auto"
    android:layout_width="match_parent"
    android:layout_height="match_parent">

    <com.google.android.material.appbar.AppBarLayout
        android:layout_width="match_parent"
        android:layout_height="wrap_content">

        <com.google.android.material.appbar.MaterialToolbar
            android:id="@+id/topAppBar"
            android:layout_width="match_parent"
            android:layout_height="?attr/actionBarSize"
            app:title="Título"
            app:menu="@menu/top_app_bar"
            app:navigationIcon="@drawable/ic_menu" />

    </com.google.android.material.appbar.AppBarLayout>

    <!-- Contenido -->

</androidx.coordinatorlayout.widget.CoordinatorLayout>
```

### Jetpack Compose (alternativa declarativa)

```kotlin
// Sin ActionBar en Compose
@Composable
fun MainScreen() {
    Scaffold(
        topBar = {
            TopAppBar(
                title = { Text("Mi App") },
                navigationIcon = {
                    IconButton(onClick = { /* acción */ }) {
                        Icon(Icons.Filled.Menu, contentDescription = "Menú")
                    }
                }
            )
        }
    ) { paddingValues ->
        // Contenido
        Box(modifier = Modifier.padding(paddingValues)) {
            Text("Contenido principal")
        }
    }
}

// Pantalla sin TopAppBar
@Composable
fun FullscreenScreen() {
    Box(modifier = Modifier.fillMaxSize()) {
        // Tu contenido fullscreen sin barra
        Text("Modo fullscreen")
    }
}
```

**Activity con Compose:**

```kotlin
class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        
        // Ocultar ActionBar default
        // (No necesario si usas Theme.MaterialComponents.DayNight.NoActionBar)
        
        setContent {
            MiAppTheme {
                MainScreen()
            }
        }
    }
}
```

## Best practices

```
✅ DO:
- Usar temas XML para configuración permanente
- Ocultar ActionBar antes de setContentView()
- Verificar nullability (supportActionBar?)
- Usar Material Toolbar para diseños modernos
- Probar en diferentes versiones de Android
- Considerar modo landscape
- Implementar navegación consistente

❌ DON'T:
- Ocultar ActionBar después de setContentView (parpadeo visual)
- Mezclar ActionBar con Toolbar sin setSupportActionBar
- Olvidar configurar tema en manifest
- Usar métodos deprecated para fullscreen
- Ignorar el status bar en diseños immersive
- Hardcodear títulos (usar strings.xml)
```

## Recursos adicionales

```
📚 Documentación oficial:
- ActionBar: https://developer.android.com/reference/android/app/ActionBar
- Toolbar: https://developer.android.com/reference/androidx/appcompat/widget/Toolbar
- Material AppBar: https://material.io/components/app-bars-top

🛠️ Herramientas:
- Material Theme Builder: https://material.io/design/material-theming
- Android Studio Layout Inspector
- Material Design Guidelines

📦 Librerías complementarias:
- Material Components: com.google.android.material:material
- AppCompat: androidx.appcompat:appcompat
- CoordinatorLayout: androidx.coordinatorlayout:coordinatorlayout
```

## Conclusión

Ocultar o quitar el ActionBar en Android Studio se puede lograr de múltiples formas:

**✅ Métodos principales:**

1. **Theme NoActionBar (recomendado):** La forma más limpia para ocultar permanentemente
2. **Código programático:** Para control dinámico show/hide
3. **Toolbar personalizado:** Para diseños modernos con control total
4. **Modo fullscreen:** Para experiencias inmersivas (videos, juegos)

**✅ Mejores prácticas:**

- Usar `Theme.MaterialComponents.DayNight.NoActionBar` para apps modernas
- Verificar nulidad con safe calls (`supportActionBar?.hide()`)
- Crear temas específicos por pantalla en lugar de código repetitivo
- Considerar Toolbar personalizado para mayor flexibilidad
- Implementar navegación coherente con botón back

**✅ Casos de uso:**

- Splash screens y onboarding
- Pantallas de login/registro minimalistas
- Video players y galerías fullscreen
- Apps con diseño personalizado Material Design 3
- Juegos y experiencias inmersivas

La elección del método depende de tus necesidades: si necesitas ocultar permanentemente usa temas XML, si necesitas control dinámico usa código programático, y si quieres un diseño moderno y flexible usa Toolbar personalizado con Material Components.

---

**Fecha:** 05-2019  
**Referencia:** [Ocultar ActionBar en Android Studio](https://www.youtube.com)