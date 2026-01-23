# Integración completa de Firebase en aplicaciones Android: autenticación, notificaciones, Crashlytics y Firestore

Guía completa sobre la integración de Firebase en aplicaciones Android, cubriendo configuración inicial, autenticación con múltiples proveedores (Email, Google, Facebook), notificaciones push con Cloud Messaging, detección de errores con Crashlytics, configuración remota y base de datos Cloud Firestore con operaciones CRUD.

## Introducción

Firebase es una plataforma de Google para el desarrollo rápido de aplicaciones móviles y web que proporciona infraestructura backend como servicio (BaaS). Permite a los desarrolladores centrarse en la experiencia de usuario y la lógica de la aplicación, delegando la complejidad de la infraestructura del servidor a Google.

**Servicios principales de Firebase:**
- Autenticación de usuarios
- Base de datos en tiempo real (Firestore)
- Almacenamiento de archivos
- Notificaciones push
- Analytics
- Crashlytics (detección de errores)
- Configuración remota
- Hosting

---

## 1. Integración inicial de Firebase

### Crear proyecto en Firebase Console

1. Accede a la consola de Firebase
2. Crea un nuevo proyecto
3. Configura Google Analytics (opcional pero recomendado)
4. Descarga el archivo `google-services.json`
5. Coloca el archivo en la carpeta `app/` de tu proyecto Android

### Configuración en Android Studio

**build.gradle (Project level):**

```gradle
// build.gradle (Project)
buildscript {
    repositories {
        google()
        mavenCentral()
    }
    dependencies {
        classpath 'com.android.tools.build:gradle:8.1.0'
        classpath 'com.google.gms:google-services:4.4.0'
        classpath 'org.jetbrains.kotlin:kotlin-gradle-plugin:1.9.0'
    }
}

allprojects {
    repositories {
        google()
        mavenCentral()
    }
}
```

**build.gradle (App level):**

```gradle
// build.gradle (Module: app)
plugins {
    id 'com.android.application'
    id 'org.jetbrains.kotlin.android'
    id 'com.google.gms.google-services'
}

android {
    namespace 'com.example.miapp'
    compileSdk 34

    defaultConfig {
        applicationId "com.example.miapp"
        minSdk 24
        targetSdk 34
        versionCode 1
        versionName "1.0"
    }

    buildFeatures {
        viewBinding true
    }
}

dependencies {
    // Firebase BoM (Bill of Materials) - gestiona versiones automáticamente
    implementation platform('com.google.firebase:firebase-bom:32.7.0')
    
    // Firebase Analytics
    implementation 'com.google.firebase:firebase-analytics-ktx'
    
    // Firebase Authentication
    implementation 'com.google.firebase:firebase-auth-ktx'
    
    // Cloud Firestore
    implementation 'com.google.firebase:firebase-firestore-ktx'
    
    // Cloud Messaging (Notificaciones Push)
    implementation 'com.google.firebase:firebase-messaging-ktx'
    
    // Crashlytics
    implementation 'com.google.firebase:firebase-crashlytics-ktx'
    
    // Remote Config
    implementation 'com.google.firebase:firebase-config-ktx'
    
    // Otras dependencias
    implementation 'androidx.core:core-ktx:1.12.0'
    implementation 'androidx.appcompat:appcompat:1.6.1'
    implementation 'com.google.android.material:material:1.11.0'
}
```

**Sincroniza el proyecto** después de agregar las dependencias.

---

## 2. Autenticación (Firebase Auth)

Firebase Authentication permite gestionar usuarios sin necesidad de un backend propio, soportando múltiples métodos de autenticación.

### Autenticación con email y contraseña

**Habilitar el método en Firebase Console:**
1. Ve a Authentication → Sign-in method
2. Habilita "Email/Password"

**Implementación en Android:**

