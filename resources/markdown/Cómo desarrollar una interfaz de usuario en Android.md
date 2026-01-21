# Diseñar interfaces de usuario en Android con Views y Layouts

Guía completa sobre el desarrollo de interfaces de usuario en Android, explicando Views, ViewGroups, tipos de Layouts, atributos fundamentales y mejores prácticas para crear UIs adaptables y profesionales.

## Fundamentos de UI en Android

### Jerarquía de componentes

```
ViewGroup (Contenedor)
├── View (Botón)
├── View (Texto)
└── ViewGroup (Contenedor anidado)
    ├── View (Imagen)
    └── View (Input)
```

En Android, toda interfaz de usuario se construye con dos tipos principales de elementos:

**1. Views (Vistas):**
- Componentes visuales interactivos
- Elementos con los que el usuario puede interactuar
- Ejemplos: botones, textos, imágenes, inputs

**2. ViewGroups (Contenedores/Layouts):**
- Contenedores invisibles que organizan Views
- Definen cómo se posicionan y distribuyen los elementos
- Ejemplos: LinearLayout, FrameLayout, ConstraintLayout

### Analogía visual

```
ViewGroup = Caja contenedora invisible
  └── View = Objeto visible (botón, texto, imagen)
  
Layout = Reglas de organización de la caja
  - ¿En fila o columna?
  - ¿Centrado o en esquinas?
  - ¿Tamaño fijo o flexible?
```

## Views fundamentales

### 1. TextView (Texto)

```xml
<TextView
    android:id="@+id/tvTitle"
    android:layout_width="wrap_content"
    android:layout_height="wrap_content"
    android:text="Título de la app"
    android:textSize="24sp"
    android:textColor="#000000"
    android:textStyle="bold"
    android:padding="16dp" />
```

**Atributos clave:**

```xml
android:text          → Texto a mostrar
android:textSize      → Tamaño (usa sp para escalabilidad)
android:textColor     → Color del texto
android:textStyle     → bold, italic, normal
android:gravity       → Alineación interna del texto
android:fontFamily    → Fuente tipográfica
android:lineSpacingExtra → Espaciado entre líneas
android:maxLines      → Máximo de líneas
android:ellipsize     → Cómo recortar texto largo (end, start, middle)
```

### 2. Button (Botón)

```xml
<Button
    android:id="@+id/btnLogin"
    android:layout_width="match_parent"
    android:layout_height="wrap_content"
    android:text="Iniciar Sesión"
    android:textSize="16sp"
    android:backgroundTint="#2196F3"
    android:textColor="#FFFFFF"
    android:padding="12dp"
    android:layout_margin="16dp" />
```

**Variantes de botones:**

```xml
<!-- Material Button (recomendado) -->
<com.google.android.material.button.MaterialButton
    android:id="@+id/btnMaterial"
    android:layout_width="wrap_content"
    android:layout_height="wrap_content"
    android:text="Material Button"
    app:cornerRadius="8dp"
    app:strokeColor="#2196F3"
    app:strokeWidth="2dp" />

<!-- ImageButton (botón con solo icono) -->
<ImageButton
    android:id="@+id/btnIcon"
    android:layout_width="48dp"
    android:layout_height="48dp"
    android:src="@drawable/ic_menu"
    android:background="?attr/selectableItemBackgroundBorderless"
    android:contentDescription="Abrir menú" />
```

### 3. EditText (Campo de texto)

```xml
<EditText
    android:id="@+id/etEmail"
    android:layout_width="match_parent"
    android:layout_height="wrap_content"
    android:hint="Correo electrónico"
    android:inputType="textEmailAddress"
    android:maxLines="1"
    android:padding="12dp"
    android:drawableStart="@drawable/ic_email"
    android:drawablePadding="8dp" />

<!-- Campo de contraseña -->
<EditText
    android:id="@+id/etPassword"
    android:layout_width="match_parent"
    android:layout_height="wrap_content"
    android:hint="Contraseña"
    android:inputType="textPassword"
    android:maxLines="1" />

<!-- Campo numérico (teléfono) -->
<EditText
    android:id="@+id/etPhone"
    android:layout_width="match_parent"
    android:layout_height="wrap_content"
    android:hint="Teléfono"
    android:inputType="phone"
    android:maxLength="10" />
```

