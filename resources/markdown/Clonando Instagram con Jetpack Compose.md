# Clonar interfaz de Instagram con Jetpack Compose

Tutorial completo para replicar la interfaz del perfil de Instagram utilizando Jetpack Compose en Android, cubriendo componentes, imágenes remotas, listas complejas y patrones de diseño modernos.

## Sobre el proyecto

Este tutorial enseña a construir una réplica funcional de la pantalla de perfil de Instagram usando **Jetpack Compose**, el toolkit moderno de Android para construir interfaces nativas de forma declarativa.

**Conceptos que aprenderás:**

- ✅ Arquitectura de componentes reutilizables
- ✅ Carga de imágenes remotas con Coil
- ✅ Listas horizontales y verticales eficientes (LazyRow, LazyVerticalGrid)
- ✅ Manejo de scroll anidado (nested scroll)
- ✅ Distribución proporcional con weight
- ✅ Interactividad con lambdas y callbacks
- ✅ Material Design con Compose

## ¿Qué es Jetpack Compose?

**Jetpack Compose** es el toolkit moderno de Android para construir UI nativas de forma declarativa.

**Ventajas sobre XML tradicional:**

```
✅ Menos código boilerplate
✅ UI declarativa (describes QUÉ quieres, no CÓMO)
✅ Recomposición inteligente (solo actualiza lo necesario)
✅ Preview en tiempo real
✅ Kotlin nativo (type-safe, null-safe)
✅ Componentes reutilizables fácilmente
✅ Animaciones simples
```

**Ejemplo comparativo:**

```xml
<!-- XML Tradicional -->
<LinearLayout
    android:layout_width="match_parent"
    android:layout_height="wrap_content"
    android:orientation="vertical">
    
    <TextView
        android:id="@+id/textView"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:text="Hello World" />
</LinearLayout>
```

```kotlin
// Jetpack Compose
@Composable
fun Greeting() {
    Column {
        Text("Hello World")
    }
}
```

## Configuración inicial del proyecto

### 1. Crear proyecto con Compose

**En Android Studio:**

```
1. File > New > New Project
2. Selecciona "Empty Compose Activity"
3. Nombre: InstagramClone
4. Package: com.example.instagramclone
5. Language: Kotlin
6. Minimum SDK: API 21 (Android 5.0)
7. Finish
```

### 2. Dependencias necesarias

**build.gradle (Module: app):**

```kotlin
dependencies {
    // Compose BOM (Bill of Materials)
    implementation platform('androidx.compose:compose-bom:2024.01.00')
    
    // Compose UI
    implementation 'androidx.compose.ui:ui'
    implementation 'androidx.compose.ui:ui-graphics'
    implementation 'androidx.compose.ui:ui-tooling-preview'
    implementation 'androidx.compose.material3:material3'
    
    // Compose Activity
    implementation 'androidx.activity:activity-compose:1.8.2'
    
    // Coil para carga de imágenes
    implementation 'io.coil-kt:coil-compose:2.5.0'
    
    // Icons Extended (para más íconos)
    implementation 'androidx.compose.material:material-icons-extended'
    
    // Lifecycle
    implementation 'androidx.lifecycle:lifecycle-runtime-ktx:2.7.0'
    
    // Debug
    debugImplementation 'androidx.compose.ui:ui-tooling'
    debugImplementation 'androidx.compose.ui:ui-test-manifest'
}
```

### 3. Permiso de internet

**AndroidManifest.xml:**