```kotlin
// AuthActivity.kt
import com.google.firebase.auth.FirebaseAuth
import com.google.firebase.auth.ktx.auth
import com.google.firebase.ktx.Firebase

class AuthActivity : AppCompatActivity() {
    
    private lateinit var auth: FirebaseAuth
    private lateinit var binding: ActivityAuthBinding
    
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityAuthBinding.inflate(layoutInflater)
        setContentView(binding.root)
        
        // Inicializar Firebase Auth
        auth = Firebase.auth
        
        // Configurar listeners
        binding.btnRegister.setOnClickListener {
            registerUser()
        }
        
        binding.btnLogin.setOnClickListener {
            loginUser()
        }
    }
    
    private fun registerUser() {
        val email = binding.etEmail.text.toString()
        val password = binding.etPassword.text.toString()
        
        if (email.isEmpty() || password.isEmpty()) {
            Toast.makeText(this, "Por favor completa todos los campos", Toast.LENGTH_SHORT).show()
            return
        }
        
        // Crear usuario
        auth.createUserWithEmailAndPassword(email, password)
            .addOnCompleteListener(this) { task ->
                if (task.isSuccessful) {
                    // Registro exitoso
                    val user = auth.currentUser
                    Toast.makeText(this, "Usuario creado: ${user?.email}", Toast.LENGTH_SHORT).show()
                    navigateToHome()
                } else {
                    // Error al registrar
                    Toast.makeText(this, "Error: ${task.exception?.message}", Toast.LENGTH_SHORT).show()
                }
            }
    }
    
    private fun loginUser() {
        val email = binding.etEmail.text.toString()
        val password = binding.etPassword.text.toString()
        
        if (email.isEmpty() || password.isEmpty()) {
            Toast.makeText(this, "Por favor completa todos los campos", Toast.LENGTH_SHORT).show()
            return
        }
        
        // Iniciar sesión
        auth.signInWithEmailAndPassword(email, password)
            .addOnCompleteListener(this) { task ->
                if (task.isSuccessful) {
                    // Login exitoso
                    val user = auth.currentUser
                    Toast.makeText(this, "Bienvenido: ${user?.email}", Toast.LENGTH_SHORT).show()
                    navigateToHome()
                } else {
                    // Error al iniciar sesión
                    Toast.makeText(this, "Error: ${task.exception?.message}", Toast.LENGTH_SHORT).show()
                }
            }
    }
    
    private fun navigateToHome() {
        startActivity(Intent(this, HomeActivity::class.java))
        finish()
    }
    
    override fun onStart() {
        super.onStart()
        // Verificar si el usuario ya está autenticado
        val currentUser = auth.currentUser
        if (currentUser != null) {
            navigateToHome()
        }
    }
}
```

**Layout XML (activity_auth.xml):**

```xml
<?xml version="1.0" encoding="utf-8"?>
<LinearLayout xmlns:android="http://schemas.android.com/apk/res/android"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    android:orientation="vertical"
    android:padding="16dp"
    android:gravity="center">

    <EditText
        android:id="@+id/etEmail"
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:hint="Email"
        android:inputType="textEmailAddress"
        android:layout_marginBottom="16dp"/>

    <EditText
        android:id="@+id/etPassword"
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:hint="Contraseña"
        android:inputType="textPassword"
        android:layout_marginBottom="24dp"/>

    <Button
        android:id="@+id/btnRegister"
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:text="Registrarse"
        android:layout_marginBottom="8dp"/>

    <Button
        android:id="@+id/btnLogin"
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:text="Iniciar sesión"/>

</LinearLayout>
```

### Autenticación con Google Sign-In

**Dependencias adicionales:**

```gradle
dependencies {
    // Google Sign-In
    implementation 'com.google.android.gms:play-services-auth:20.7.0'
}
```

**Configuración en Firebase Console:**
1. Ve a Authentication → Sign-in method
2. Habilita "Google"
3. Descarga el archivo `google-services.json` actualizado
4. **Importante:** Registra la huella digital SHA-1 de tu proyecto en Firebase Console (Project Settings → Add fingerprint)

**Obtener SHA-1:**

```bash
# En la terminal de Android Studio
./gradlew signingReport

# O usando keytool
keytool -list -v -keystore ~/.android/debug.keystore -alias androiddebugkey -storepass android -keypass android
```

**Implementación:**

