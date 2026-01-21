# Crear menú de botones flotantes en Android con FloatingActionButton

Guía completa para implementar un menú de botones flotantes (Floating Action Menu) en Android, mostrando múltiples opciones desplegables usando Material Design Components y librerías especializadas.

## Introducción

Un **Floating Action Menu (FAM)** o menú de botones flotantes es un patrón de UI que permite desplegar múltiples acciones secundarias desde un botón flotante principal (FAB).

**Casos de uso:**

```
✅ Acciones rápidas relacionadas (Crear, Editar, Eliminar)
✅ Opciones contextuales
✅ Menús de acceso rápido
✅ Gestión de recursos (CRUD)
✅ Acciones secundarias sin saturar la UI
```

**Ejemplo visual:**

```
┌─────────────────────┐
│                     │
│    Contenido        │
│                     │
│              [❌]   │  ← Botón Eliminar
│              [🔄]   │  ← Botón Actualizar
│              [✓]    │  ← Botón Confirmar
│              [+]    │  ← FAB Principal
└─────────────────────┘
```

## Opción 1: FloatingActionButton Library (clásica)

Esta librería externa ofrece más opciones que el FAB nativo de Material Design.

### 1. Agregar dependencia

```gradle
// build.gradle (Module: app)
dependencies {
    implementation 'com.getbase:floatingactionbutton:1.10.1'
    
    // Otras dependencias
    implementation 'androidx.appcompat:appcompat:1.6.1'
}
```

**Nota:** Esta librería es antigua (última actualización 2016). Para proyectos nuevos, considera las alternativas modernas de la Opción 2.

### 2. Layout XML completo

```xml
<?xml version="1.0" encoding="utf-8"?>
<RelativeLayout xmlns:android="http://schemas.android.com/apk/res/android"
    xmlns:app="http://schemas.android.com/apk/res-auto"
    xmlns:fab="http://schemas.android.com/apk/res-auto"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    android:padding="16dp">

    <!-- Contenido principal de tu fragment/activity -->
    <TextView
        android:id="@+id/tvContent"
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:text="Gestión de Jugadores"
        android:textSize="20sp"
        android:textStyle="bold" />

    <!-- Menú de Botones Flotantes -->
    <com.getbase.floatingactionbutton.FloatingActionsMenu
        android:id="@+id/fabMenu"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:layout_alignParentBottom="true"
        android:layout_alignParentEnd="true"
        android:layout_margin="16dp"
        fab:fab_addButtonColorNormal="#FF4081"
        fab:fab_addButtonColorPressed="#E91E63"
        fab:fab_addButtonPlusIconColor="#FFFFFF"
        fab:fab_labelStyle="@style/MenuLabelsStyle">

        <!-- Botón 1: Confirmar -->
        <com.getbase.floatingactionbutton.FloatingActionButton
            android:id="@+id/fabConfirmar"
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            fab:fab_colorNormal="#4CAF50"
            fab:fab_colorPressed="#388E3C"
            fab:fab_size="mini"
            fab:fab_title="Confirmar"
            app:srcCompat="@drawable/ic_check" />

        <!-- Botón 2: Actualizar -->
        <com.getbase.floatingactionbutton.FloatingActionButton
            android:id="@+id/fabActualizar"
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            fab:fab_colorNormal="#2196F3"
            fab:fab_colorPressed="#1976D2"
            fab:fab_size="mini"
            fab:fab_title="Actualizar"
            app:srcCompat="@drawable/ic_refresh" />

        <!-- Botón 3: Eliminar -->
        <com.getbase.floatingactionbutton.FloatingActionButton
            android:id="@+id/fabEliminar"
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            fab:fab_colorNormal="#F44336"
            fab:fab_colorPressed="#D32F2F"
            fab:fab_size="mini"
            fab:fab_title="Eliminar"
            app:srcCompat="@drawable/ic_delete" />

    </com.getbase.floatingactionbutton.FloatingActionsMenu>

</RelativeLayout>
```

### 3. Estilo para labels