```xml
<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="http://schemas.android.com/apk/res/android">
    
    <!-- Permiso para cargar imágenes de internet -->
    <uses-permission android:name="android.permission.INTERNET" />
    
    <application
        android:allowBackup="true"
        android:icon="@mipmap/ic_launcher"
        android:label="@string/app_name"
        android:theme="@style/Theme.InstagramClone">
        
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

## Arquitectura de componentes

### Estructura general

La pantalla de perfil se divide en componentes reutilizables:

```
ProfileScreen
├── ProfileHeader          (Top bar con back, username, icons)
├── ProfileInformation     (Avatar, stats, bio)
│   ├── ProfileImage
│   ├── ProfileStats
│   └── ProfileDescription
├── ProfileButtons         (Seguir, Mensaje, Email)
├── ProfileTabs            (Posts, Reels, Tagged)
├── HighlightStories       (Círculos de historias destacadas)
└── PostGrid              (Grilla de fotos 3 columnas)
```

### Modelo de datos

```kotlin
// User.kt
data class User(
    val username: String,
    val displayName: String,
    val profileImageUrl: String,
    val bio: String,
    val postsCount: Int,
    val followersCount: Int,
    val followingCount: Int,
    val isVerified: Boolean = false
)

// Post.kt
data class Post(
    val id: String,
    val imageUrl: String,
    val likesCount: Int,
    val commentsCount: Int
)

// Highlight.kt
data class Highlight(
    val id: String,
    val title: String,
    val thumbnailUrl: String
)
```

## Componente 1: Profile header

### Diseño

Top bar con botón de retroceso, nombre de usuario, y iconos de notificaciones.

```kotlin
@Composable
fun ProfileHeader(
    username: String,
    isVerified: Boolean,
    onBackClick: () -> Unit,
    onNotificationClick: () -> Unit,
    onMenuClick: () -> Unit
) {
    Row(
        modifier = Modifier
            .fillMaxWidth()
            .padding(horizontal = 16.dp, vertical = 8.dp),
        horizontalArrangement = Arrangement.SpaceBetween,
        verticalAlignment = Alignment.CenterVertically
    ) {
        // Botón de retroceso
        IconButton(onClick = onBackClick) {
            Icon(
                imageVector = Icons.Default.ArrowBack,
                contentDescription = "Regresar"
            )
        }
        
        // Username con verificación
        Row(
            verticalAlignment = Alignment.CenterVertically,
            modifier = Modifier.weight(1f),
            horizontalArrangement = Arrangement.Center
        ) {
            Text(
                text = username,
                style = MaterialTheme.typography.titleMedium,
                fontWeight = FontWeight.Bold
            )
            
            if (isVerified) {
                Spacer(modifier = Modifier.width(4.dp))
                Icon(
                    imageVector = Icons.Default.Verified,
                    contentDescription = "Verificado",
                    tint = Color(0xFF3897F0),
                    modifier = Modifier.size(16.dp)
                )
            }
        }
        
        // Iconos de acciones
        Row {
            IconButton(onClick = onNotificationClick) {
                Icon(
                    imageVector = Icons.Default.Notifications,
                    contentDescription = "Notificaciones"
                )
            }
            
            IconButton(onClick = onMenuClick) {
                Icon(
                    imageVector = Icons.Default.MoreVert,
                    contentDescription = "Más opciones"
                )
            }
        }
    }
}
```

### Preview

```kotlin
@Preview(showBackground = true)
@Composable
fun ProfileHeaderPreview() {
    InstagramCloneTheme {
        ProfileHeader(
            username = "aristidevs",
            isVerified = true,
            onBackClick = {},
            onNotificationClick = {},
            onMenuClick = {}
        )
    }
}
```

## Componente 2: Profile information

### Imagen de perfil circular con Coil

**Coil** es la biblioteca recomendada para cargar imágenes en Compose.

```kotlin
@Composable
fun ProfileImage(
    imageUrl: String,
    modifier: Modifier = Modifier,
    onClick: () -> Unit = {}
) {
    Box(
        modifier = modifier
            .size(88.dp)
            .clickable { onClick() }
    ) {
        // Imagen con Coil
        AsyncImage(
            model = ImageRequest.Builder(LocalContext.current)
                .data(imageUrl)
                .crossfade(true)
                .placeholder(R.drawable.ic_placeholder)  // Placeholder mientras carga
                .error(R.drawable.ic_error)              // Imagen si falla
                .build(),
            contentDescription = "Foto de perfil",
            contentScale = ContentScale.Crop,
            modifier = Modifier
                .fillMaxSize()
                .clip(CircleShape)                        // Forma circular
                .border(2.dp, Color.LightGray, CircleShape)
        )
        
        // Badge de "Agregar historia" (opcional)
        Icon(
            imageVector = Icons.Default.AddCircle,
            contentDescription = "Agregar historia",
            tint = Color(0xFF3897F0),
            modifier = Modifier
                .size(24.dp)
                .align(Alignment.BottomEnd)
                .background(Color.White, CircleShape)
        )
    }
}
```

### Estadísticas (posts, seguidores, seguidos)

```kotlin
@Composable
fun ProfileStats(
    postsCount: Int,
    followersCount: Int,
    followingCount: Int,
    modifier: Modifier = Modifier,
    onPostsClick: () -> Unit = {},
    onFollowersClick: () -> Unit = {},
    onFollowingClick: () -> Unit = {}
) {
    Row(
        modifier = modifier.fillMaxWidth(),
        horizontalArrangement = Arrangement.SpaceEvenly
    ) {
        StatItem(
            count = postsCount,
            label = "Publicaciones",
            onClick = onPostsClick
        )
        
        StatItem(
            count = followersCount,
            label = "Seguidores",
            onClick = onFollowersClick
        )
        
        StatItem(
            count = followingCount,
            label = "Seguidos",
            onClick = onFollowingClick
        )
    }
}