```kotlin
import com.google.android.gms.auth.api.signin.GoogleSignIn
import com.google.android.gms.auth.api.signin.GoogleSignInClient
import com.google.android.gms.auth.api.signin.GoogleSignInOptions
import com.google.android.gms.common.api.ApiException
import com.google.firebase.auth.GoogleAuthProvider

class AuthActivity : AppCompatActivity() {
    
    private lateinit var googleSignInClient: GoogleSignInClient
    private val RC_SIGN_IN = 9001
    
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        
        // Configurar Google Sign-In
        val gso = GoogleSignInOptions.Builder(GoogleSignInOptions.DEFAULT_SIGN_IN)
            .requestIdToken(getString(R.string.default_web_client_id))
            .requestEmail()
            .build()
        
        googleSignInClient = GoogleSignIn.getClient(this, gso)
        
        binding.btnGoogleSignIn.setOnClickListener {
            signInWithGoogle()
        }
    }
    
    private fun signInWithGoogle() {
        val signInIntent = googleSignInClient.signInIntent
        startActivityForResult(signInIntent, RC_SIGN_IN)
    }
    
    override fun onActivityResult(requestCode: Int, resultCode: Int, data: Intent?) {
        super.onActivityResult(requestCode, resultCode, data)
        
        if (requestCode == RC_SIGN_IN) {
            val task = GoogleSignIn.getSignedInAccountFromIntent(data)
            try {
                // Autenticación exitosa con Google
                val account = task.getResult(ApiException::class.java)
                firebaseAuthWithGoogle(account.idToken!!)
            } catch (e: ApiException) {
                Toast.makeText(this, "Error al autenticar con Google", Toast.LENGTH_SHORT).show()
            }
        }
    }
    
    private fun firebaseAuthWithGoogle(idToken: String) {
        val credential = GoogleAuthProvider.getCredential(idToken, null)
        auth.signInWithCredential(credential)
            .addOnCompleteListener(this) { task ->
                if (task.isSuccessful) {
                    val user = auth.currentUser
                    Toast.makeText(this, "Bienvenido: ${user?.displayName}", Toast.LENGTH_SHORT).show()
                    navigateToHome()
                } else {
                    Toast.makeText(this, "Error: ${task.exception?.message}", Toast.LENGTH_SHORT).show()
                }
            }
    }
}
```

### Autenticación con Facebook Login

**Dependencias adicionales:**

```gradle
dependencies {
    // Facebook SDK
    implementation 'com.facebook.android:facebook-login:16.2.0'
}
```

**Configuración en Facebook Developers:**
1. Crea una app en developers.facebook.com
2. Agrega el paquete de tu app y el hash de la clave
3. Copia el App ID y App Secret

**Configuración en Firebase Console:**
1. Habilita Facebook en Authentication → Sign-in method
2. Ingresa el App ID y App Secret de Facebook
3. Copia la URL de redireccionamiento OAuth en la configuración de Facebook

**AndroidManifest.xml:**

```xml
<application>
    <!-- ... -->
    
    <meta-data
        android:name="com.facebook.sdk.ApplicationId"
        android:value="@string/facebook_app_id"/>
    
    <activity
        android:name="com.facebook.FacebookActivity"
        android:configChanges="keyboard|keyboardHidden|screenLayout|screenSize|orientation"
        android:label="@string/app_name"/>
    
    <activity
        android:name="com.facebook.CustomTabActivity"
        android:exported="true">
        <intent-filter>
            <action android:name="android.intent.action.VIEW"/>
            <category android:name="android.intent.category.DEFAULT"/>
            <category android:name="android.intent.category.BROWSABLE"/>
            <data android:scheme="@string/fb_login_protocol_scheme"/>
        </intent-filter>
    </activity>
</application>
```

**Implementación:**