**Input Types importantes:**

```xml
text                  → Texto normal
textEmailAddress      → Email (teclado con @)
textPassword          → Contraseña (texto oculto)
number                → Números enteros
numberDecimal         → Números con decimales
phone                 → Teléfono (teclado numérico)
textMultiLine         → Texto largo (varias líneas)
textCapWords          → Primera letra en mayúscula
textUri               → URL
date                  → Fecha
time                  → Hora
```

### 4. ImageView (Imagen)

```xml
<ImageView
    android:id="@+id/ivLogo"
    android:layout_width="120dp"
    android:layout_height="120dp"
    android:src="@drawable/logo"
    android:contentDescription="Logo de la aplicación"
    android:scaleType="centerCrop" />
```

**Scale Types:**

```xml
centerCrop    → Recorta para llenar, mantiene proporción
fitCenter     → Ajusta dentro sin recortar
centerInside  → Centra sin escalar si cabe
fitXY         → Estira para llenar (deforma imagen)
center        → Centra sin escalar
```

### 5. CheckBox y RadioButton

```xml
<!-- CheckBox (selección múltiple) -->
<CheckBox
    android:id="@+id/cbTerms"
    android:layout_width="wrap_content"
    android:layout_height="wrap_content"
    android:text="Acepto términos y condiciones" />

<!-- RadioGroup (selección única) -->
<RadioGroup
    android:id="@+id/rgGender"
    android:layout_width="match_parent"
    android:layout_height="wrap_content"
    android:orientation="horizontal">
    
    <RadioButton
        android:id="@+id/rbMale"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:text="Masculino" />
    
    <RadioButton
        android:id="@+id/rbFemale"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:text="Femenino" />
</RadioGroup>
```

## Layouts fundamentales

### 1. FrameLayout

**Características:**
- Layout más simple
- Apila elementos uno sobre otro
- Usa `layout_gravity` para posicionar

```xml
<FrameLayout
    android:layout_width="match_parent"
    android:layout_height="match_parent">
    
    <!-- Imagen de fondo -->
    <ImageView
        android:layout_width="match_parent"
        android:layout_height="match_parent"
        android:src="@drawable/background"
        android:scaleType="centerCrop" />
    
    <!-- Texto centrado encima -->
    <TextView
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:text="Bienvenido"
        android:textSize="32sp"
        android:textColor="#FFFFFF"
        android:layout_gravity="center" />
    
    <!-- Botón en la esquina inferior derecha -->
    <Button
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:text="Siguiente"
        android:layout_gravity="bottom|end"
        android:layout_margin="16dp" />
</FrameLayout>
```

**Valores de layout_gravity:**

```xml
top                    → Arriba centrado
bottom                 → Abajo centrado
start                  → Izquierda centrado
end                    → Derecha centrado
center                 → Centro absoluto
center_horizontal      → Centro horizontal
center_vertical        → Centro vertical
top|start              → Esquina superior izquierda
bottom|end             → Esquina inferior derecha
```

### 2. LinearLayout

**Características:**
- Organiza elementos en línea (fila o columna)
- Usa `orientation` para definir dirección
- Soporta `layout_weight` para distribuir espacio

```xml
<!-- LinearLayout vertical (columna) -->
<LinearLayout
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    android:orientation="vertical"
    android:padding="16dp">
    
    <TextView
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:text="Formulario de Login"
        android:textSize="24sp"
        android:textStyle="bold"
        android:layout_marginBottom="24dp" />
    
    <EditText
        android:id="@+id/etEmail"
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:hint="Email"
        android:inputType="textEmailAddress"
        android:layout_marginBottom="12dp" />
    
    <EditText
        android:id="@+id/etPassword"
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:hint="Contraseña"
        android:inputType="textPassword"
        android:layout_marginBottom="16dp" />
    
    <Button
        android:id="@+id/btnLogin"
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:text="Iniciar Sesión" />
</LinearLayout>
```

