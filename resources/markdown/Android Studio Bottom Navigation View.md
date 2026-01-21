# Implementación de Bottom Navigation View en Android Studio

Este documento explica cómo implementar una barra de navegación inferior (BottomNavigationView) en Android Studio para cambiar entre diferentes pantallas (fragmentos) siguiendo los lineamientos de Material Design.

## Requisitos previos

- Android Studio instalado
- Proyecto Android con Gradle configurado
- Conocimiento básico de fragmentos en Android

## 1. Configuración del layout principal

En el archivo `activity_main.xml`, configura el layout base de tu actividad:

```xml
<?xml version="1.0" encoding="utf-8"?>
<RelativeLayout xmlns:android="http://schemas.android.com/apk/res/android"
    xmlns:app="http://schemas.android.com/apk/res-auto"
    android:layout_width="match_parent"
    android:layout_height="match_parent">

    <!-- Contenedor para los fragmentos -->
    <FrameLayout
        android:id="@+id/frame_container"
        android:layout_width="match_parent"
        android:layout_height="match_parent"
        android:layout_above="@id/bottom_navigation" />

    <!-- Barra de navegación inferior -->
    <com.google.android.material.bottomnavigation.BottomNavigationView
        android:id="@+id/bottom_navigation"
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:layout_alignParentBottom="true"
        app:menu="@menu/bottom_navigation" />

</RelativeLayout>
```

**Elementos clave:**
- **FrameLayout:** Contenedor que ocupará toda la pantalla para mostrar los diferentes fragmentos
- **BottomNavigationView:** Componente de la barra inferior que referencia un menú

## 2. Creación del menú de navegación

Crea una carpeta `menu` en `res` y dentro un archivo `bottom_navigation.xml`:

```xml
<?xml version="1.0" encoding="utf-8"?>
<menu xmlns:android="http://schemas.android.com/apk/res/android">
    <item
        android:id="@+id/nav_first"
        android:icon="@drawable/ic_first"
        android:title="Inicio" />
    
    <item
        android:id="@+id/nav_second"
        android:icon="@drawable/ic_second"
        android:title="Explorar" />
    
    <item
        android:id="@+id/nav_third"
        android:icon="@drawable/ic_third"
        android:title="Perfil" />
</menu>
```

Cada `item` debe tener un ID único, un título descriptivo y un icono.

## 3. Estilos y colores (opcional)

Personaliza los colores en `res/values/colors.xml`:

```xml
<resources>
    <color name="colorPrimary">#4CAF50</color>
    <color name="colorPrimaryDark">#388E3C</color>
    <color name="colorAccent">#8BC34A</color>
</resources>
```

En `res/values/themes.xml`, configura el tema sin ActionBar:

```xml
<style name="AppTheme" parent="Theme.MaterialComponents.Light.NoActionBar">
    <item name="colorPrimary">@color/colorPrimary</item>
    <item name="colorPrimaryDark">@color/colorPrimaryDark</item>
    <item name="colorAccent">@color/colorAccent</item>
</style>
```

## 4. Lógica en MainActivity

Implementa el listener de navegación en `MainActivity.java`:

```java
public class MainActivity extends AppCompatActivity {
    
    private BottomNavigationView bottomNavigationView;
    private FrameLayout frameContainer;
    
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_main);
        
        bottomNavigationView = findViewById(R.id.bottom_navigation);
        frameContainer = findViewById(R.id.frame_container);
        
        // Cargar fragmento inicial
        loadFragment(new FirstFragment());
        
        // Configurar listener de navegación
        bottomNavigationView.setOnNavigationItemSelectedListener(
            new BottomNavigationView.OnNavigationItemSelectedListener() {
                @Override
                public boolean onNavigationItemSelected(@NonNull MenuItem item) {
                    Fragment selectedFragment = null;
                    
                    switch (item.getItemId()) {
                        case R.id.nav_first:
                            selectedFragment = new FirstFragment();
                            break;
                        case R.id.nav_second:
                            selectedFragment = new SecondFragment();
                            break;
                        case R.id.nav_third:
                            selectedFragment = new ThirdFragment();
                            break;
                    }
                    
                    return loadFragment(selectedFragment);
                }
            }
        );
    }
    
    // Método para cargar fragmentos
    private boolean loadFragment(Fragment fragment) {
        if (fragment != null) {
            getSupportFragmentManager()
                .beginTransaction()
                .replace(R.id.frame_container, fragment)
                .commit();
            return true;
        }
        return false;
    }
}
```

**Componentes principales:**
- **setOnNavigationItemSelectedListener:** Detecta qué ítem fue seleccionado en la barra
- **loadFragment:** Realiza la transacción para reemplazar el fragmento actual

## 5. Creación de fragmentos

Crea tres fragmentos básicos. Ejemplo con `FirstFragment.java`:

```java
public class FirstFragment extends Fragment {
    
    @Nullable
    @Override
    public View onCreateView(@NonNull LayoutInflater inflater, 
                             @Nullable ViewGroup container, 
                             @Nullable Bundle savedInstanceState) {
        return inflater.inflate(R.layout.fragment_first, container, false);
    }
}
```

Y su layout `fragment_first.xml`:

```xml
<?xml version="1.0" encoding="utf-8"?>
<LinearLayout xmlns:android="http://schemas.android.com/apk/res/android"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    android:gravity="center"
    android:orientation="vertical">

    <TextView
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:text="Primer Fragmento"
        android:textSize="24sp" />

</LinearLayout>
```

Repite el proceso para `SecondFragment` y `ThirdFragment` con textos diferentes.

## Resultado esperado

Al ejecutar la aplicación:
- Se carga por defecto el primer fragmento
- Al pulsar los iconos de la barra inferior, el contenido cambia dinámicamente
- No se recarga toda la actividad, solo se reemplaza el fragmento visible
- La transición entre pantallas es fluida y eficiente

## Dependencias necesarias

Asegúrate de tener en tu `build.gradle (Module)`:

```gradle
dependencies {
    implementation 'com.google.android.material:material:1.9.0'
}
```

---

**Fecha:** 06-2023  
**Referencia:** [Tutorial en YouTube](http://www.youtube.com/watch?v=rm9NGA9UBXs)