```kotlin
import com.facebook.CallbackManager
import com.facebook.FacebookCallback
import com.facebook.FacebookException
import com.facebook.login.LoginResult
import com.facebook.login.widget.LoginButton
import com.google.firebase.auth.FacebookAuthProvider

class AuthActivity : AppCompatActivity() {
    
    private lateinit var callbackManager: CallbackManager
    
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        
        // Inicializar Facebook SDK
        callbackManager = CallbackManager.Factory.create()
        
        val loginButton = binding.btnFacebookLogin
        loginButton.setPermissions("email", "public_profile")
        
        loginButton.registerCallback(callbackManager, object : FacebookCallback<LoginResult> {
            override fun onSuccess(result: LoginResult) {
                handleFacebookAccessToken(result.accessToken.token)
            }
            
            override fun onCancel() {
                Toast.makeText(this@AuthActivity, "Login cancelado", Toast.LENGTH_SHORT).show()
            }
            
            override fun onError(error: FacebookException) {
                Toast.makeText(this@AuthActivity, "Error: ${error.message}", Toast.LENGTH_SHORT).show()
            }
        })
    }
    
    private fun handleFacebookAccessToken(token: String) {
        val credential = FacebookAuthProvider.getCredential(token)
        auth.signInWithCredential(credential)
            .addOnCompleteListener(this) { task ->
                if (task.isSuccessful) {
                    val user = auth.currentUser
                    Toast.makeText(this, "Bienvenido: ${user?.displayName}", Toast.LENGTH_SHORT).show()
                    navigateToHome()
                } else {
                    Toast.makeText(this, "Error: ${task.exception?.message}", Toast.LENGTH_SHORT).show()
                }
            }
    }
    
    override fun onActivityResult(requestCode: Int, resultCode: Int, data: Intent?) {
        super.onActivityResult(requestCode, resultCode, data)
        callbackManager.onActivityResult(requestCode, resultCode, data)
    }
}
```

---

## 3. Notificaciones push (Cloud Messaging - FCM)

Firebase Cloud Messaging permite enviar notificaciones push a los dispositivos de los usuarios.

### Implementación del servicio de mensajería

**AndroidManifest.xml:**

```xml
<service
    android:name=".MyFirebaseMessagingService"
    android:exported="false">
    <intent-filter>
        <action android:name="com.google.firebase.MESSAGING_EVENT"/>
    </intent-filter>
</service>
```

**MyFirebaseMessagingService.kt:**

```kotlin
import com.google.firebase.messaging.FirebaseMessagingService
import com.google.firebase.messaging.RemoteMessage
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.content.Context
import android.content.Intent
import android.os.Build
import androidx.core.app.NotificationCompat

class MyFirebaseMessagingService : FirebaseMessagingService() {
    
    override fun onMessageReceived(remoteMessage: RemoteMessage) {
        super.onMessageReceived(remoteMessage)
        
        // Manejar notificación
        remoteMessage.notification?.let {
            showNotification(it.title, it.body)
        }
        
        // Manejar datos adicionales
        if (remoteMessage.data.isNotEmpty()) {
            handleDataPayload(remoteMessage.data)
        }
    }
    
    override fun onNewToken(token: String) {
        super.onNewToken(token)
        // Enviar el token al servidor si es necesario
        Log.d("FCM", "Nuevo token: $token")
        // Aquí puedes enviar el token a tu backend
    }
    
    private fun showNotification(title: String?, message: String?) {
        val notificationManager = getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager
        val channelId = "default_channel"
        
        // Crear canal de notificación (Android 8.0+)
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            val channel = NotificationChannel(
                channelId,
                "Notificaciones generales",
                NotificationManager.IMPORTANCE_HIGH
            )
            notificationManager.createNotificationChannel(channel)
        }
        
        // Intent para abrir la app al tocar la notificación
        val intent = Intent(this, MainActivity::class.java)
        val pendingIntent = PendingIntent.getActivity(
            this, 0, intent,
            PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
        )
        
        // Construir notificación
        val notification = NotificationCompat.Builder(this, channelId)
            .setContentTitle(title ?: "Notificación")
            .setContentText(message ?: "")
            .setSmallIcon(R.drawable.ic_notification)
            .setAutoCancel(true)
            .setContentIntent(pendingIntent)
            .setPriority(NotificationCompat.PRIORITY_HIGH)
            .build()
        
        notificationManager.notify(0, notification)
    }
    
    private fun handleDataPayload(data: Map<String, String>) {
        // Procesar datos adicionales de la notificación
        val action = data["action"]
        val url = data["url"]
        
        Log.d("FCM", "Acción: $action, URL: $url")
        
        // Realizar acciones basadas en los datos recibidos
        when (action) {
            "open_screen" -> {
                // Abrir pantalla específica
            }
            "open_url" -> {
                // Abrir URL
            }
        }
    }
}
```

### Obtener token de registro

