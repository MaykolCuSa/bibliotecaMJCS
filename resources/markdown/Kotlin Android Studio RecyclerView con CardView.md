# Kotlin Android Studio RecyclerView con CardView

Este tutorial explica cómo implementar un **RecyclerView** utilizando **CardViews** en una aplicación Android con **Kotlin**, siguiendo los lineamientos de Material Design.

### Pasos Principales

1. **Configuración del Proyecto:**
* Se crea un proyecto nuevo con "Empty Activity" y lenguaje **Kotlin** (API mínima 16).
* **Dependencias:** Se agrega la librería necesaria en el `build.gradle`:
`implementation 'androidx.recyclerview:recyclerview:1.2.0'` (o la versión más reciente).


2. **Diseño de Layouts:**
* **Item Individual (`card_layout.xml`):** Se crea un layout para representar cada elemento de la lista usando un `CardView` como contenedor padre. Dentro, se incluye un `RelativeLayout` con:
* Un `ImageView` para la imagen.
* Dos `TextViews` (uno para el título y otro para detalles).
* Se ajustan márgenes, elevación (sombra) y radio de esquina (`cardCornerRadius`) para el estilo de tarjeta.


* **Layout Principal (`activity_main.xml`):** Se elimina el `TextView` por defecto y se añade el componente `<androidx.recyclerview.widget.RecyclerView>` ocupando toda la pantalla (`match_parent`).


3. **Creación del Adaptador (`CustomAdapter.kt`):**
* Se crea una clase `CustomAdapter` que hereda de `RecyclerView.Adapter`.
* **ViewHolder:** Se define una clase interna `ViewHolder` para referenciar los elementos de la vista (`image`, `title`, `details`).
* **Métodos Clave:**
* `onCreateViewHolder`: Infla el diseño `card_layout`.
* `onBindViewHolder`: Asigna los datos (texto e imágenes) a las vistas correspondientes según la posición.
* `getItemCount`: Retorna la cantidad de elementos.


* **Datos:** En este ejemplo, se usan arreglos simples de Strings e imágenes (`R.drawable...`) definidos dentro del adaptador para poblar la lista.


4. **Implementación en `MainActivity.kt`:**
* Se oculta la *ActionBar* por defecto (`supportActionBar?.hide()`).
* Se inicializa el RecyclerView buscando su ID.
* **LayoutManager:** Se asigna un `LinearLayoutManager` para que la lista se muestre verticalmente.
* **Adapter:** Se instancia y asigna el `CustomAdapter` creado anteriormente.



### Resultado Final

Al ejecutar la aplicación, se visualiza una lista desplazable de tarjetas (Cards) con imágenes y texto, demostrando una implementación limpia y moderna de listas en Android.

... [CÓMO INSTALAR NVM EN MACOS CHIP M1 Y M2 FÁCIL Y RÁPIDO](https://www.youtube.com/watch?v=vYn679OksR0) ...
Este video es relevante si, además de Android, estás buscando configurar tu entorno de desarrollo en Mac (M1/M2) utilizando NVM, un paso común para desarrolladores que trabajan con múltiples tecnologías.