@Composable
fun StatItem(
    count: Int,
    label: String,
    onClick: () -> Unit
) {
    Column(
        horizontalAlignment = Alignment.CenterHorizontally,
        modifier = Modifier.clickable { onClick() }
    ) {
        Text(
            text = formatNumber(count),
            style = MaterialTheme.typography.titleMedium,
            fontWeight = FontWeight.Bold
        )
        Text(
            text = label,
            style = MaterialTheme.typography.bodyMedium,
            color = Color.Gray
        )
    }
}

// Formatear números grandes (1.5M, 10.2K, etc.)
fun formatNumber(number: Int): String {
    return when {
        number >= 1_000_000 -> String.format("%.1fM", number / 1_000_000.0)
        number >= 1_000 -> String.format("%.1fK", number / 1_000.0)
        else -> number.toString()
    }
}
```

### Biografía y descripción

```kotlin
@Composable
fun ProfileDescription(
    displayName: String,
    bio: String,
    link: String? = null,
    modifier: Modifier = Modifier
) {
    Column(
        modifier = modifier
            .fillMaxWidth()
            .padding(horizontal = 16.dp, vertical = 8.dp)
    ) {
        // Nombre real
        Text(
            text = displayName,
            style = MaterialTheme.typography.bodyMedium,
            fontWeight = FontWeight.Bold
        )
        
        // Biografía
        Text(
            text = bio,
            style = MaterialTheme.typography.bodyMedium,
            modifier = Modifier.padding(top = 4.dp)
        )
        
        // Link (si existe)
        link?.let {
            Text(
                text = it,
                style = MaterialTheme.typography.bodyMedium,
                color = Color(0xFF3897F0),
                modifier = Modifier
                    .padding(top = 4.dp)
                    .clickable { /* Abrir link */ }
            )
        }
    }
}
```

### Componente completo de información

```kotlin
@Composable
fun ProfileInformation(
    user: User,
    onProfileImageClick: () -> Unit,
    onPostsClick: () -> Unit,
    onFollowersClick: () -> Unit,
    onFollowingClick: () -> Unit
) {
    Column(
        modifier = Modifier
            .fillMaxWidth()
            .padding(16.dp)
    ) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            verticalAlignment = Alignment.CenterVertically
        ) {
            // Imagen de perfil
            ProfileImage(
                imageUrl = user.profileImageUrl,
                onClick = onProfileImageClick
            )
            
            Spacer(modifier = Modifier.width(16.dp))
            
            // Estadísticas
            ProfileStats(
                postsCount = user.postsCount,
                followersCount = user.followersCount,
                followingCount = user.followingCount,
                modifier = Modifier.weight(1f),
                onPostsClick = onPostsClick,
                onFollowersClick = onFollowersClick,
                onFollowingClick = onFollowingClick
            )
        }
        
        Spacer(modifier = Modifier.height(12.dp))
        
        // Descripción
        ProfileDescription(
            displayName = user.displayName,
            bio = user.bio
        )
    }
}
```

## Componente 3: Botones de acción

### Distribución proporcional con weight

**Problema:** Queremos que los botones "Seguir" y "Mensaje" ocupen exactamente la mitad del ancho disponible.

**Solución:** Usar `weight(1f)` en ambos botones dentro de un `Row`.

```kotlin
@Composable
fun ProfileButtons(
    isFollowing: Boolean,
    onFollowClick: () -> Unit,
    onMessageClick: () -> Unit,
    onEmailClick: () -> Unit,
    modifier: Modifier = Modifier
) {
    Row(
        modifier = modifier
            .fillMaxWidth()
            .padding(horizontal = 16.dp),
        horizontalArrangement = Arrangement.spacedBy(8.dp)
    ) {
        // Botón Seguir/Siguiendo
        Button(
            onClick = onFollowClick,
            modifier = Modifier.weight(1f),  // Ocupa 50% del espacio
            colors = ButtonDefaults.buttonColors(
                containerColor = if (isFollowing) Color.LightGray else Color(0xFF3897F0)
            ),
            shape = RoundedCornerShape(8.dp)
        ) {
            Text(
                text = if (isFollowing) "Siguiendo" else "Seguir",
                color = if (isFollowing) Color.Black else Color.White
            )
        }
        
        // Botón Mensaje
        OutlinedButton(
            onClick = onMessageClick,
            modifier = Modifier.weight(1f),  // Ocupa 50% del espacio
            shape = RoundedCornerShape(8.dp)
        ) {
            Text("Mensaje")
        }
        
        // Botón Email (más pequeño)
        OutlinedButton(
            onClick = onEmailClick,
            modifier = Modifier.width(48.dp),
            shape = RoundedCornerShape(8.dp),
            contentPadding = PaddingValues(0.dp)
        ) {
            Icon(
                imageVector = Icons.Default.Email,
                contentDescription = "Email",
                modifier = Modifier.size(20.dp)
            )
        }
    }
}
```

**Explicación de `weight()`:**

```kotlin
Row {
    Box(modifier = Modifier.weight(1f)) { /* 50% */ }
    Box(modifier = Modifier.weight(1f)) { /* 50% */ }
}