```kotlin
import com.google.firebase.messaging.FirebaseMessaging

// En tu Activity o Fragment
FirebaseMessaging.getInstance().token.addOnCompleteListener { task ->
    if (task.isSuccessful) {
        val token = task.result
        Log.d("FCM", "Token: $token")
        // Enviar token a tu servidor
    }
}
```

### Suscribirse a topics (temas)

```kotlin
// Suscribirse a un tema
FirebaseMessaging.getInstance().subscribeToTopic("noticias")
    .addOnCompleteListener { task ->
        if (task.isSuccessful) {
            Toast.makeText(this, "Suscrito a noticias", Toast.LENGTH_SHORT).show()
        }
    }

// Desuscribirse de un tema
FirebaseMessaging.getInstance().unsubscribeFromTopic("noticias")
    .addOnCompleteListener { task ->
        if (task.isSuccessful) {
            Toast.makeText(this, "Desuscrito de noticias", Toast.LENGTH_SHORT).show()
        }
    }
```

### Enviar notificaciones desde Firebase Console

1. Ve a Cloud Messaging en Firebase Console
2. Click en "Send your first message"
3. Escribe título y mensaje
4. Selecciona el público objetivo:
   - **Todos los dispositivos**: Envía a todos
   - **Topic**: Envía a usuarios suscritos a un tema
   - **Token**: Envía a un dispositivo específico
5. Agrega datos adicionales (opcional) en "Additional options" → "Custom data"

**Formato de datos personalizados:**
```json
{
  "action": "open_screen",
  "screen": "DetailActivity",
  "id": "123"
}
```

---

## 4. Detección de errores (Crashlytics)

Firebase Crashlytics es una herramienta esencial para monitorizar fallos en la aplicación cuando ya está en producción.

### Configuración

**build.gradle (Project):**

```gradle
buildscript {
    dependencies {
        classpath 'com.google.firebase:firebase-crashlytics-gradle:2.9.9'
    }
}
```

**build.gradle (App):**

```gradle
plugins {
    id 'com.google.firebase.crashlytics'
}

dependencies {
    implementation 'com.google.firebase:firebase-crashlytics-ktx'
    implementation 'com.google.firebase:firebase-analytics-ktx'
}
```

### Uso de Crashlytics

```kotlin
import com.google.firebase.crashlytics.FirebaseCrashlytics

class MainActivity : AppCompatActivity() {
    
    private val crashlytics = FirebaseCrashlytics.getInstance()
    
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        
        // Habilitar recopilación de reportes
        crashlytics.setCrashlyticsCollectionEnabled(true)
        
        // Registrar información del usuario
        crashlytics.setUserId("user_123")
        crashlytics.setCustomKey("nivel_usuario", "premium")
        crashlytics.setCustomKey("version_app", "1.0.0")
        
        // Registrar eventos personalizados
        crashlytics.log("Usuario entró a MainActivity")
        
        // Forzar un crash para probar (solo para desarrollo)
        binding.btnTestCrash.setOnClickListener {
            throw RuntimeException("Error de prueba para Crashlytics")
        }
        
        // Registrar excepciones no fatales
        try {
            // Código que puede fallar
            val result = 10 / 0
        } catch (e: Exception) {
            crashlytics.recordException(e)
            Toast.makeText(this, "Error registrado en Crashlytics", Toast.LENGTH_SHORT).show()
        }
    }
    
    private fun someFunction() {
        try {
            // Operación que puede fallar
            loadData()
        } catch (e: Exception) {
            // Registrar error con contexto adicional
            crashlytics.setCustomKey("funcion", "someFunction")
            crashlytics.setCustomKey("timestamp", System.currentTimeMillis())
            crashlytics.recordException(e)
        }
    }
}
```

### Ver reportes en Firebase Console

1. Ve a Crashlytics en Firebase Console
2. Verás lista de crashes con:
   - Número de usuarios afectados
   - Número de ocurrencias
   - Versión de la app
   - Modelo de dispositivo
   - Sistema operativo
   - Stack trace completo
   - Línea exacta de código donde falló

---

## 5. Configuración remota (Remote Config)

Remote Config permite cambiar el comportamiento o apariencia de la aplicación desde Firebase Console sin necesidad de subir una nueva actualización a la Play Store.

### Configuración

