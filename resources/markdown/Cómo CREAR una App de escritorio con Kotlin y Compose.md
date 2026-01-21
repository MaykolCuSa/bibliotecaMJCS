# Crear aplicación de escritorio multiplataforma con Kotlin y Compose Desktop

Guía completa para desarrollar aplicaciones de escritorio nativas usando Compose Multiplatform de JetBrains, aprovechando los conocimientos de Jetpack Compose para crear apps profesionales en Windows, macOS y Linux.

## ¿Qué es Compose Multiplatform?

**Compose Multiplatform** es el framework de JetBrains que permite usar Jetpack Compose más allá de Android, creando aplicaciones para:

```
✅ Desktop (Windows, macOS, Linux)
✅ Web (Compose for Web)
✅ iOS (experimental)
✅ Android (Jetpack Compose)
```

**Ventaja principal:** Si ya conoces Jetpack Compose para Android, puedes crear apps de escritorio sin aprender una nueva tecnología.

### Comparación con otras tecnologías

```
Electron (JavaScript)
  ✅ Multiplataforma
  ❌ Pesado (~100MB mínimo)
  ❌ Alto consumo de RAM
  ❌ Basado en Chromium

Compose Desktop (Kotlin)
  ✅ Multiplataforma
  ✅ Ligero (~50MB)
  ✅ Bajo consumo de recursos
  ✅ Nativo con JVM
  ✅ Sintaxis declarativa moderna
```

## Requisitos previos

### Conocimientos

```
✅ Kotlin básico/intermedio
✅ Jetpack Compose (recomendado)
✅ Programación declarativa (opcional)
```

### Software

```
✅ IntelliJ IDEA (Community o Ultimate)
✅ JDK 11 o superior
✅ Plugin de Compose Multiplatform (opcional para preview)
```

## Configuración del proyecto

### 1. Crear proyecto en IntelliJ IDEA

```bash
# Opción 1: Desde IntelliJ IDEA
File → New → Project
  → Kotlin Multiplatform
  → Compose Multiplatform Desktop Application

# Opción 2: Desde terminal con Gradle
```

**Pasos en IntelliJ:**

1. **File** → **New Project**
2. Seleccionar **Kotlin Multiplatform**
3. Elegir **Compose Multiplatform Desktop Application**
4. Configurar:
   - **Name:** MiAppDesktop
   - **Location:** Ruta del proyecto
   - **Project JDK:** 11 o superior
   - **Platform:** Desktop (marcar solo Desktop)

### 2. Estructura del proyecto

```
MiAppDesktop/
├── src/
│   └── main/
│       ├── kotlin/
│       │   └── Main.kt              # Punto de entrada
│       └── resources/
│           └── icon.png             # Ícono de la aplicación
├── build.gradle.kts                 # Configuración Gradle
└── settings.gradle.kts
```

### 3. Configurar build.gradle.kts

```kotlin
// build.gradle.kts
import org.jetbrains.compose.desktop.application.dsl.TargetFormat

plugins {
    kotlin("jvm") version "1.9.21"
    id("org.jetbrains.compose") version "1.5.11"
}

group = "com.miapp"
version = "1.0.0"

repositories {
    google()
    mavenCentral()
    maven("https://maven.pkg.jetbrains.space/public/p/compose/dev")
}

dependencies {
    // Compose Desktop
    implementation(compose.desktop.currentOs)
    
    // Material Design 3 (opcional)
    implementation(compose.material3)
    
    // Material Icons Extended (opcional)
    implementation(compose.materialIconsExtended)
}

compose.desktop {
    application {
        mainClass = "MainKt"
        
        nativeDistributions {
            targetFormats(TargetFormat.Dmg, TargetFormat.Msi, TargetFormat.Deb)
            packageName = "MiAppDesktop"
            packageVersion = "1.0.0"
            
            // Configuración específica por plataforma
            macOS {
                bundleID = "com.miapp.desktop"
                iconFile.set(project.file("src/main/resources/icon.icns"))
            }
            
            windows {
                iconFile.set(project.file("src/main/resources/icon.ico"))
                menuGroup = "MiApp"
                upgradeUuid = "UUID-GENERADO-AQUI"
            }
            
            linux {
                iconFile.set(project.file("src/main/resources/icon.png"))
            }
        }
    }
}

tasks.withType<org.jetbrains.kotlin.gradle.tasks.KotlinCompile> {
    kotlinOptions.jvmTarget = "11"
}
```