Row {
    Box(modifier = Modifier.weight(2f)) { /* 66.6% */ }
    Box(modifier = Modifier.weight(1f)) { /* 33.3% */ }
}

Row {
    Box(modifier = Modifier.width(100.dp)) { /* 100dp fijo */ }
    Box(modifier = Modifier.weight(1f))    { /* El resto del espacio */ }
}
```

## Componente 4: Historias destacadas

### LazyRow para scroll horizontal

**LazyRow** es el equivalente de RecyclerView horizontal en Compose, pero más eficiente.

```kotlin
@Composable
fun HighlightStories(
    highlights: List<Highlight>,
    onHighlightClick: (Highlight) -> Unit,
    modifier: Modifier = Modifier
) {
    LazyRow(
        modifier = modifier.fillMaxWidth(),
        contentPadding = PaddingValues(horizontal = 16.dp),
        horizontalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        items(highlights) { highlight ->
            HighlightItem(
                highlight = highlight,
                onClick = { onHighlightClick(highlight) }
            )
        }
    }
}

@Composable
fun HighlightItem(
    highlight: Highlight,
    onClick: () -> Unit
) {
    Column(
        horizontalAlignment = Alignment.CenterHorizontally,
        modifier = Modifier
            .width(72.dp)
            .clickable { onClick() }
    ) {
        // Círculo de la historia
        Box(
            modifier = Modifier
                .size(64.dp)
                .border(1.dp, Color.LightGray, CircleShape)
                .padding(2.dp)
        ) {
            AsyncImage(
                model = highlight.thumbnailUrl,
                contentDescription = highlight.title,
                contentScale = ContentScale.Crop,
                modifier = Modifier
                    .fillMaxSize()
                    .clip(CircleShape)
            )
        }
        
        Spacer(modifier = Modifier.height(4.dp))
        
        // Título de la historia
        Text(
            text = highlight.title,
            style = MaterialTheme.typography.bodySmall,
            maxLines = 1,
            overflow = TextOverflow.Ellipsis,
            textAlign = TextAlign.Center,
            modifier = Modifier.fillMaxWidth()
        )
    }
}
```

## Componente 5: Grilla de publicaciones

### LazyVerticalGrid con 3 columnas

```kotlin
@Composable
fun PostGrid(
    posts: List<Post>,
    onPostClick: (Post) -> Unit,
    modifier: Modifier = Modifier
) {
    LazyVerticalGrid(
        columns = GridCells.Fixed(3),  // 3 columnas fijas
        modifier = modifier.fillMaxSize(),
        contentPadding = PaddingValues(1.dp),
        horizontalArrangement = Arrangement.spacedBy(1.dp),
        verticalArrangement = Arrangement.spacedBy(1.dp)
    ) {
        items(posts) { post ->
            PostGridItem(
                post = post,
                onClick = { onPostClick(post) }
            )
        }
    }
}