```gradle
dependencies {
    implementation 'com.google.firebase:firebase-config-ktx'
}
```

### Implementación

```kotlin
import com.google.firebase.remoteconfig.FirebaseRemoteConfig
import com.google.firebase.remoteconfig.ktx.remoteConfig
import com.google.firebase.remoteconfig.ktx.remoteConfigSettings
import com.google.firebase.ktx.Firebase

class MainActivity : AppCompatActivity() {
    
    private lateinit var remoteConfig: FirebaseRemoteConfig
    
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        
        // Inicializar Remote Config
        remoteConfig = Firebase.remoteConfig
        
        // Configurar intervalo de actualización (para desarrollo: 0, producción: 3600)
        val configSettings = remoteConfigSettings {
            minimumFetchIntervalInSeconds = 3600 // 1 hora
        }
        remoteConfig.setConfigSettingsAsync(configSettings)
        
        // Establecer valores por defecto
        remoteConfig.setDefaultsAsync(R.xml.remote_config_defaults)
        
        // Obtener y activar configuración remota
        fetchAndActivate()
    }
    
    private fun fetchAndActivate() {
        remoteConfig.fetchAndActivate()
            .addOnCompleteListener(this) { task ->
                if (task.isSuccessful) {
                    Log.d("RemoteConfig", "Configuración actualizada")
                    applyConfig()
                } else {
                    Log.e("RemoteConfig", "Error al obtener configuración")
                }
            }
    }
    
    private fun applyConfig() {
        // Obtener valores
        val welcomeMessage = remoteConfig.getString("welcome_message")
        val isFeatureEnabled = remoteConfig.getBoolean("new_feature_enabled")
        val maxItems = remoteConfig.getLong("max_items")
        val backgroundColor = remoteConfig.getString("background_color")
        
        // Aplicar configuración
        binding.tvWelcome.text = welcomeMessage
        binding.btnNewFeature.isVisible = isFeatureEnabled
        
        // Cambiar color de fondo
        try {
            binding.root.setBackgroundColor(Color.parseColor(backgroundColor))
        } catch (e: Exception) {
            Log.e("RemoteConfig", "Color inválido: $backgroundColor")
        }
    }
}
```

**remote_config_defaults.xml** (res/xml/):

```xml
<?xml version="1.0" encoding="utf-8"?>
<defaultsMap>
    <entry>
        <key>welcome_message</key>
        <value>Bienvenido a la aplicación</value>
    </entry>
    <entry>
        <key>new_feature_enabled</key>
        <value>false</value>
    </entry>
    <entry>
        <key>max_items</key>
        <value>10</value>
    </entry>
    <entry>
        <key>background_color</key>
        <value>#FFFFFF</value>
    </entry>
</defaultsMap>
```

### Configurar valores en Firebase Console

1. Ve a Remote Config en Firebase Console
2. Click en "Add parameter"
3. Agrega parámetros:
   - **welcome_message**: "¡Hola! Disfruta las nuevas funciones"
   - **new_feature_enabled**: true
   - **max_items**: 20
   - **background_color**: "#F5F5F5"
4. Click en "Publish changes"

**Casos de uso:**
- Mostrar/ocultar features sin actualizar la app
- Cambiar textos y traducciones
- Modificar colores y temas
- Ajustar límites y configuraciones
- A/B testing
- Desactivar funciones problemáticas rápidamente

---

## 6. Base de datos (Cloud Firestore)

Cloud Firestore es una base de datos NoSQL flexible y escalable para desarrollo móvil y web.

### Estructura de datos

Firestore organiza los datos en:
- **Colecciones**: Contenedores de documentos (ej: `users`, `products`)
- **Documentos**: Registros individuales con campos (ej: `user_123`)
- **Subcolecciones**: Colecciones dentro de documentos

```
users (colección)
  ├── user_123 (documento)
  │   ├── name: "Juan"
  │   ├── email: "juan@example.com"
  │   └── posts (subcolección)
  │       └── post_1 (documento)
  │           ├── title: "Mi primer post"
  │           └── date: "2024-01-15"
  └── user_456 (documento)
      ├── name: "María"
      └── email: "maria@example.com"
```

### Configuración

```gradle
dependencies {
    implementation 'com.google.firebase:firebase-firestore-ktx'
}
```