### 4. Instalar plugin de Compose (recomendado)

```
IntelliJ IDEA → Preferences → Plugins
  → Buscar "Compose Multiplatform"
  → Install
  → Restart IDE

Ventaja: Previsualización en tiempo real con @Preview
```

## Estructura básica: Main.kt

```kotlin
// src/main/kotlin/Main.kt
import androidx.compose.ui.window.Window
import androidx.compose.ui.window.application
import androidx.compose.ui.window.rememberWindowState
import androidx.compose.ui.unit.dp
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface

fun main() = application {
    // Configuración del Window (ventana)
    Window(
        onCloseRequest = ::exitApplication,
        title = "Mi App Desktop",
        state = rememberWindowState(width = 800.dp, height = 600.dp),
        resizable = true,
        undecorated = false
    ) {
        // Tema Material Design 3
        MaterialTheme {
            Surface {
                // Contenido de la app
                App()
            }
        }
    }
}

@Composable
fun App() {
    // Tu UI principal aquí
    Text("¡Hola desde Compose Desktop!")
}
```

### Diferencias con Android

```kotlin
// Android
class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            MyApp()
        }
    }
}

// Compose Desktop
fun main() = application {
    Window(onCloseRequest = ::exitApplication) {
        MyApp()
    }
}
```

**Cambios principales:**

- ❌ No hay `Activity` → ✅ Hay `Window`
- ❌ No hay `setContent()` → ✅ Composable directamente en `Window`
- ✅ Control total de la ventana (tamaño, posición, decoración)

## Ejemplo completo: Formulario de Login

### 1. Componente principal con estado