```xml
<!-- res/values/styles.xml -->
<style name="MenuLabelsStyle">
    <item name="android:background">@drawable/fab_label_background</item>
    <item name="android:textColor">#FFFFFF</item>
    <item name="android:textSize">14sp</item>
    <item name="android:padding">8dp</item>
    <item name="android:layout_marginEnd">8dp</item>
</style>
```

```xml
<!-- res/drawable/fab_label_background.xml -->
<?xml version="1.0" encoding="utf-8"?>
<shape xmlns:android="http://schemas.android.com/apk/res/android">
    <solid android:color="#AA000000" />
    <corners android:radius="4dp" />
    <padding
        android:left="16dp"
        android:top="8dp"
        android:right="16dp"
        android:bottom="8dp" />
</shape>
```

### 4. Implementación en Java

```java
package com.example.troopers;

import android.os.Bundle;
import android.view.LayoutInflater;
import android.view.View;
import android.view.ViewGroup;
import android.widget.Toast;
import androidx.annotation.NonNull;
import androidx.annotation.Nullable;
import androidx.fragment.app.Fragment;

import com.getbase.floatingactionbutton.FloatingActionButton;
import com.getbase.floatingactionbutton.FloatingActionsMenu;

public class JugadorFragment extends Fragment {

    private FloatingActionsMenu fabMenu;
    private FloatingActionButton fabConfirmar;
    private FloatingActionButton fabActualizar;
    private FloatingActionButton fabEliminar;

    @Nullable
    @Override
    public View onCreateView(@NonNull LayoutInflater inflater, 
                             @Nullable ViewGroup container,
                             @Nullable Bundle savedInstanceState) {
        View view = inflater.inflate(R.layout.fragment_jugador, container, false);
        
        initViews(view);
        setupListeners();
        
        return view;
    }

    /**
     * Inicializar referencias a las vistas
     */
    private void initViews(View view) {
        fabMenu = view.findViewById(R.id.fabMenu);
        fabConfirmar = view.findViewById(R.id.fabConfirmar);
        fabActualizar = view.findViewById(R.id.fabActualizar);
        fabEliminar = view.findViewById(R.id.fabEliminar);
    }

    /**
     * Configurar listeners de clicks
     */
    private void setupListeners() {
        // Botón Confirmar
        fabConfirmar.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                confirmarAccion();
                fabMenu.collapse(); // Cerrar menú después de la acción
            }
        });

        // Botón Actualizar
        fabActualizar.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                actualizarJugador();
                fabMenu.collapse(); // Cerrar menú
            }
        });

        // Botón Eliminar
        fabEliminar.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                eliminarJugador();
                fabMenu.collapse(); // Cerrar menú
            }
        });

        // Listener del menú principal (opcional)
        fabMenu.setOnFloatingActionsMenuUpdateListener(
            new FloatingActionsMenu.OnFloatingActionsMenuUpdateListener() {
                @Override
                public void onMenuExpanded() {
                    // El menú se expandió
                    // Opcional: oscurecer el fondo
                }

                @Override
                public void onMenuCollapsed() {
                    // El menú se colapsó
                }
            }
        );
    }

    /**
     * Lógica de confirmación
     */
    private void confirmarAccion() {
        Toast.makeText(getContext(), "Acción confirmada", Toast.LENGTH_SHORT).show();
        // Aquí va tu lógica de negocio
    }

    /**
     * Lógica de actualización
     */
    private void actualizarJugador() {
        Toast.makeText(getContext(), "Jugador actualizado", Toast.LENGTH_SHORT).show();
        // Aquí va tu lógica de actualización
    }

    /**
     * Lógica de eliminación
     */
    private void eliminarJugador() {
        Toast.makeText(getContext(), "Jugador eliminado", Toast.LENGTH_SHORT).show();
        // Aquí va tu lógica de eliminación
    }

    /**
     * Expandir menú programáticamente (opcional)
     */
    public void expandMenu() {
        if (fabMenu != null) {
            fabMenu.expand();
        }
    }

    /**
     * Colapsar menú programáticamente (opcional)
     */
    public void collapseMenu() {
        if (fabMenu != null) {
            fabMenu.collapse();
        }
    }
}
```

### 5. Implementación en Kotlin