**LinearLayout horizontal (fila):**

```xml
<LinearLayout
    android:layout_width="match_parent"
    android:layout_height="wrap_content"
    android:orientation="horizontal"
    android:gravity="center_vertical">
    
    <ImageView
        android:layout_width="48dp"
        android:layout_height="48dp"
        android:src="@drawable/ic_user"
        android:layout_marginEnd="12dp" />
    
    <TextView
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:text="Juan Pérez"
        android:textSize="18sp" />
</LinearLayout>
```

### 3. Layout Weight (distribución de espacio)

```xml
<!-- Distribución equitativa 50-50 -->
<LinearLayout
    android:layout_width="match_parent"
    android:layout_height="wrap_content"
    android:orientation="horizontal">
    
    <Button
        android:layout_width="0dp"
        android:layout_height="wrap_content"
        android:layout_weight="1"
        android:text="Cancelar" />
    
    <Button
        android:layout_width="0dp"
        android:layout_height="wrap_content"
        android:layout_weight="1"
        android:text="Aceptar" />
</LinearLayout>

<!-- Distribución 1:2 (segundo botón ocupa el doble) -->
<LinearLayout
    android:layout_width="match_parent"
    android:layout_height="wrap_content"
    android:orientation="horizontal">
    
    <Button
        android:layout_width="0dp"
        android:layout_height="wrap_content"
        android:layout_weight="1"
        android:text="Atras" />
    
    <Button
        android:layout_width="0dp"
        android:layout_height="wrap_content"
        android:layout_weight="2"
        android:text="Continuar" />
</LinearLayout>
```

**Regla importante para layout_weight:**
```
Si usas layout_weight, pon layout_width="0dp" (horizontal)
Si usas layout_weight, pon layout_height="0dp" (vertical)
```

### 4. RelativeLayout

**Características:**
- Posiciona elementos relativos a otros o al padre
- Flexible pero puede ser complejo
- Recomendado migrar a ConstraintLayout

```xml
<RelativeLayout
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    android:padding="16dp">
    
    <!-- Título arriba -->
    <TextView
        android:id="@+id/tvTitle"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:text="Mi Aplicación"
        android:textSize="24sp"
        android:layout_alignParentTop="true"
        android:layout_centerHorizontal="true" />
    
    <!-- Contenido en el centro -->
    <LinearLayout
        android:id="@+id/llContent"
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:orientation="vertical"
        android:layout_centerInParent="true">
        
        <!-- Contenido aquí -->
        
    </LinearLayout>
    
    <!-- Botón abajo -->
    <Button
        android:id="@+id/btnAction"
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:text="Acción"
        android:layout_alignParentBottom="true" />
</RelativeLayout>
```

**Atributos relativos al padre:**

```xml
layout_alignParentTop       → Pegar arriba
layout_alignParentBottom    → Pegar abajo
layout_alignParentStart     → Pegar a la izquierda
layout_alignParentEnd       → Pegar a la derecha
layout_centerInParent       → Centrar completamente
layout_centerHorizontal     → Centrar horizontal
layout_centerVertical       → Centrar vertical
```

**Atributos relativos a otros elementos:**

```xml
layout_below="@id/tvTitle"          → Debajo de
layout_above="@id/btnAction"        → Encima de
layout_toEndOf="@id/ivIcon"         → A la derecha de
layout_toStartOf="@id/ivIcon"       → A la izquierda de
layout_alignTop="@id/reference"     → Alinear borde superior
layout_alignBottom="@id/reference"  → Alinear borde inferior
```

### 5. ConstraintLayout (recomendado)

**Características:**
- Layout más potente y flexible
- Reemplaza a RelativeLayout
- Perfecto para interfaces complejas
- Mejor performance