```kotlin
// Main.kt
import androidx.compose.desktop.ui.tooling.preview.Preview
import androidx.compose.foundation.layout.*
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Visibility
import androidx.compose.material.icons.filled.VisibilityOff
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.input.PasswordVisualTransformation
import androidx.compose.ui.text.input.VisualTransformation
import androidx.compose.ui.unit.dp
import androidx.compose.ui.window.Window
import androidx.compose.ui.window.application
import androidx.compose.ui.window.rememberWindowState

fun main() = application {
    Window(
        onCloseRequest = ::exitApplication,
        title = "Login App - Compose Desktop",
        state = rememberWindowState(width = 500.dp, height = 600.dp),
        resizable = false
    ) {
        MaterialTheme {
            Surface(
                modifier = Modifier.fillMaxSize(),
                color = MaterialTheme.colorScheme.background
            ) {
                LoginScreen()
            }
        }
    }
}

@Composable
fun LoginScreen() {
    // Estados para los campos
    var username by remember { mutableStateOf("") }
    var password by remember { mutableStateOf("") }
    var passwordVisible by remember { mutableStateOf(false) }
    var isLoading by remember { mutableStateOf(false) }
    var errorMessage by remember { mutableStateOf<String?>(null) }

    // Validación: botón habilitado solo si ambos campos tienen contenido
    val isFormValid = username.isNotBlank() && password.isNotBlank()

    Box(
        modifier = Modifier
            .fillMaxSize()
            .padding(32.dp),
        contentAlignment = Alignment.Center
    ) {
        Column(
            modifier = Modifier.fillMaxWidth(),
            horizontalAlignment = Alignment.CenterHorizontally,
            verticalArrangement = Arrangement.spacedBy(16.dp)
        ) {
            // Título
            Text(
                text = "Iniciar Sesión",
                style = MaterialTheme.typography.headlineLarge,
                color = MaterialTheme.colorScheme.primary
            )

            Spacer(modifier = Modifier.height(24.dp))

            // Campo de usuario
            OutlinedTextField(
                value = username,
                onValueChange = { 
                    username = it
                    errorMessage = null
                },
                label = { Text("Usuario") },
                placeholder = { Text("Ingresa tu usuario") },
                singleLine = true,
                modifier = Modifier.fillMaxWidth(),
                enabled = !isLoading
            )

            // Campo de contraseña con toggle de visibilidad
            OutlinedTextField(
                value = password,
                onValueChange = { 
                    password = it
                    errorMessage = null
                },
                label = { Text("Contraseña") },
                placeholder = { Text("Ingresa tu contraseña") },
                singleLine = true,
                visualTransformation = if (passwordVisible) {
                    VisualTransformation.None
                } else {
                    PasswordVisualTransformation()
                },
                trailingIcon = {
                    IconButton(onClick = { passwordVisible = !passwordVisible }) {
                        Icon(
                            imageVector = if (passwordVisible) {
                                Icons.Default.Visibility
                            } else {
                                Icons.Default.VisibilityOff
                            },
                            contentDescription = if (passwordVisible) {
                                "Ocultar contraseña"
                            } else {
                                "Mostrar contraseña"
                            }
                        )
                    }
                },
                modifier = Modifier.fillMaxWidth(),
                enabled = !isLoading
            )

            // Mensaje de error
            if (errorMessage != null) {
                Text(
                    text = errorMessage!!,
                    color = MaterialTheme.colorScheme.error,
                    style = MaterialTheme.typography.bodySmall
                )
            }

            Spacer(modifier = Modifier.height(8.dp))

            // Botón de login
            Button(
                onClick = {
                    isLoading = true
                    // Simular autenticación
                    performLogin(
                        username = username,
                        password = password,
                        onSuccess = {
                            isLoading = false
                            println("✅ Login exitoso: $username")
                        },
                        onError = { error ->
                            isLoading = false
                            errorMessage = error
                        }
                    )
                },
                modifier = Modifier
                    .fillMaxWidth()
                    .height(56.dp),
                enabled = isFormValid && !isLoading
            ) {
                if (isLoading) {
                    CircularProgressIndicator(
                        modifier = Modifier.size(24.dp),
                        color = MaterialTheme.colorScheme.onPrimary
                    )
                } else {
                    Text(
                        text = "Iniciar Sesión",
                        style = MaterialTheme.typography.titleMedium
                    )
                }
            }

            // Botón secundario
            TextButton(
                onClick = {
                    println("Olvidé mi contraseña")
                },
                enabled = !isLoading
            ) {
                Text("¿Olvidaste tu contraseña?")
            }
        }
    }
}

/**
 * Simula una llamada de autenticación asíncrona
 */
fun performLogin(
    username: String,
    password: String,
    onSuccess: () -> Unit,
    onError: (String) -> Unit
) {
    // Simular delay de red con Thread
    Thread {
        Thread.sleep(1500) // 1.5 segundos
        
        // Validación simple (en producción sería API real)
        if (username == "admin" && password == "1234") {
            onSuccess()
        } else {
            onError("Usuario o contraseña incorrectos")
        }
    }.start()
}

// Anotación @Preview para previsualizar sin ejecutar
@Preview
@Composable
fun LoginScreenPreview() {
    MaterialTheme {
        LoginScreen()
    }
}
```

## Configuración avanzada del Window

### 1. Control total de la ventana