@Composable
fun PostGridItem(
    post: Post,
    onClick: () -> Unit
) {
    Box(
        modifier = Modifier
            .aspectRatio(1f)  // Cuadrado perfecto (1:1)
            .clickable { onClick() }
    ) {
        AsyncImage(
            model = post.imageUrl,
            contentDescription = "Publicación",
            contentScale = ContentScale.Crop,
            modifier = Modifier.fillMaxSize()
        )
        
        // Overlay con stats (opcional)
        if (post.likesCount > 0 || post.commentsCount > 0) {
            Box(
                modifier = Modifier
                    .fillMaxSize()
                    .background(Color.Black.copy(alpha = 0.3f))
                    .padding(8.dp)
            ) {
                Row(
                    modifier = Modifier.align(Alignment.BottomStart),
                    horizontalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        Icon(
                            imageVector = Icons.Default.Favorite,
                            contentDescription = null,
                            tint = Color.White,
                            modifier = Modifier.size(16.dp)
                        )
                        Spacer(modifier = Modifier.width(4.dp))
                        Text(
                            text = formatNumber(post.likesCount),
                            color = Color.White,
                            style = MaterialTheme.typography.bodySmall
                        )
                    }
                    
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        Icon(
                            imageVector = Icons.Default.Chat,
                            contentDescription = null,
                            tint = Color.White,
                            modifier = Modifier.size(16.dp)
                        )
                        Spacer(modifier = Modifier.width(4.dp))
                        Text(
                            text = formatNumber(post.commentsCount),
                            color = Color.White,
                            style = MaterialTheme.typography.bodySmall
                        )
                    }
                }
            }
        }
    }
}
```

## Problema: Scroll anidado (nested scroll)

### El desafío técnico

**Problema:** Jetpack Compose NO permite anidar componentes con scroll vertical dentro de otros con scroll.

```kotlin
// ❌ Esto NO funciona
Column(
    modifier = Modifier.verticalScroll(rememberScrollState())
) {
    ProfileHeader()
    ProfileInformation()
    // ...
    
    LazyVerticalGrid(...) {  // ❌ Error: nested scroll
        // Grid de fotos
    }
}
```

**Error:**

```
Nesting scrollable in the same direction layouts like LazyColumn 
and Column(Modifier.verticalScroll()) is not allowed
```

### Solución profesional: Grid único con span

**Idea:** Convertir TODA la pantalla en un único `LazyVerticalGrid` y hacer que los componentes que deben ocupar el ancho completo usen `span`.

```kotlin
@Composable
fun ProfileScreen(
    user: User,
    highlights: List<Highlight>,
    posts: List<Post>,
    onBackClick: () -> Unit,
    onPostClick: (Post) -> Unit
) {
    val context = LocalContext.current
    
    LazyVerticalGrid(
        columns = GridCells.Fixed(3),  // 3 columnas para las fotos
        modifier = Modifier.fillMaxSize(),
        contentPadding = PaddingValues(bottom = 16.dp)
    ) {
        // Header - Ocupa las 3 columnas
        item(span = { GridItemSpan(3) }) {
            ProfileHeader(
                username = user.username,
                isVerified = user.isVerified,
                onBackClick = onBackClick,
                onNotificationClick = {
                    Toast.makeText(context, "Notificaciones", Toast.LENGTH_SHORT).show()
                },
                onMenuClick = {
                    Toast.makeText(context, "Menú", Toast.LENGTH_SHORT).show()
                }
            )
        }
        
        // Información del perfil - Ocupa las 3 columnas
        item(span = { GridItemSpan(3) }) {
            ProfileInformation(
                user = user,
                onProfileImageClick = {
                    Toast.makeText(context, "Ver perfil", Toast.LENGTH_SHORT).show()
                },
                onPostsClick = {
                    Toast.makeText(context, "${user.postsCount} publicaciones", Toast.LENGTH_SHORT).show()
                },
                onFollowersClick = {
                    Toast.makeText(context, "${user.followersCount} seguidores", Toast.LENGTH_SHORT).show()
                },
                onFollowingClick = {
                    Toast.makeText(context, "${user.followingCount} seguidos", Toast.LENGTH_SHORT).show()
                }
            )
        }
        
        // Botones - Ocupa las 3 columnas
        item(span = { GridItemSpan(3) }) {
            var isFollowing by remember { mutableStateOf(false) }
            
            ProfileButtons(
                isFollowing = isFollowing,
                onFollowClick = {
                    isFollowing = !isFollowing
                    val message = if (isFollowing) "Siguiendo" else "Dejaste de seguir"
                    Toast.makeText(context, message, Toast.LENGTH_SHORT).show()
                },
                onMessageClick = {
                    Toast.makeText(context, "Enviar mensaje", Toast.LENGTH_SHORT).show()
                },
                onEmailClick = {
                    Toast.makeText(context, "Enviar email", Toast.LENGTH_SHORT).show()
                }
            )
        }
        
        // Historias destacadas - Ocupa las 3 columnas
        item(span = { GridItemSpan(3) }) {
            HighlightStories(
                highlights = highlights,
                onHighlightClick = { highlight ->
                    Toast.makeText(context, "Historia: ${highlight.title}", Toast.LENGTH_SHORT).show()
                },
                modifier = Modifier.padding(vertical = 12.dp)
            )
        }
        
        // Tabs - Ocupa las 3 columnas
        item(span = { GridItemSpan(3) }) {
            ProfileTabs(
                selectedTab = 0,
                onTabSelected = { index ->
                    val tab = when(index) {
                        0 -> "Publicaciones"
                        1 -> "Reels"
                        else -> "Etiquetadas"
                    }
                    Toast.makeText(context, tab, Toast.LENGTH_SHORT).show()
                }
            )
        }
        
        // Grid de fotos - Cada foto ocupa 1 columna (comportamiento default)
        items(posts) { post ->
            PostGridItem(
                post = post,
                onClick = { onPostClick(post) }
            )
        }
    }
}
```

**Explicación de `span`:**

```kotlin
item(span = { GridItemSpan(3) }) {
    // Este item ocupa 3 columnas (todo el ancho)
}