```xml
<androidx.constraintlayout.widget.ConstraintLayout
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    android:padding="16dp">
    
    <!-- Imagen centrada arriba -->
    <ImageView
        android:id="@+id/ivLogo"
        android:layout_width="120dp"
        android:layout_height="120dp"
        android:src="@drawable/logo"
        app:layout_constraintTop_toTopOf="parent"
        app:layout_constraintStart_toStartOf="parent"
        app:layout_constraintEnd_toEndOf="parent"
        app:layout_constraintVertical_chainStyle="packed" />
    
    <!-- Título debajo de la imagen -->
    <TextView
        android:id="@+id/tvTitle"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:text="Bienvenido"
        android:textSize="28sp"
        android:layout_marginTop="24dp"
        app:layout_constraintTop_toBottomOf="@id/ivLogo"
        app:layout_constraintStart_toStartOf="parent"
        app:layout_constraintEnd_toEndOf="parent" />
    
    <!-- Campo de email -->
    <EditText
        android:id="@+id/etEmail"
        android:layout_width="0dp"
        android:layout_height="wrap_content"
        android:hint="Email"
        android:layout_marginTop="32dp"
        app:layout_constraintTop_toBottomOf="@id/tvTitle"
        app:layout_constraintStart_toStartOf="parent"
        app:layout_constraintEnd_toEndOf="parent" />
    
    <!-- Campo de contraseña -->
    <EditText
        android:id="@+id/etPassword"
        android:layout_width="0dp"
        android:layout_height="wrap_content"
        android:hint="Contraseña"
        android:inputType="textPassword"
        android:layout_marginTop="12dp"
        app:layout_constraintTop_toBottomOf="@id/etEmail"
        app:layout_constraintStart_toStartOf="parent"
        app:layout_constraintEnd_toEndOf="parent" />
    
    <!-- Botón en la parte inferior -->
    <Button
        android:id="@+id/btnLogin"
        android:layout_width="0dp"
        android:layout_height="wrap_content"
        android:text="Iniciar Sesión"
        android:layout_marginTop="24dp"
        app:layout_constraintTop_toBottomOf="@id/etPassword"
        app:layout_constraintStart_toStartOf="parent"
        app:layout_constraintEnd_toEndOf="parent"
        app:layout_constraintBottom_toBottomOf="parent"
        app:layout_constraintVertical_bias="0" />
</androidx.constraintlayout.widget.ConstraintLayout>
```

**Constraints básicos:**

```xml
app:layout_constraintTop_toTopOf           → Alinear arriba con
app:layout_constraintBottom_toBottomOf     → Alinear abajo con
app:layout_constraintStart_toStartOf       → Alinear inicio con
app:layout_constraintEnd_toEndOf           → Alinear fin con
app:layout_constraintTop_toBottomOf        → Debajo de
app:layout_constraintBottom_toTopOf        → Encima de
app:layout_constraintStart_toEndOf         → A la derecha de
app:layout_constraintEnd_toStartOf         → A la izquierda de
```

### 6. ScrollView

**Características:**
- Permite scroll vertical cuando el contenido es más grande que la pantalla
- Solo puede tener un hijo directo (usa Layout dentro)

```xml
<ScrollView
    android:layout_width="match_parent"
    android:layout_height="match_parent">
    
    <LinearLayout
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:orientation="vertical"
        android:padding="16dp">
        
        <!-- Todo tu contenido aquí -->
        <TextView
            android:layout_width="match_parent"
            android:layout_height="wrap_content"
            android:text="Sección 1" />
        
        <!-- Más contenido... -->
        
    </LinearLayout>
</ScrollView>
```

**HorizontalScrollView (scroll horizontal):**

```xml
<HorizontalScrollView
    android:layout_width="match_parent"
    android:layout_height="wrap_content">
    
    <LinearLayout
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:orientation="horizontal">
        
        <!-- Items horizontales -->
        
    </LinearLayout>
</HorizontalScrollView>
```