```kotlin
fun main() = application {
    val windowState = rememberWindowState(
        width = 1024.dp,
        height = 768.dp,
        position = WindowPosition(Alignment.Center)
    )

    Window(
        onCloseRequest = ::exitApplication,
        title = "Mi App Avanzada",
        state = windowState,
        
        // Configuraciones de ventana
        resizable = true,
        undecorated = false, // false = con barra de título nativa
        transparent = false,
        alwaysOnTop = false,
        
        // Ícono de la ventana (en la barra de tareas)
        icon = painterResource("icon.png")
    ) {
        AppContent()
    }
}
```

### 2. Manejo del cierre de ventana

```kotlin
fun main() = application {
    var isOpen by remember { mutableStateOf(true) }
    
    if (isOpen) {
        Window(
            onCloseRequest = {
                // Mostrar diálogo de confirmación
                val confirmed = showConfirmDialog(
                    title = "Cerrar aplicación",
                    message = "¿Estás seguro de que quieres salir?"
                )
                
                if (confirmed) {
                    isOpen = false
                }
            },
            title = "App con confirmación"
        ) {
            AppContent()
        }
    }
}

fun showConfirmDialog(title: String, message: String): Boolean {
    // Aquí usarías un diálogo de Compose o AWT
    // Por simplicidad, retornamos true
    return true
}
```

### 3. Múltiples ventanas

```kotlin
fun main() = application {
    var isMainWindowOpen by remember { mutableStateOf(true) }
    var isSettingsWindowOpen by remember { mutableStateOf(false) }

    // Ventana principal
    if (isMainWindowOpen) {
        Window(
            onCloseRequest = { isMainWindowOpen = false },
            title = "Ventana Principal"
        ) {
            Column {
                Button(onClick = { isSettingsWindowOpen = true }) {
                    Text("Abrir Configuración")
                }
            }
        }
    }

    // Ventana de configuración
    if (isSettingsWindowOpen) {
        Window(
            onCloseRequest = { isSettingsWindowOpen = false },
            title = "Configuración",
            state = rememberWindowState(width = 400.dp, height = 300.dp)
        ) {
            SettingsContent()
        }
    }
}
```

## Manejo de estado avanzado

### 1. ViewModel pattern (sin Android Architecture Components)

```kotlin
// LoginViewModel.kt
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow

class LoginViewModel {
    private val _uiState = MutableStateFlow(LoginUiState())
    val uiState: StateFlow<LoginUiState> = _uiState.asStateFlow()

    fun onUsernameChange(username: String) {
        _uiState.value = _uiState.value.copy(
            username = username,
            errorMessage = null
        )
    }

    fun onPasswordChange(password: String) {
        _uiState.value = _uiState.value.copy(
            password = password,
            errorMessage = null
        )
    }

    fun onLoginClick() {
        _uiState.value = _uiState.value.copy(isLoading = true)
        
        // Lógica de autenticación
        Thread {
            Thread.sleep(1500)
            
            val currentState = _uiState.value
            if (currentState.username == "admin" && currentState.password == "1234") {
                _uiState.value = currentState.copy(
                    isLoading = false,
                    isLoggedIn = true
                )
            } else {
                _uiState.value = currentState.copy(
                    isLoading = false,
                    errorMessage = "Credenciales inválidas"
                )
            }
        }.start()
    }
}

data class LoginUiState(
    val username: String = "",
    val password: String = "",
    val isLoading: Boolean = false,
    val isLoggedIn: Boolean = false,
    val errorMessage: String? = null
)
```

```kotlin
// Uso en Composable
@Composable
fun LoginScreenWithViewModel() {
    val viewModel = remember { LoginViewModel() }
    val uiState by viewModel.uiState.collectAsState()

    Column {
        OutlinedTextField(
            value = uiState.username,
            onValueChange = viewModel::onUsernameChange,
            label = { Text("Usuario") }
        )
        
        OutlinedTextField(
            value = uiState.password,
            onValueChange = viewModel::onPasswordChange,
            label = { Text("Contraseña") }
        )
        
        Button(
            onClick = viewModel::onLoginClick,
            enabled = !uiState.isLoading
        ) {
            Text(if (uiState.isLoading) "Cargando..." else "Login")
        }
        
        uiState.errorMessage?.let { error ->
            Text(error, color = Color.Red)
        }
    }
}
```