item(span = { GridItemSpan(2) }) {
    // Este item ocupa 2 columnas (2/3 del ancho)
}

item {
    // Sin span, ocupa 1 columna por default
}
```

## Tabs de navegación

```kotlin
@Composable
fun ProfileTabs(
    selectedTab: Int,
    onTabSelected: (Int) -> Unit,
    modifier: Modifier = Modifier
) {
    TabRow(
        selectedTabIndex = selectedTab,
        modifier = modifier.fillMaxWidth(),
        containerColor = Color.Transparent,
        contentColor = Color.Black
    ) {
        Tab(
            selected = selectedTab == 0,
            onClick = { onTabSelected(0) },
            icon = {
                Icon(
                    imageVector = Icons.Default.GridOn,
                    contentDescription = "Publicaciones"
                )
            }
        )
        
        Tab(
            selected = selectedTab == 1,
            onClick = { onTabSelected(1) },
            icon = {
                Icon(
                    imageVector = Icons.Default.PlayCircleOutline,
                    contentDescription = "Reels"
                )
            }
        )
        
        Tab(
            selected = selectedTab == 2,
            onClick = { onTabSelected(2) },
            icon = {
                Icon(
                    imageVector = Icons.Default.PersonPin,
                    contentDescription = "Etiquetadas"
                )
            }
        )
    }
}
```

## Datos de ejemplo

```kotlin
// Data de prueba
object SampleData {
    val user = User(
        username = "aristidevs",
        displayName = "Aristi Devs",
        profileImageUrl = "https://avatars.githubusercontent.com/u/12345678",
        bio = "📱 Android Developer\n" +
              "🎥 Content Creator\n" +
              "🚀 Jetpack Compose Expert",
        postsCount = 324,
        followersCount = 125000,
        followingCount = 456,
        isVerified = true
    )
    