## Atributos fundamentales

### Tamaños (width y height)

```xml
<!-- Valores fijos -->
android:layout_width="200dp"      → 200 density-independent pixels
android:layout_width="48dp"       → Tamaño específico

<!-- Valores dinámicos -->
android:layout_width="wrap_content"    → Ajustar al contenido
android:layout_width="match_parent"    → Llenar el padre

<!-- Para ConstraintLayout con constraints -->
android:layout_width="0dp"        → Match constraints (respetar constraints)
```

**Unidades de medida:**

```
dp  → Density-independent pixels (RECOMENDADO para tamaños)
sp  → Scale-independent pixels (RECOMENDADO para texto)
px  → Pixels físicos (NO RECOMENDADO)
pt  → Points (NO RECOMENDADO)
mm  → Milímetros (NO RECOMENDADO)
```

### Márgenes y padding

```xml
<!-- Margin (espacio exterior) -->
android:layout_margin="16dp"           → Todos los lados
android:layout_marginTop="8dp"         → Solo arriba
android:layout_marginBottom="8dp"      → Solo abajo
android:layout_marginStart="16dp"      → Solo inicio (izquierda)
android:layout_marginEnd="16dp"        → Solo fin (derecha)
android:layout_marginHorizontal="16dp" → Izquierda y derecha
android:layout_marginVertical="8dp"    → Arriba y abajo

<!-- Padding (espacio interior) -->
android:padding="16dp"                 → Todos los lados
android:paddingTop="8dp"               → Solo arriba
android:paddingBottom="8dp"            → Solo abajo
android:paddingStart="16dp"            → Solo inicio
android:paddingEnd="16dp"              → Solo fin
android:paddingHorizontal="16dp"       → Izquierda y derecha
android:paddingVertical="8dp"          → Arriba y abajo
```

**Diferencia margin vs padding:**

```
┌─────────── Margin ───────────┐
│  ┌──────── Padding ────────┐ │
│  │                          │ │
│  │      Contenido           │ │
│  │                          │ │
│  └──────────────────────────┘ │
└───────────────────────────────┘
```

### Visibilidad

```xml
android:visibility="visible"    → Visible (por defecto)
android:visibility="invisible"  → Invisible pero ocupa espacio
android:visibility="gone"       → Invisible y no ocupa espacio
```

```kotlin
// En código Kotlin
view.visibility = View.VISIBLE
view.visibility = View.INVISIBLE
view.visibility = View.GONE
```

### Background y colores

```xml
<!-- Color sólido -->
android:background="#2196F3"
android:background="@color/primary"

<!-- Drawable (imagen o shape) -->
android:background="@drawable/rounded_button"

<!-- Transparent -->
android:background="@android:color/transparent"

<!-- Color con transparencia (AARRGGBB) -->
android:background="#80FF0000"  <!-- 50% rojo transparente -->
```

## Ejemplo completo: Formulario de Login