## Menú de aplicación nativo

```kotlin
import androidx.compose.ui.window.MenuBar

fun main() = application {
    Window(
        onCloseRequest = ::exitApplication,
        title = "App con Menú"
    ) {
        // Menú nativo (macOS menu bar, Windows menu)
        MenuBar {
            Menu("Archivo") {
                Item(
                    "Nuevo",
                    onClick = { println("Nuevo archivo") },
                    shortcut = KeyShortcut(Key.N, ctrl = true)
                )
                Item(
                    "Abrir",
                    onClick = { println("Abrir archivo") },
                    shortcut = KeyShortcut(Key.O, ctrl = true)
                )
                Separator()
                Item(
                    "Salir",
                    onClick = ::exitApplication,
                    shortcut = KeyShortcut(Key.Q, ctrl = true)
                )
            }
            
            Menu("Editar") {
                Item("Copiar", onClick = { /* ... */ })
                Item("Pegar", onClick = { /* ... */ })
            }
            
            Menu("Ayuda") {
                Item("Acerca de", onClick = { /* ... */ })
            }
        }

        AppContent()
    }
}
```

## Diálogos nativos del sistema

```kotlin
import androidx.compose.ui.window.DialogWindow
import java.awt.FileDialog
import java.awt.Frame

// Diálogo de archivo nativo
fun openFileDialog(): String? {
    val dialog = FileDialog(null as Frame?, "Seleccionar archivo", FileDialog.LOAD)
    dialog.isVisible = true
    
    return if (dialog.file != null) {
        "${dialog.directory}${dialog.file}"
    } else {
        null
    }
}

// Uso en Composable
@Composable
fun FilePickerExample() {
    var selectedFile by remember { mutableStateOf<String?>(null) }

    Column {
        Button(onClick = {
            selectedFile = openFileDialog()
        }) {
            Text("Seleccionar Archivo")
        }
        
        selectedFile?.let {
            Text("Archivo seleccionado: $it")
        }
    }
}

// Diálogo personalizado con Compose
@Composable
fun CustomDialog() {
    var showDialog by remember { mutableStateOf(false) }

    Button(onClick = { showDialog = true }) {
        Text("Mostrar Diálogo")
    }

    if (showDialog) {
        DialogWindow(
            onCloseRequest = { showDialog = false },
            title = "Diálogo Personalizado",
            state = rememberDialogState(width = 400.dp, height = 200.dp)
        ) {
            Box(
                modifier = Modifier.fillMaxSize().padding(16.dp),
                contentAlignment = Alignment.Center
            ) {
                Column(
                    horizontalAlignment = Alignment.CenterHorizontally,
                    verticalArrangement = Arrangement.spacedBy(16.dp)
                ) {
                    Text("¿Estás seguro?")
                    
                    Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                        Button(onClick = { showDialog = false }) {
                            Text("Cancelar")
                        }
                        Button(onClick = {
                            showDialog = false
                            // Acción confirmada
                        }) {
                            Text("Confirmar")
                        }
                    }
                }
            }
        }
    }
}
```

## Acceso a recursos

```kotlin
// Cargar imagen desde resources
import androidx.compose.ui.res.painterResource

@Composable
fun ImageExample() {
    Image(
        painter = painterResource("logo.png"),
        contentDescription = "Logo",
        modifier = Modifier.size(100.dp)
    )
}

// Cargar archivo de texto
fun loadTextResource(resourcePath: String): String {
    return object {}.javaClass.getResource(resourcePath)?.readText() ?: ""
}

// Uso
val content = loadTextResource("/data/sample.txt")
```

## Empaquetado y distribución

### 1. Ejecutar en modo desarrollo