    val highlights = listOf(
        Highlight("1", "Viajes", "https://picsum.photos/200/200?random=1"),
        Highlight("2", "Código", "https://picsum.photos/200/200?random=2"),
        Highlight("3", "Eventos", "https://picsum.photos/200/200?random=3"),
        Highlight("4", "Tips", "https://picsum.photos/200/200?random=4"),
        Highlight("5", "Tutoriales", "https://picsum.photos/200/200?random=5")
    )
    
    val posts = (1..30).map { index ->
        Post(
            id = "$index",
            imageUrl = "https://picsum.photos/400/400?random=$index",
            likesCount = (100..10000).random(),
            commentsCount = (10..500).random()
        )
    }
}
```

## MainActivity

```kotlin
class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            InstagramCloneTheme {
                Surface(
                    modifier = Modifier.fillMaxSize(),
                    color = MaterialTheme.colorScheme.background
                ) {
                    ProfileScreen(
                        user = SampleData.user,
                        highlights = SampleData.highlights,
                        posts = SampleData.posts,
                        onBackClick = { finish() },
                        onPostClick = { post ->
                            Toast.makeText(
                                this,
                                "Post ${post.id}",
                                Toast.LENGTH_SHORT
                            ).show()
                        }
                    )
                }
            }
        }
    }
}
```

## Mejoras adicionales

### 1. State management con ViewModel

```kotlin
class ProfileViewModel : ViewModel() {
    private val _uiState = MutableStateFlow(ProfileUiState())
    val uiState: StateFlow<ProfileUiState> = _uiState.asStateFlow()
    
    fun toggleFollow() {
        _uiState.update { it.copy(isFollowing = !it.isFollowing) }
    }
    
    fun loadPosts() {
        viewModelScope.launch {
            // Cargar posts de API o base de datos
        }
    }
}

data class ProfileUiState(
    val user: User? = null,
    val posts: List<Post> = emptyList(),
    val highlights: List<Highlight> = emptyList(),
    val isFollowing: Boolean = false,
    val isLoading: Boolean = false
)
```

### 2. Pull to refresh

```kotlin
@OptIn(ExperimentalMaterialApi::class)
@Composable
fun ProfileScreenWithRefresh(
    viewModel: ProfileViewModel = viewModel()
) {
    val uiState by viewModel.uiState.collectAsState()
    val pullRefreshState = rememberPullRefreshState(
        refreshing = uiState.isLoading,
        onRefresh = { viewModel.loadPosts() }
    )
    
    Box(Modifier.pullRefresh(pullRefreshState)) {
        ProfileScreen(...)
        
        PullRefreshIndicator(
            refreshing = uiState.isLoading,
            state = pullRefreshState,
            modifier = Modifier.align(Alignment.TopCenter)
        )
    }
}
```

### 3. Animaciones

```kotlin
// Animación de botón seguir
val buttonColor by animateColorAsState(
    targetValue = if (isFollowing) Color.LightGray else Color(0xFF3897F0),
    label = "button color"
)