### Operaciones CRUD

**Modelo de datos:**

```kotlin
data class User(
    val name: String = "",
    val email: String = "",
    val age: Int = 0,
    val phone: String = "",
    val createdAt: Long = System.currentTimeMillis()
)
```

**Implementación completa:**

```kotlin
import com.google.firebase.firestore.FirebaseFirestore
import com.google.firebase.firestore.ktx.firestore
import com.google.firebase.firestore.ktx.toObject
import com.google.firebase.ktx.Firebase

class FirestoreActivity : AppCompatActivity() {
    
    private val db: FirebaseFirestore = Firebase.firestore
    private val usersCollection = db.collection("users")
    
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        
        binding.btnSave.setOnClickListener { saveUser() }
        binding.btnRead.setOnClickListener { readUser() }
        binding.btnUpdate.setOnClickListener { updateUser() }
        binding.btnDelete.setOnClickListener { deleteUser() }
        binding.btnReadAll.setOnClickListener { readAllUsers() }
    }
    
    // CREATE - Guardar datos
    private fun saveUser() {
        val email = binding.etEmail.text.toString()
        
        val user = User(
            name = binding.etName.text.toString(),
            email = email,
            age = binding.etAge.text.toString().toIntOrNull() ?: 0,
            phone = binding.etPhone.text.toString()
        )
        
        // Opción 1: Guardar con ID personalizado (email)
        usersCollection.document(email).set(user)
            .addOnSuccessListener {
                Toast.makeText(this, "Usuario guardado", Toast.LENGTH_SHORT).show()
                clearFields()
            }
            .addOnFailureListener { e ->
                Toast.makeText(this, "Error: ${e.message}", Toast.LENGTH_SHORT).show()
            }
        
        // Opción 2: Guardar con ID autogenerado
        /*
        usersCollection.add(user)
            .addOnSuccessListener { documentReference ->
                Toast.makeText(this, "Usuario guardado con ID: ${documentReference.id}", Toast.LENGTH_SHORT).show()
            }
        */
    }
    
    // READ - Leer un documento específico
    private fun readUser() {
        val email = binding.etEmail.text.toString()
        
        if (email.isEmpty()) {
            Toast.makeText(this, "Ingresa un email", Toast.LENGTH_SHORT).show()
            return
        }
        
        usersCollection.document(email).get()
            .addOnSuccessListener { document ->
                if (document.exists()) {
                    val user = document.toObject<User>()
                    user?.let {
                        binding.etName.setText(it.name)
                        binding.etAge.setText(it.age.toString())
                        binding.etPhone.setText(it.phone)
                        Toast.makeText(this, "Usuario encontrado", Toast.LENGTH_SHORT).show()
                    }
                } else {
                    Toast.makeText(this, "Usuario no encontrado", Toast.LENGTH_SHORT).show()
                }
            }
            .addOnFailureListener { e ->
                Toast.makeText(this, "Error: ${e.message}", Toast.LENGTH_SHORT).show()
            }
    }
    
    // READ - Leer todos los documentos
    private fun readAllUsers() {
        usersCollection.get()
            .addOnSuccessListener { documents ->
                val usersList = mutableListOf<User>()
                for (document in documents) {
                    val user = document.toObject<User>()
                    usersList.add(user)
                }
                
                // Mostrar en RecyclerView o ListView
                displayUsers(usersList)
                Toast.makeText(this, "${usersList.size} usuarios encontrados", Toast.LENGTH_SHORT).show()
            }
            .addOnFailureListener { e ->
                Toast.makeText(this, "Error: ${e.message}", Toast.LENGTH_SHORT).show()
            }
    }
    
    // UPDATE - Actualizar datos
    private fun updateUser() {
        val email = binding.etEmail.text.toString()
        
        if (email.isEmpty()) {
            Toast.makeText(this, "Ingresa un email", Toast.LENGTH_SHORT).show()
            return
        }
        
        // Opción 1: Actualizar campos específicos
        val updates = hashMapOf<String, Any>(
            "name" to binding.etName.text.toString(),
            "age" to (binding.etAge.text.toString().toIntOrNull() ?: 0),
            "phone" to binding.etPhone.text.toString()
        )
        
        usersCollection.document(email).update(updates)
            .addOnSuccessListener {
                Toast.makeText(this, "Usuario actualizado", Toast.LENGTH_SHORT).show()
            }
            .addOnFailureListener { e ->
                Toast.makeText(this, "Error: ${e.message}", Toast.LENGTH_SHORT).show()
            }
        
        // Opción 2: Sobrescribir todo el documento
        /*
        val user = User(
            name = binding.etName.text.toString(),
            email = email,
            age = binding.etAge.text.toString().toIntOrNull() ?: 0,
            phone = binding.etPhone.text.toString()
        )
        usersCollection.document(email).set(user)
        */
    }
    
    // DELETE - Eliminar documento
    private fun deleteUser() {
        val email = binding.etEmail.text.toString()
        
        if (email.isEmpty()) {
            Toast.makeText(this, "Ingresa un email", Toast.LENGTH_SHORT).show()
            return
        }
        
        usersCollection.document(email).delete()
            .addOnSuccessListener {
                Toast.makeText(this, "Usuario eliminado", Toast.LENGTH_SHORT).show()
                clearFields()
            }
            .addOnFailureListener { e ->
                Toast.makeText(this, "Error: ${e.message}", Toast.LENGTH_SHORT).show()
            }
    }
    
    private fun clearFields() {
        binding.etEmail.text.clear()
        binding.etName.text.clear()
        binding.etAge.text.clear()
        binding.etPhone.text.clear()
    }
}
```