```kotlin
package com.example.troopers

import android.os.Bundle
import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.widget.Toast
import androidx.fragment.app.Fragment
import com.getbase.floatingactionbutton.FloatingActionButton
import com.getbase.floatingactionbutton.FloatingActionsMenu

class JugadorFragment : Fragment() {

    private lateinit var fabMenu: FloatingActionsMenu
    private lateinit var fabConfirmar: FloatingActionButton
    private lateinit var fabActualizar: FloatingActionButton
    private lateinit var fabEliminar: FloatingActionButton

    override fun onCreateView(
        inflater: LayoutInflater,
        container: ViewGroup?,
        savedInstanceState: Bundle?
    ): View? {
        val view = inflater.inflate(R.layout.fragment_jugador, container, false)
        
        initViews(view)
        setupListeners()
        
        return view
    }

    /**
     * Inicializar referencias a las vistas
     */
    private fun initViews(view: View) {
        fabMenu = view.findViewById(R.id.fabMenu)
        fabConfirmar = view.findViewById(R.id.fabConfirmar)
        fabActualizar = view.findViewById(R.id.fabActualizar)
        fabEliminar = view.findViewById(R.id.fabEliminar)
    }

    /**
     * Configurar listeners de clicks
     */
    private fun setupListeners() {
        // Botón Confirmar
        fabConfirmar.setOnClickListener {
            confirmarAccion()
            fabMenu.collapse() // Cerrar menú después de la acción
        }

        // Botón Actualizar
        fabActualizar.setOnClickListener {
            actualizarJugador()
            fabMenu.collapse()
        }

        // Botón Eliminar
        fabEliminar.setOnClickListener {
            eliminarJugador()
            fabMenu.collapse()
        }

        // Listener del menú principal (opcional)
        fabMenu.setOnFloatingActionsMenuUpdateListener(object : 
            FloatingActionsMenu.OnFloatingActionsMenuUpdateListener {
            
            override fun onMenuExpanded() {
                // El menú se expandió
            }

            override fun onMenuCollapsed() {
                // El menú se colapsó
            }
        })
    }

    /**
     * Lógica de confirmación
     */
    private fun confirmarAccion() {
        Toast.makeText(context, "Acción confirmada", Toast.LENGTH_SHORT).show()
        // Aquí va tu lógica de negocio
    }

    /**
     * Lógica de actualización
     */
    private fun actualizarJugador() {
        Toast.makeText(context, "Jugador actualizado", Toast.LENGTH_SHORT).show()
        // Aquí va tu lógica de actualización
    }

    /**
     * Lógica de eliminación
     */
    private fun eliminarJugador() {
        Toast.makeText(context, "Jugador eliminado", Toast.LENGTH_SHORT).show()
        // Aquí va tu lógica de eliminación
    }

    /**
     * Expandir menú programáticamente (opcional)
     */
    fun expandMenu() {
        fabMenu.expand()
    }

    /**
     * Colapsar menú programáticamente (opcional)
     */
    fun collapseMenu() {
        fabMenu.collapse()
    }
}
```

## Opción 2: Material Design Components (recomendado)

Implementación moderna usando Material Design Components oficiales de Google.

### 1. Agregar dependencia

```gradle
// build.gradle (Module: app)
dependencies {
    implementation 'com.google.android.material:material:1.11.0'
}
```

### 2. Layout XML con coordinación