Button(
    colors = ButtonDefaults.buttonColors(containerColor = buttonColor),
    // ...
)

// Animación de contador
val animatedFollowers by animateIntAsState(
    targetValue = followersCount,
    label = "followers"
)
```

### 4. Navegación entre pantallas

```kotlin
// build.gradle
implementation "androidx.navigation:navigation-compose:2.7.6"

// Navigation setup
@Composable
fun InstagramApp() {
    val navController = rememberNavController()
    
    NavHost(navController = navController, startDestination = "profile") {
        composable("profile") {
            ProfileScreen(
                onPostClick = { post ->
                    navController.navigate("post/${post.id}")
                }
            )
        }
        
        composable("post/{postId}") { backStackEntry ->
            val postId = backStackEntry.arguments?.getString("postId")
            PostDetailScreen(postId = postId)
        }
    }
}
```

## Resultado final

Al completar este tutorial tendrás:

### ✅ Funcionalidades implementadas

```
- Pantalla de perfil completa
- Carga de imágenes remotas con Coil
- Scroll fluido sin conflictos (nested scroll resuelto)
- Grilla de 3 columnas responsive
- Historias destacadas con scroll horizontal
- Botones interactivos con feedback (Toast)
- Estadísticas formateadas correctamente
- Tabs de navegación
- UI fiel a Instagram
```

### 🎨 Conceptos de Compose aprendidos

```
- Composables y recomposición
- Modifiers (size, padding, weight, etc.)
- Layouts (Column, Row, Box)
- LazyRow y LazyVerticalGrid
- AsyncImage con Coil
- State management con remember y mutableStateOf
- Event handling con lambdas
- GridItemSpan para elementos que ocupan múltiples columnas
- Previews para desarrollo rápido
```

### 🚀 Siguientes pasos

```
1. Implementar pantalla de detalle de post
2. Agregar navegación completa
3. Integrar con API real (Firebase, REST API)
4. Añadir autenticación
5. Implementar subida de fotos
6. Agregar stories funcionales
7. Implementar likes y comentarios
8. Añadir notificaciones push
```

## Recursos adicionales

### Documentación oficial

```
Jetpack Compose:
  https://developer.android.com/jetpack/compose

Coil:
  https://coil-kt.github.io/coil/compose/

Material Design 3:
  https://m3.material.io/

Layouts en Compose:
  https://developer.android.com/jetpack/compose/layouts
```

### Tutoriales recomendados

```
Compose Pathway (Google):
  https://developer.android.com/courses/pathways/compose

Compose Samples:
  https://github.com/android/compose-samples

Now in Android app:
  https://github.com/android/nowinandroid
```

### Herramientas

```
Android Studio:
  https://developer.android.com/studio

Compose Preview:
  Ctrl+Shift+P (Windows/Linux)
  Cmd+Shift+P (Mac)

Layout Inspector:
  View > Tool Windows > Layout Inspector
```

## Conclusión

Este proyecto demuestra el poder de Jetpack Compose para crear interfaces complejas con menos código y mejor performance que el sistema tradicional de Views en XML.

**Ventajas clave observadas:**

- ✅ **Menos boilerplate:** No necesitas ViewHolders, Adapters, ni XML
- ✅ **Preview en tiempo real:** Ves cambios inmediatamente
- ✅ **Reutilización:** Componentes fáciles de reutilizar
- ✅ **Type safety:** Kotlin previene errores en compile-time
- ✅ **State management:** Más simple y predecible

**Lecciones aprendidas:**

1. **Divide en componentes:** Mantén composables pequeños y enfocados
2. **Usa LazyLayouts:** Para listas largas, siempre usa LazyColumn/Row/Grid
3. **GridItemSpan es poderoso:** Soluciona el problema de nested scroll elegantemente
4. **Weight para distribución:** Más flexible que porcentajes fijos
5. **Coil simplifica imágenes:** No necesitas Glide ni Picasso

---

**Fecha:** 07-2023  
**Referencia:** [Tutorial completo de Instagram con Jetpack Compose](https://www.youtube.com/watch?v=fDCXCRzDAf0)