```bash
# Desde terminal
./gradlew run

# Desde IntelliJ
Click en el botón de Run (▶) junto a fun main()
```

### 2. Crear paquete de instalación

```bash
# Para el sistema operativo actual
./gradlew createDistributable

# Para todos los sistemas operativos
./gradlew packageDistributionForCurrentOS

# Específicos:
./gradlew packageDmg    # macOS
./gradlew packageMsi    # Windows
./gradlew packageDeb    # Linux (Debian/Ubuntu)
./gradlew packageRpm    # Linux (RedHat/Fedora)
```

### 3. Ubicación de los paquetes

```
build/
└── compose/
    └── binaries/
        └── main/
            ├── dmg/          # macOS
            ├── msi/          # Windows
            └── deb/          # Linux
```

### 4. Configuración avanzada de distribución

```kotlin
// build.gradle.kts
compose.desktop {
    application {
        mainClass = "MainKt"
        
        nativeDistributions {
            targetFormats(
                TargetFormat.Dmg,
                TargetFormat.Msi,
                TargetFormat.Deb,
                TargetFormat.Rpm
            )
            
            packageName = "MiApp"
            packageVersion = "1.0.0"
            description = "Mi aplicación de escritorio"
            copyright = "© 2024 Mi Empresa"
            vendor = "Mi Empresa"
            licenseFile.set(project.file("LICENSE.txt"))
            
            // Recursos adicionales
            appResourcesRootDir.set(project.layout.projectDirectory.dir("resources"))
            
            // Argumentos de la JVM
            jvmArgs += listOf(
                "-Xms128m",
                "-Xmx512m"
            )
            
            macOS {
                bundleID = "com.miempresa.miapp"
                iconFile.set(project.file("icon.icns"))
                
                // Firma de código (requiere certificado de Apple Developer)
                signing {
                    sign.set(true)
                    identity.set("Developer ID Application: Tu Nombre")
                }
            }
            
            windows {
                iconFile.set(project.file("icon.ico"))
                menuGroup = "MiApp"
                perUserInstall = true
                dirChooser = true
                
                // GUID único para actualizaciones
                upgradeUuid = "REEMPLAZAR-CON-UUID-GENERADO"
            }
            
            linux {
                iconFile.set(project.file("icon.png"))
                packageName = "mi-app"
                debMaintainer = "correo@ejemplo.com"
                menuGroup = "Utilidades"
                appCategory = "utils"
            }
        }
    }
}
```

## Integración con librerías de Kotlin

### 1. Ktor para networking

```kotlin
// build.gradle.kts
dependencies {
    implementation("io.ktor:ktor-client-core:2.3.7")
    implementation("io.ktor:ktor-client-cio:2.3.7")
    implementation("io.ktor:ktor-client-content-negotiation:2.3.7")
    implementation("io.ktor:ktor-serialization-kotlinx-json:2.3.7")
}
```

```kotlin
// ApiClient.kt
import io.ktor.client.*
import io.ktor.client.call.*
import io.ktor.client.request.*
import kotlinx.serialization.Serializable

@Serializable
data class User(val id: Int, val name: String, val email: String)

class ApiClient {
    private val client = HttpClient {
        install(ContentNegotiation) {
            json()
        }
    }
    
    suspend fun fetchUsers(): List<User> {
        return client.get("https://api.ejemplo.com/users").body()
    }
}
```

### 2. SQLDelight para base de datos local

```kotlin
// build.gradle.kts
plugins {
    id("app.cash.sqldelight") version "2.0.1"
}

dependencies {
    implementation("app.cash.sqldelight:sqlite-driver:2.0.1")
}

sqldelight {
    databases {
        create("Database") {
            packageName.set("com.miapp.db")
        }
    }
}
```

## Mejores prácticas

### 1. Arquitectura recomendada