```xml
<?xml version="1.0" encoding="utf-8"?>
<androidx.coordinatorlayout.widget.CoordinatorLayout
    xmlns:android="http://schemas.android.com/apk/res/android"
    xmlns:app="http://schemas.android.com/apk/res-auto"
    android:layout_width="match_parent"
    android:layout_height="match_parent">

    <!-- Contenido principal -->
    <androidx.core.widget.NestedScrollView
        android:layout_width="match_parent"
        android:layout_height="match_parent">

        <LinearLayout
            android:layout_width="match_parent"
            android:layout_height="wrap_content"
            android:orientation="vertical"
            android:padding="16dp">

            <TextView
                android:layout_width="match_parent"
                android:layout_height="wrap_content"
                android:text="Gestión de Jugadores"
                android:textSize="24sp"
                android:textStyle="bold" />

            <!-- Más contenido... -->

        </LinearLayout>
    </androidx.core.widget.NestedScrollView>

    <!-- Overlay oscuro al expandir -->
    <View
        android:id="@+id/overlay"
        android:layout_width="match_parent"
        android:layout_height="match_parent"
        android:background="#80000000"
        android:visibility="gone"
        android:clickable="true"
        android:focusable="true" />

    <!-- Mini FABs (Secundarios) -->
    <com.google.android.material.floatingactionbutton.FloatingActionButton
        android:id="@+id/fabEliminar"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:layout_gravity="bottom|end"
        android:layout_margin="16dp"
        android:layout_marginBottom="216dp"
        android:contentDescription="Eliminar"
        android:visibility="gone"
        app:fabSize="mini"
        app:srcCompat="@drawable/ic_delete"
        app:backgroundTint="#F44336" />

    <com.google.android.material.floatingactionbutton.FloatingActionButton
        android:id="@+id/fabActualizar"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:layout_gravity="bottom|end"
        android:layout_margin="16dp"
        android:layout_marginBottom="144dp"
        android:contentDescription="Actualizar"
        android:visibility="gone"
        app:fabSize="mini"
        app:srcCompat="@drawable/ic_refresh"
        app:backgroundTint="#2196F3" />

    <com.google.android.material.floatingactionbutton.FloatingActionButton
        android:id="@+id/fabConfirmar"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:layout_gravity="bottom|end"
        android:layout_margin="16dp"
        android:layout_marginBottom="72dp"
        android:contentDescription="Confirmar"
        android:visibility="gone"
        app:fabSize="mini"
        app:srcCompat="@drawable/ic_check"
        app:backgroundTint="#4CAF50" />

    <!-- FAB Principal -->
    <com.google.android.material.floatingactionbutton.FloatingActionButton
        android:id="@+id/fabPrincipal"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:layout_gravity="bottom|end"
        android:layout_margin="16dp"
        android:contentDescription="Menú de opciones"
        app:srcCompat="@drawable/ic_add"
        app:backgroundTint="#FF4081" />

</androidx.coordinatorlayout.widget.CoordinatorLayout>
```

### 3. Implementación con animaciones