```xml
<?xml version="1.0" encoding="utf-8"?>
<ScrollView xmlns:android="http://schemas.android.com/apk/res/android"
    xmlns:app="http://schemas.android.com/apk/res-auto"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    android:fillViewport="true"
    android:background="#F5F5F5">

    <androidx.constraintlayout.widget.ConstraintLayout
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:padding="24dp">

        <!-- Logo -->
        <ImageView
            android:id="@+id/ivLogo"
            android:layout_width="120dp"
            android:layout_height="120dp"
            android:src="@drawable/ic_logo"
            android:contentDescription="Logo de la aplicación"
            android:layout_marginTop="48dp"
            app:layout_constraintTop_toTopOf="parent"
            app:layout_constraintStart_toStartOf="parent"
            app:layout_constraintEnd_toEndOf="parent" />

        <!-- Título -->
        <TextView
            android:id="@+id/tvTitle"
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:text="Bienvenido"
            android:textSize="28sp"
            android:textStyle="bold"
            android:textColor="#212121"
            android:layout_marginTop="24dp"
            app:layout_constraintTop_toBottomOf="@id/ivLogo"
            app:layout_constraintStart_toStartOf="parent"
            app:layout_constraintEnd_toEndOf="parent" />

        <!-- Subtítulo -->
        <TextView
            android:id="@+id/tvSubtitle"
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:text="Inicia sesión para continuar"
            android:textSize="14sp"
            android:textColor="#757575"
            android:layout_marginTop="8dp"
            app:layout_constraintTop_toBottomOf="@id/tvTitle"
            app:layout_constraintStart_toStartOf="parent"
            app:layout_constraintEnd_toEndOf="parent" />

        <!-- Campo de Email -->
        <com.google.android.material.textfield.TextInputLayout
            android:id="@+id/tilEmail"
            android:layout_width="0dp"
            android:layout_height="wrap_content"
            android:hint="Correo electrónico"
            android:layout_marginTop="48dp"
            app:startIconDrawable="@drawable/ic_email"
            app:layout_constraintTop_toBottomOf="@id/tvSubtitle"
            app:layout_constraintStart_toStartOf="parent"
            app:layout_constraintEnd_toEndOf="parent">

            <com.google.android.material.textfield.TextInputEditText
                android:id="@+id/etEmail"
                android:layout_width="match_parent"
                android:layout_height="wrap_content"
                android:inputType="textEmailAddress"
                android:maxLines="1" />
        </com.google.android.material.textfield.TextInputLayout>

        <!-- Campo de Contraseña -->
        <com.google.android.material.textfield.TextInputLayout
            android:id="@+id/tilPassword"
            android:layout_width="0dp"
            android:layout_height="wrap_content"
            android:hint="Contraseña"
            android:layout_marginTop="16dp"
            app:startIconDrawable="@drawable/ic_lock"
            app:endIconMode="password_toggle"
            app:layout_constraintTop_toBottomOf="@id/tilEmail"
            app:layout_constraintStart_toStartOf="parent"
            app:layout_constraintEnd_toEndOf="parent">

            <com.google.android.material.textfield.TextInputEditText
                android:id="@+id/etPassword"
                android:layout_width="match_parent"
                android:layout_height="wrap_content"
                android:inputType="textPassword"
                android:maxLines="1" />
        </com.google.android.material.textfield.TextInputLayout>

        <!-- Olvidé mi contraseña -->
        <TextView
            android:id="@+id/tvForgotPassword"
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:text="¿Olvidaste tu contraseña?"
            android:textSize="14sp"
            android:textColor="#2196F3"
            android:layout_marginTop="12dp"
            app:layout_constraintTop_toBottomOf="@id/tilPassword"
            app:layout_constraintEnd_toEndOf="parent" />

        <!-- Checkbox recordar -->
        <CheckBox
            android:id="@+id/cbRemember"
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:text="Recordarme"
            android:layout_marginTop="24dp"
            app:layout_constraintTop_toBottomOf="@id/tvForgotPassword"
            app:layout_constraintStart_toStartOf="parent" />

        <!-- Botón de Login -->
        <com.google.android.material.button.MaterialButton
            android:id="@+id/btnLogin"
            android:layout_width="0dp"
            android:layout_height="56dp"
            android:text="Iniciar Sesión"
            android:textSize="16sp"
            android:layout_marginTop="32dp"
            app:cornerRadius="8dp"
            app:layout_constraintTop_toBottomOf="@id/cbRemember"
            app:layout_constraintStart_toStartOf="parent"
            app:layout_constraintEnd_toEndOf="parent" />

        <!-- Separador -->
        <View
            android:id="@+id/divider"
            android:layout_width="0dp"
            android:layout_height="1dp"
            android:background="#E0E0E0"
            android:layout_marginTop="32dp"
            app:layout_constraintTop_toBottomOf="@id/btnLogin"
            app:layout_constraintStart_toStartOf="parent"
            app:layout_constraintEnd_toEndOf="parent" />

        <!-- Texto de registro -->
        <TextView
            android:id="@+id/tvRegisterPrompt"
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:text="¿No tienes cuenta?"
            android:textSize="14sp"
            android:textColor="#757575"
            android:layout_marginTop="24dp"
            app:layout_constraintTop_toBottomOf="@id/divider"
            app:layout_constraintStart_toStartOf="parent"
            app:layout_constraintEnd_toStartOf="@id/tvRegister" />

        <TextView
            android:id="@+id/tvRegister"
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:text=" Regístrate"
            android:textSize="14sp"
            android:textColor="#2196F3"
            android:textStyle="bold"
            android:layout_marginStart="4dp"
            app:layout_constraintTop_toTopOf="@id/tvRegisterPrompt"
            app:layout_constraintStart_toEndOf="@id/tvRegisterPrompt"
            app:layout_constraintEnd_toEndOf="parent" />

    </androidx.constraintlayout.widget.ConstraintLayout>
</ScrollView>
```