```
src/main/kotlin/
├── ui/
│   ├── screens/
│   │   ├── LoginScreen.kt
│   │   └── HomeScreen.kt
│   ├── components/
│   │   └── CustomButton.kt
│   └── theme/
│       └── Theme.kt
├── data/
│   ├── repository/
│   └── api/
├── domain/
│   └── models/
└── Main.kt
```

### 2. Tema personalizado

```kotlin
// theme/Theme.kt
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.lightColorScheme

private val LightColors = lightColorScheme(
    primary = Color(0xFF6200EE),
    secondary = Color(0xFF03DAC6),
    background = Color(0xFFF5F5F5)
)

private val DarkColors = darkColorScheme(
    primary = Color(0xFFBB86FC),
    secondary = Color(0xFF03DAC6),
    background = Color(0xFF121212)
)

@Composable
fun AppTheme(
    darkTheme: Boolean = false,
    content: @Composable () -> Unit
) {
    MaterialTheme(
        colorScheme = if (darkTheme) DarkColors else LightColors,
        content = content
    )
}
```

### 3. Performance

```kotlin
// Usar derivedStateOf para cálculos costosos
@Composable
fun ExpensiveCalculation(list: List<Item>) {
    val filteredList by remember {
        derivedStateOf {
            list.filter { it.isValid }
        }
    }
    
    LazyColumn {
        items(filteredList) { item ->
            ItemRow(item)
        }
    }
}

// Usar key para listas dinámicas
LazyColumn {
    items(items, key = { it.id }) { item ->
        ItemRow(item)
    }
}
```

## Comandos útiles

```bash
# Limpiar build
./gradlew clean

# Ejecutar aplicación
./gradlew run

# Crear ejecutable (sin instalador)
./gradlew createDistributable

# Crear instalador para tu OS
./gradlew packageDistributionForCurrentOS

# Ver tareas disponibles
./gradlew tasks

# Build con logs detallados
./gradlew run --info
```

## Debugging

```kotlin
// Logging simple
println("Debug: Usuario ingresado = $username")

// Logging con marca de tiempo
import java.time.LocalDateTime

fun log(message: String) {
    println("[${LocalDateTime.now()}] $message")
}

// Breakpoints
// En IntelliJ, click en el margen izquierdo junto al número de línea
// Luego Run → Debug en lugar de Run
```

## Recursos y documentación

**Documentación oficial:**
- [Compose Multiplatform Documentation](https://www.jetbrains.com/compose/)
- [Compose Desktop Tutorial](https://github.com/JetBrains/compose-multiplatform-desktop-template)
- [Jetpack Compose Guidelines](https://developer.android.com/jetpack/compose)

**Ejemplos oficiales:**
- [Compose Multiplatform Examples](https://github.com/JetBrains/compose-multiplatform/tree/master/examples)
- [Notepad Sample](https://github.com/JetBrains/compose-multiplatform/tree/master/examples/notepad)
- [Image Viewer Sample](https://github.com/JetBrains/compose-multiplatform/tree/master/examples/imageviewer)

## Conclusión

Compose Desktop permite crear aplicaciones de escritorio profesionales aprovechando el conocimiento de Jetpack Compose:

**✅ Ventajas:**
- Sintaxis declarativa moderna
- Reutilización de código con Android
- Multiplataforma (Windows, macOS, Linux)
- Ligero comparado con Electron
- Material Design 3 integrado
- Hot reload para desarrollo rápido

**✅ Casos de uso ideales:**
- Herramientas internas de empresa
- Apps de productividad
- Clientes de escritorio para APIs
- Aplicaciones de gestión
- Herramientas de desarrollo

**✅ Cuándo considerar alternativas:**
- Si no sabes Kotlin (considera Electron/Tauri)
- Si necesitas soporte para iOS estable (aún experimental)
- Si tu equipo es puramente web (considera Electron)

---

**Fecha:** 08-2023  
**Referencia:** [Tutorial de Compose Desktop con Kotlin](https://www.youtube.com)