```kotlin
package com.example.troopers

import android.animation.Animator
import android.animation.AnimatorListenerAdapter
import android.os.Bundle
import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.view.animation.AccelerateDecelerateInterpolator
import android.widget.Toast
import androidx.fragment.app.Fragment
import com.google.android.material.floatingactionbutton.FloatingActionButton

class JugadorFragment : Fragment() {

    private lateinit var fabPrincipal: FloatingActionButton
    private lateinit var fabConfirmar: FloatingActionButton
    private lateinit var fabActualizar: FloatingActionButton
    private lateinit var fabEliminar: FloatingActionButton
    private lateinit var overlay: View
    
    private var isMenuExpanded = false

    override fun onCreateView(
        inflater: LayoutInflater,
        container: ViewGroup?,
        savedInstanceState: Bundle?
    ): View? {
        val view = inflater.inflate(R.layout.fragment_jugador, container, false)
        
        initViews(view)
        setupListeners()
        
        return view
    }

    private fun initViews(view: View) {
        fabPrincipal = view.findViewById(R.id.fabPrincipal)
        fabConfirmar = view.findViewById(R.id.fabConfirmar)
        fabActualizar = view.findViewById(R.id.fabActualizar)
        fabEliminar = view.findViewById(R.id.fabEliminar)
        overlay = view.findViewById(R.id.overlay)
    }

    private fun setupListeners() {
        // FAB Principal - Toggle menú
        fabPrincipal.setOnClickListener {
            toggleMenu()
        }

        // Overlay - Cerrar menú al tocar fondo
        overlay.setOnClickListener {
            collapseMenu()
        }

        // Botones secundarios
        fabConfirmar.setOnClickListener {
            confirmarAccion()
            collapseMenu()
        }

        fabActualizar.setOnClickListener {
            actualizarJugador()
            collapseMenu()
        }

        fabEliminar.setOnClickListener {
            eliminarJugador()
            collapseMenu()
        }
    }

    /**
     * Toggle entre expandir/colapsar menú
     */
    private fun toggleMenu() {
        if (isMenuExpanded) {
            collapseMenu()
        } else {
            expandMenu()
        }
    }

    /**
     * Expandir menú con animación
     */
    private fun expandMenu() {
        isMenuExpanded = true

        // Mostrar overlay
        overlay.visibility = View.VISIBLE
        overlay.alpha = 0f
        overlay.animate()
            .alpha(1f)
            .setDuration(200)
            .start()

        // Rotar FAB principal
        fabPrincipal.animate()
            .rotation(45f)
            .setDuration(200)
            .start()

        // Animar botones secundarios
        animateFab(fabConfirmar, 0, 72f)
        animateFab(fabActualizar, 50, 144f)
        animateFab(fabEliminar, 100, 216f)
    }

    /**
     * Colapsar menú con animación
     */
    private fun collapseMenu() {
        isMenuExpanded = false

        // Ocultar overlay
        overlay.animate()
            .alpha(0f)
            .setDuration(200)
            .withEndAction {
                overlay.visibility = View.GONE
            }
            .start()

        // Restaurar rotación FAB principal
        fabPrincipal.animate()
            .rotation(0f)
            .setDuration(200)
            .start()

        // Ocultar botones secundarios
        hideFab(fabEliminar, 0)
        hideFab(fabActualizar, 50)
        hideFab(fabConfirmar, 100)
    }

    /**
     * Animar aparición de FAB
     */
    private fun animateFab(fab: FloatingActionButton, delay: Long, translationY: Float) {
        fab.visibility = View.VISIBLE
        fab.alpha = 0f
        fab.translationY = 0f
        
        fab.animate()
            .alpha(1f)
            .translationY(-translationY)
            .setStartDelay(delay)
            .setDuration(200)
            .setInterpolator(AccelerateDecelerateInterpolator())
            .start()
    }

    /**
     * Animar desaparición de FAB
     */
    private fun hideFab(fab: FloatingActionButton, delay: Long) {
        fab.animate()
            .alpha(0f)
            .translationY(0f)
            .setStartDelay(delay)
            .setDuration(200)
            .setListener(object : AnimatorListenerAdapter() {
                override fun onAnimationEnd(animation: Animator) {
                    fab.visibility = View.GONE
                }
            })
            .start()
    }

    private fun confirmarAccion() {
        Toast.makeText(context, "✓ Acción confirmada", Toast.LENGTH_SHORT).show()
    }

    private fun actualizarJugador() {
        Toast.makeText(context, "🔄 Jugador actualizado", Toast.LENGTH_SHORT).show()
    }

    private fun eliminarJugador() {
        Toast.makeText(context, "🗑️ Jugador eliminado", Toast.LENGTH_SHORT).show()
    }
}
```

## Opción 3: Speed Dial FAB (Material Design extendido)

Usando la librería Speed Dial de Leinardi.

### 1. Agregar dependencia

```gradle
// build.gradle (Module: app)
dependencies {
    implementation 'com.leinardi.android:speed-dial:3.3.0'
    implementation 'com.google.android.material:material:1.11.0'
}
```

### 2. Layout XML

```xml
<?xml version="1.0" encoding="utf-8"?>
<androidx.coordinatorlayout.widget.CoordinatorLayout
    xmlns:android="http://schemas.android.com/apk/res/android"
    xmlns:app="http://schemas.android.com/apk/res-auto"
    android:layout_width="match_parent"
    android:layout_height="match_parent">

    <!-- Contenido principal -->
    <androidx.core.widget.NestedScrollView
        android:layout_width="match_parent"
        android:layout_height="match_parent">
        
        <!-- Tu contenido aquí -->
        
    </androidx.core.widget.NestedScrollView>

    <!-- Speed Dial FAB -->
    <com.leinardi.android.speeddial.SpeedDialView
        android:id="@+id/speedDial"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:layout_gravity="bottom|end"
        android:layout_margin="16dp"
        app:sdMainFabClosedSrc="@drawable/ic_add"
        app:sdMainFabOpenedSrc="@drawable/ic_close"
        app:sdMainFabAnimationRotateAngle="45" />

</androidx.coordinatorlayout.widget.CoordinatorLayout>
```