## Trabajar con el diseñador visual

### Android Studio Layout Editor

**Modos de vista:**

```
Design   → Vista visual (arrastra y suelta)
Split    → Vista dividida (visual + XML)
Code     → Vista solo código XML
```

**Paleta de componentes:**

```
Common      → Componentes comunes (TextView, Button, EditText)
Buttons     → Botones y FABs
Widgets     → CheckBox, RadioButton, Switch, ProgressBar
Text        → TextView, EditText variantes
Layouts     → LinearLayout, FrameLayout, ConstraintLayout
Containers  → ScrollView, RecyclerView, CardView
Google      → Material Design components
Legacy      → Componentes antiguos
```

### Attributes Panel

```
Id              → android:id
Layout          → width, height, margins
Padding         → padding values
Text            → text, textSize, textColor
Style           → textStyle, fontFamily
Background      → background color/drawable
Constraints     → (solo ConstraintLayout)
```

## Mejores prácticas

### 1. Uso de IDs descriptivos

```xml
<!-- ❌ Mal -->
<TextView
    android:id="@+id/tv1"
    android:text="Título" />

<!-- ✅ Bien -->
<TextView
    android:id="@+id/tvTitle"
    android:text="Título" />
```

**Convención de nombres:**

```
tv  → TextView     (tvTitle, tvDescription)
et  → EditText     (etEmail, etPassword)
btn → Button       (btnLogin, btnCancel)
iv  → ImageView    (ivLogo, ivProfile)
cb  → CheckBox     (cbTerms, cbRemember)
rb  → RadioButton  (rbMale, rbFemale)
ll  → LinearLayout (llContainer, llContent)
cl  → ConstraintLayout (clMain)
```

### 2. Strings en resources

```xml
<!-- ❌ Mal: hardcoded strings -->
<TextView
    android:text="Iniciar Sesión" />

<!-- ✅ Bien: usar strings.xml -->
<TextView
    android:text="@string/login" />
```

```xml
<!-- res/values/strings.xml -->
<resources>
    <string name="app_name">Mi App</string>
    <string name="login">Iniciar Sesión</string>
    <string name="email_hint">Correo electrónico</string>
    <string name="password_hint">Contraseña</string>
</resources>
```

### 3. Colores en resources

```xml
<!-- res/values/colors.xml -->
<resources>
    <color name="primary">#2196F3</color>
    <color name="primary_dark">#1976D2</color>
    <color name="accent">#FF4081</color>
    <color name="text_primary">#212121</color>
    <color name="text_secondary">#757575</color>
    <color name="divider">#BDBDBD</color>
</resources>
```

### 4. Dimensiones en resources

```xml
<!-- res/values/dimens.xml -->
<resources>
    <!-- Spacing -->
    <dimen name="spacing_small">8dp</dimen>
    <dimen name="spacing_medium">16dp</dimen>
    <dimen name="spacing_large">24dp</dimen>
    
    <!-- Text sizes -->
    <dimen name="text_size_title">24sp</dimen>
    <dimen name="text_size_body">16sp</dimen>
    <dimen name="text_size_caption">12sp</dimen>
    
    <!-- Button height -->
    <dimen name="button_height">48dp</dimen>
</resources>
```

