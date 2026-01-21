# Password Text Field Jetpack Compose

En este tutorial se explica cómo implementar un campo de texto para contraseñas en Android utilizando **Jetpack Compose**, incluyendo la funcionalidad de mostrar/ocultar el texto y la optimización del teclado.

### 1. Estructura Básica del TextField [[00:46](http://www.youtube.com/watch?v=eNAhOqF83Kg&t=46)]

* Se utiliza el componente **`OutlinedTextField`** para el diseño del campo.
* **Gestión de Estado:** Se usa `mutableStateOf` envuelto en un `rememberSaveable`. La diferencia con `remember` es que `rememberSaveable` permite que el valor de la contraseña sobreviva a cambios de configuración, como la rotación de la pantalla [[01:09](http://www.youtube.com/watch?v=eNAhOqF83Kg&t=69)].

### 2. Icono de Visibilidad (Trailing Icon) [[02:49](http://www.youtube.com/watch?v=eNAhOqF83Kg&t=169)]

* Se añade un **`trailingIcon`** (un icono al final del campo) dentro de un `IconButton`.
* Se utiliza una variable booleana (ej: `passwordVisible`) para controlar el estado de visibilidad.
* **Lógica de Iconos:** El icono cambia dinámicamente: si la contraseña es visible, muestra un icono (ej: `visibility`); si está oculta, muestra otro (ej: `visibility_off`) [[04:13](http://www.youtube.com/watch?v=eNAhOqF83Kg&t=253)].

### 3. Transformación Visual [[06:06](http://www.youtube.com/watch?v=eNAhOqF83Kg&t=366)]

* Esta es la parte clave para que el texto se comporte como una contraseña. Se usa la propiedad **`visualTransformation`**.
* Si la visibilidad es falsa, se aplica `PasswordVisualTransformation()`, que sustituye los caracteres por puntos.
* Si la visibilidad es verdadera, se aplica `VisualTransformation.None`, mostrando el texto en claro.

### 4. Opciones del Teclado [[06:46](http://www.youtube.com/watch?v=eNAhOqF83Kg&t=406)]

* Se configuran las **`keyboardOptions`** para definir el `keyboardType` como `KeyboardType.Password`.
* Esto asegura que el teclado numérico o de texto que aparezca sea el adecuado para introducir contraseñas y, en algunos casos, desactiva sugerencias de diccionario para mayor seguridad.

**Resultado:** Un campo de contraseña funcional, seguro y con una buena experiencia de usuario que permite alternar la visibilidad del texto con un solo clic.