### 3. Implementación

```kotlin
package com.example.troopers

import android.os.Bundle
import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.widget.Toast
import androidx.fragment.app.Fragment
import com.leinardi.android.speeddial.SpeedDialActionItem
import com.leinardi.android.speeddial.SpeedDialView

class JugadorFragment : Fragment() {

    private lateinit var speedDial: SpeedDialView

    override fun onCreateView(
        inflater: LayoutInflater,
        container: ViewGroup?,
        savedInstanceState: Bundle?
    ): View? {
        val view = inflater.inflate(R.layout.fragment_jugador, container, false)
        
        speedDial = view.findViewById(R.id.speedDial)
        setupSpeedDial()
        
        return view
    }

    private fun setupSpeedDial() {
        // Agregar acciones al Speed Dial
        speedDial.addActionItem(
            SpeedDialActionItem.Builder(R.id.fab_confirmar, R.drawable.ic_check)
                .setLabel("Confirmar")
                .setFabBackgroundColor(resources.getColor(R.color.green, null))
                .create()
        )

        speedDial.addActionItem(
            SpeedDialActionItem.Builder(R.id.fab_actualizar, R.drawable.ic_refresh)
                .setLabel("Actualizar")
                .setFabBackgroundColor(resources.getColor(R.color.blue, null))
                .create()
        )

        speedDial.addActionItem(
            SpeedDialActionItem.Builder(R.id.fab_eliminar, R.drawable.ic_delete)
                .setLabel("Eliminar")
                .setFabBackgroundColor(resources.getColor(R.color.red, null))
                .create()
        )

        // Listener de acciones
        speedDial.setOnActionSelectedListener { actionItem ->
            when (actionItem.id) {
                R.id.fab_confirmar -> {
                    confirmarAccion()
                    speedDial.close() // Cerrar menú
                    true
                }
                R.id.fab_actualizar -> {
                    actualizarJugador()
                    speedDial.close()
                    true
                }
                R.id.fab_eliminar -> {
                    eliminarJugador()
                    speedDial.close()
                    true
                }
                else -> false
            }
        }

        // Listener de cambio de estado (opcional)
        speedDial.setOnChangeListener(object : SpeedDialView.OnChangeListener {
            override fun onMainActionSelected(): Boolean {
                // El FAB principal fue clickeado
                return false // False permite que se expanda
            }

            override fun onToggleChanged(isOpen: Boolean) {
                // El menú cambió de estado (abierto/cerrado)
            }
        })
    }

    private fun confirmarAccion() {
        Toast.makeText(context, "✓ Acción confirmada", Toast.LENGTH_SHORT).show()
    }

    private fun actualizarJugador() {
        Toast.makeText(context, "🔄 Jugador actualizado", Toast.LENGTH_SHORT).show()
    }

    private fun eliminarJugador() {
        Toast.makeText(context, "🗑️ Jugador eliminado", Toast.LENGTH_SHORT).show()
    }
}
```

```xml
<!-- res/values/ids.xml -->
<resources>
    <item name="fab_confirmar" type="id" />
    <item name="fab_actualizar" type="id" />
    <item name="fab_eliminar" type="id" />
</resources>
```

## Crear iconos vectoriales

### Iconos necesarios