### Consultas avanzadas

```kotlin
// Consulta con filtros
usersCollection
    .whereGreaterThan("age", 18)
    .whereLessThan("age", 65)
    .orderBy("age")
    .limit(10)
    .get()
    .addOnSuccessListener { documents ->
        for (document in documents) {
            val user = document.toObject<User>()
            Log.d("Firestore", "Usuario: ${user.name}, Edad: ${user.age}")
        }
    }

// Escuchar cambios en tiempo real
usersCollection.addSnapshotListener { snapshot, error ->
    if (error != null) {
        Log.e("Firestore", "Error al escuchar cambios", error)
        return@addSnapshotListener
    }
    
    snapshot?.let {
        for (doc in it.documentChanges) {
            when (doc.type) {
                DocumentChange.Type.ADDED -> {
                    Log.d("Firestore", "Usuario agregado: ${doc.document.data}")
                }
                DocumentChange.Type.MODIFIED -> {
                    Log.d("Firestore", "Usuario modificado: ${doc.document.data}")
                }
                DocumentChange.Type.REMOVED -> {
                    Log.d("Firestore", "Usuario eliminado: ${doc.document.data}")
                }
            }
        }
    }
}
```

### Reglas de seguridad

En Firebase Console → Firestore Database → Rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Permitir lectura y escritura solo a usuarios autenticados
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Colección pública (solo lectura)
    match /products/{productId} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

---

## Mejores prácticas

1. **Seguridad**: Siempre configura reglas de seguridad en Firestore y Storage
2. **Offline**: Habilita persistencia offline para Firestore
3. **Analytics**: Registra eventos personalizados para entender el comportamiento del usuario
4. **Crashlytics**: Registra información contextual antes de crashes
5. **Remote Config**: Usa valores por defecto siempre en la app
6. **Autenticación**: Valida el email antes de permitir acceso completo
7. **Notificaciones**: No abuses de las notificaciones push
8. **Firestore**: Diseña la estructura de datos pensando en las consultas que harás
9. **Testing**: Prueba con el emulador local antes de usar servicios en producción
10. **Costos**: Monitorea el uso para evitar sorpresas en la facturación

---

## Conclusión

Firebase es una plataforma integral que permite a los desarrolladores de Android centrarse en la experiencia de usuario y la lógica de la aplicación, delegando la complejidad de la infraestructura del servidor a Google. Con servicios como Authentication, Firestore, Cloud Messaging, Crashlytics y Remote Config, puedes construir aplicaciones robustas, escalables y con funcionalidades avanzadas sin necesidad de gestionar servidores propios.

---

**Fecha:** 05-2023
**Referencia:** [Integración completa de Firebase en aplicaciones Android](https://www.youtube.com/watch?v=KYPc7CAYJOw)