### 5. Estilos reutilizables

```xml
<!-- res/values/styles.xml -->
<resources>
    <style name="TitleText">
        <item name="android:textSize">24sp</item>
        <item name="android:textStyle">bold</item>
        <item name="android:textColor">@color/text_primary</item>
    </style>
    
    <style name="PrimaryButton" parent="Widget.MaterialComponents.Button">
        <item name="android:layout_width">match_parent</item>
        <item name="android:layout_height">56dp</item>
        <item name="cornerRadius">8dp</item>
    </style>
</resources>
```

```xml
<!-- Uso -->
<TextView
    style="@style/TitleText"
    android:layout_width="wrap_content"
    android:layout_height="wrap_content"
    android:text="Título" />

<Button
    style="@style/PrimaryButton"
    android:text="Aceptar" />
```

### 6. Soporte para diferentes tamaños de pantalla

```
res/
├── layout/              → Pantallas normales
│   └── activity_main.xml
├── layout-large/        → Tablets
│   └── activity_main.xml
├── layout-xlarge/       → Tablets grandes
│   └── activity_main.xml
└── layout-land/         → Orientación horizontal
    └── activity_main.xml
```

### 7. Content Description para accesibilidad

```xml
<!-- ✅ Siempre agregar contentDescription a imágenes -->
<ImageView
    android:layout_width="48dp"
    android:layout_height="48dp"
    android:src="@drawable/ic_menu"
    android:contentDescription="@string/menu_description" />
```

### 8. Usar ConstraintLayout para interfaces complejas

```
❌ Evitar anidar muchos LinearLayouts (performance)
✅ Usar ConstraintLayout para layouts complejos y planos
```

## Ejercicio práctico: Formulario de registro

Crea un formulario de registro con:

```
✅ Logo en la parte superior
✅ Campo: Nombre completo
✅ Campo: Email
✅ Campo: Teléfono (teclado numérico)
✅ Campo: Contraseña (con toggle de visibilidad)
✅ Campo: Confirmar contraseña
✅ RadioGroup: Género (Masculino/Femenino/Otro)
✅ CheckBox: Acepto términos y condiciones
✅ Botón: Registrarse
✅ Texto: ¿Ya tienes cuenta? Inicia sesión

Layout recomendado: ConstraintLayout dentro de ScrollView
```

## Recursos adicionales

**Documentación oficial:**
- [Android Layouts](https://developer.android.com/guide/topics/ui/declaring-layout)
- [ConstraintLayout](https://developer.android.com/training/constraint-layout)
- [Material Design Components](https://material.io/develop/android)
- [Design Guidelines](https://developer.android.com/design)

**Material Design:**
- [Material Design 3](https://m3.material.io/)
- [Material Components Catalog](https://material.io/components)

## Conclusión

El desarrollo de interfaces en Android se basa en:

**✅ Views:** Elementos visuales (Button, TextView, EditText, ImageView)

**✅ ViewGroups:** Contenedores que organizan Views (LinearLayout, FrameLayout, ConstraintLayout)

**✅ Atributos clave:**
- `wrap_content` → Tamaño del contenido
- `match_parent` → Llenar el padre
- `layout_weight` → Distribuir espacio
- `layout_gravity` → Posicionar en el padre

**✅ Mejores prácticas:**
- Usar ConstraintLayout para layouts complejos
- Externalizar strings, colores y dimensiones
- Nombrar IDs descriptivamente
- Agregar content descriptions
- Crear estilos reutilizables

**✅ Práctica recomendada:**
- Crear formularios simples (login, registro)
- Experimentar con diferentes layouts
- Probar en diferentes tamaños de pantalla
- Usar el Layout Inspector para debug

---

**Fecha:** 06-2021  
**Referencia:** [Fundamentos de UI en Android](https://www.youtube.com)