```xml
<!-- res/drawable/ic_check.xml -->
<vector xmlns:android="http://schemas.android.com/apk/res/android"
    android:width="24dp"
    android:height="24dp"
    android:viewportWidth="24"
    android:viewportHeight="24">
    <path
        android:fillColor="#FFFFFF"
        android:pathData="M9,16.17L4.83,12l-1.42,1.41L9,19 21,7l-1.41,-1.41z"/>
</vector>

<!-- res/drawable/ic_refresh.xml -->
<vector xmlns:android="http://schemas.android.com/apk/res/android"
    android:width="24dp"
    android:height="24dp"
    android:viewportWidth="24"
    android:viewportHeight="24">
    <path
        android:fillColor="#FFFFFF"
        android:pathData="M17.65,6.35C16.2,4.9 14.21,4 12,4c-4.42,0 -7.99,3.58 -7.99,8s3.57,8 7.99,8c3.73,0 6.84,-2.55 7.73,-6h-2.08c-0.82,2.33 -3.04,4 -5.65,4 -3.31,0 -6,-2.69 -6,-6s2.69,-6 6,-6c1.66,0 3.14,0.69 4.22,1.78L13,11h7V4l-2.35,2.35z"/>
</vector>

<!-- res/drawable/ic_delete.xml -->
<vector xmlns:android="http://schemas.android.com/apk/res/android"
    android:width="24dp"
    android:height="24dp"
    android:viewportWidth="24"
    android:viewportHeight="24">
    <path
        android:fillColor="#FFFFFF"
        android:pathData="M6,19c0,1.1 0.9,2 2,2h8c1.1,0 2,-0.9 2,-2V7H6v12zM19,4h-3.5l-1,-1h-5l-1,1H5v2h14V4z"/>
</vector>

<!-- res/drawable/ic_add.xml -->
<vector xmlns:android="http://schemas.android.com/apk/res/android"
    android:width="24dp"
    android:height="24dp"
    android:viewportWidth="24"
    android:viewportHeight="24">
    <path
        android:fillColor="#FFFFFF"
        android:pathData="M19,13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
</vector>

<!-- res/drawable/ic_close.xml -->
<vector xmlns:android="http://schemas.android.com/apk/res/android"
    android:width="24dp"
    android:height="24dp"
    android:viewportWidth="24"
    android:viewportHeight="24">
    <path
        android:fillColor="#FFFFFF"
        android:pathData="M19,6.41L17.59,5 12,10.59 6.41,5 5,6.41 10.59,12 5,17.59 6.41,19 12,13.41 17.59,19 19,17.59 13.41,12z"/>
</vector>
```

## Mejores prácticas

### 1. Principio clave: collapse después de la acción

```kotlin
// ✅ Siempre cerrar el menú después de ejecutar la acción
fabConfirmar.setOnClickListener {
    realizarAccion()
    fabMenu.collapse()  // O speedDial.close()
}

// ❌ No dejar el menú abierto
fabConfirmar.setOnClickListener {
    realizarAccion()
    // Menú queda abierto - mala UX
}
```

### 2. Máximo 5-6 opciones

```
✅ 3-6 opciones: Ideal
❌ 7+ opciones: Demasiadas, considera otro UI pattern
```

### 3. Accesibilidad

```xml
<!-- Siempre agregar contentDescription -->
<FloatingActionButton
    android:contentDescription="Eliminar jugador"
    ... />
```

### 4. Overlay para mejor UX

```kotlin
// Oscurecer fondo al expandir menú
overlay.visibility = View.VISIBLE
overlay.setOnClickListener {
    collapseMenu() // Cerrar al tocar fuera
}
```

### 5. Animaciones suaves

```kotlin
// Usar interpoladores apropiados
fab.animate()
    .alpha(1f)
    .setDuration(200) // 200-300ms es óptimo
    .setInterpolator(AccelerateDecelerateInterpolator())
    .start()
```

## Comparación de opciones

### FloatingActionButton Library

```
✅ Fácil de implementar
✅ Labels integrados
❌ Librería antigua (2016)
❌ No mantenida activamente
```

### Material Design Components

```
✅ Oficial de Google
✅ Actualizada constantemente
✅ Mejor integración con Material Design
❌ Requiere animaciones manuales
❌ Más código custom
```

### Speed Dial Library

```
✅ Moderna y mantenida
✅ API simple
✅ Muchas opciones de configuración
✅ Animaciones incluidas
⚠️ Dependencia externa adicional
```

## Recomendación

```
Proyectos nuevos        → Speed Dial Library
Control total           → Material Design Components
Proyecto legacy simple  → FloatingActionButton Library
```

## Ejemplo completo funcional

```kotlin
// Ejemplo completo con todas las características
class JugadorFragment : Fragment() {

    private lateinit var speedDial: SpeedDialView
    private var jugadorSeleccionado: Jugador? = null

    override fun onCreateView(
        inflater: LayoutInflater,
        container: ViewGroup?,
        savedInstanceState: Bundle?
    ): View? {
        val view = inflater.inflate(R.layout.fragment_jugador, container, false)
        
        speedDial = view.findViewById(R.id.speedDial)
        setupSpeedDial()
        
        return view
    }

    private fun setupSpeedDial() {
        // Configurar opciones
        speedDial.addActionItem(
            SpeedDialActionItem.Builder(R.id.fab_ver, R.drawable.ic_visibility)
                .setLabel("Ver detalles")
                .setFabBackgroundColor(getColor(R.color.blue))
                .create()
        )

        speedDial.addActionItem(
            SpeedDialActionItem.Builder(R.id.fab_editar, R.drawable.ic_edit)
                .setLabel("Editar")
                .setFabBackgroundColor(getColor(R.color.orange))
                .create()
        )

        speedDial.addActionItem(
            SpeedDialActionItem.Builder(R.id.fab_eliminar, R.drawable.ic_delete)
                .setLabel("Eliminar")
                .setFabBackgroundColor(getColor(R.color.red))
                .create()
        )

        // Manejar acciones
        speedDial.setOnActionSelectedListener { actionItem ->
            when (actionItem.id) {
                R.id.fab_ver -> {
                    verDetalles()
                    true
                }
                R.id.fab_editar -> {
                    editarJugador()
                    true
                }
                R.id.fab_eliminar -> {
                    confirmarEliminacion()
                    true
                }
                else -> false
            }.also {
                speedDial.close() // Cerrar menú
            }
        }
    }

    private fun verDetalles() {
        jugadorSeleccionado?.let {
            // Navegar a pantalla de detalles
            val action = JugadorFragmentDirections.actionVerDetalles(it.id)
            findNavController().navigate(action)
        } ?: showError("Selecciona un jugador primero")
    }

    private fun editarJugador() {
        jugadorSeleccionado?.let {
            // Navegar a pantalla de edición
            val action = JugadorFragmentDirections.actionEditarJugador(it.id)
            findNavController().navigate(action)
        } ?: showError("Selecciona un jugador primero")
    }

    private fun confirmarEliminacion() {
        jugadorSeleccionado?.let { jugador ->
            MaterialAlertDialogBuilder(requireContext())
                .setTitle("Eliminar jugador")
                .setMessage("¿Estás seguro de eliminar a ${jugador.nombre}?")
                .setPositiveButton("Eliminar") { _, _ ->
                    eliminarJugador(jugador)
                }
                .setNegativeButton("Cancelar", null)
                .show()
        } ?: showError("Selecciona un jugador primero")
    }

    private fun eliminarJugador(jugador: Jugador) {
        // Lógica de eliminación
        viewModel.eliminarJugador(jugador.id)
        Toast.makeText(context, "Jugador eliminado", Toast.LENGTH_SHORT).show()
    }

    private fun showError(mensaje: String) {
        Toast.makeText(context, mensaje, Toast.LENGTH_SHORT).show()
    }

    private fun getColor(colorRes: Int): Int {
        return resources.getColor(colorRes, null)
    }
}
```

## Conclusión

Los menús de botones flotantes son útiles para:

**✅ Ventajas:**
- Acceso rápido a múltiples acciones
- No saturan la UI principal
- Siguen Material Design Guidelines
- Mejoran la UX en aplicaciones móviles

**✅ Mejores prácticas:**
- Máximo 5-6 opciones
- Cerrar menú después de cada acción
- Usar overlay para contexto visual
- Animaciones suaves (200-300ms)
- Labels descriptivos
- Content descriptions para accesibilidad

**✅ Cuándo usar:**
- Acciones secundarias frecuentes
- Operaciones CRUD
- Opciones contextuales
- Apps con múltiples acciones relacionadas

**❌ Cuándo no usar:**
- Más de 6 opciones (usar menú tradicional)
- Acciones primarias (usar botones visibles)
- Navegación principal (usar BottomNavigationView)

---

**Fecha:** 09-2020  
**Referencia:** [Menú de botones flotantes en Android](https://www.youtube.com)