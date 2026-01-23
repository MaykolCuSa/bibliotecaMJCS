# Cómo crear un cronómetro en Jetpack Compose

Implementación de un cronómetro funcional con controles de inicio, pausa y reinicio utilizando Jetpack Compose y corrutinas de Kotlin.

## Variables de estado

Para gestionar el cronómetro se utilizan variables de estado que permiten a Compose reaccionar automáticamente a los cambios:

```kotlin
@Composable
fun TimerScreen() {
    var time by remember { mutableStateOf(0L) }
    var isRunning by remember { mutableStateOf(false) }
    var startTime by remember { mutableStateOf(0L) }
    
    // ... resto del código
}
```

**Variables principales:**

- **`time`**: Valor de tipo `Long` que almacena el tiempo transcurrido en milisegundos
- **`isRunning`**: Booleano que indica si el cronómetro está activo o pausado
- **`startTime`**: Almacena el timestamp exacto cuando se inició el cronómetro

## Formateo del tiempo

Función para convertir milisegundos a formato legible **HH:MM:SS**:

```kotlin
fun formatTime(timeInMillis: Long): String {
    val totalSeconds = timeInMillis / 1000
    val hours = totalSeconds / 3600
    val minutes = (totalSeconds % 3600) / 60
    val seconds = totalSeconds % 60
    
    return String.format("%02d:%02d:%02d", hours, minutes, seconds)
}
```

Esta función:
1. Convierte milisegundos a segundos totales
2. Calcula horas dividiendo entre 3600
3. Obtiene minutos del residuo
4. Calcula segundos finales
5. Formatea con ceros a la izquierda (`%02d`)

## Interfaz de usuario

Estructura de la UI con componentes Compose:

```kotlin
@Composable
fun TimerScreen() {
    var time by remember { mutableStateOf(0L) }
    var isRunning by remember { mutableStateOf(false) }
    
    Column(
        modifier = Modifier.fillMaxSize(),
        verticalArrangement = Arrangement.Center,
        horizontalAlignment = Alignment.CenterHorizontally
    ) {
        // Mostrar tiempo formateado
        Text(
            text = formatTime(time),
            fontSize = 48.sp,
            fontWeight = FontWeight.Bold
        )
        
        Spacer(modifier = Modifier.height(32.dp))
        
        // Botones de control
        Row(
            horizontalArrangement = Arrangement.spacedBy(16.dp)
        ) {
            // Botón Start/Pause
            Button(
                onClick = { isRunning = !isRunning }
            ) {
                Text(if (isRunning) "Pause" else "Start")
            }
            
            // Botón Reset
            Button(
                onClick = {
                    time = 0L
                    isRunning = false
                }
            ) {
                Text("Reset")
            }
        }
    }
    
    // Lógica del cronómetro (ver siguiente sección)
}
```

**Componentes principales:**

- **Column**: Organiza elementos verticalmente y los centra
- **Text**: Muestra el tiempo formateado con tamaño y peso personalizados
- **Row**: Contiene los botones alineados horizontalmente
- **Botón Start/Pause**: Cambia su texto dinámicamente según el estado
- **Botón Reset**: Reinicia el cronómetro a 00:00:00

## Lógica del cronómetro con LaunchedEffect

`LaunchedEffect` es fundamental para ejecutar código asíncrono que reacciona a cambios de estado:

```kotlin
@Composable
fun TimerScreen() {
    var time by remember { mutableStateOf(0L) }
    var isRunning by remember { mutableStateOf(false) }
    var startTime by remember { mutableStateOf(0L) }
    
    // UI (código anterior)
    
    // Lógica del cronómetro
    LaunchedEffect(isRunning) {
        if (isRunning) {
            startTime = System.currentTimeMillis() - time
            
            while (isRunning) {
                time = System.currentTimeMillis() - startTime
                delay(10L) // Actualizar cada 10ms para mayor precisión
            }
        }
    }
}
```

**Funcionamiento:**

1. **`LaunchedEffect(isRunning)`**: Se relanza cada vez que cambia `isRunning`
2. **Cuando se presiona Start**:
   - Se guarda el momento inicial ajustado por el tiempo previo
   - Inicia un bucle `while` que se ejecuta mientras `isRunning` sea true
   - Actualiza `time` calculando la diferencia con el tiempo actual
   - `delay(10L)` pausa 10ms entre actualizaciones
3. **Cuando se presiona Pause**: 
   - `isRunning` cambia a false
   - El bucle se detiene, manteniendo el valor actual
4. **Cuando se presiona Reset**:
   - `time` vuelve a 0L
   - `isRunning` se establece en false

## Código completo

```kotlin
import androidx.compose.foundation.layout.*
import androidx.compose.material3.Button
import androidx.compose.material3.Text
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import kotlinx.coroutines.delay

@Composable
fun TimerScreen() {
    var time by remember { mutableStateOf(0L) }
    var isRunning by remember { mutableStateOf(false) }
    var startTime by remember { mutableStateOf(0L) }
    
    Column(
        modifier = Modifier.fillMaxSize(),
        verticalArrangement = Arrangement.Center,
        horizontalAlignment = Alignment.CenterHorizontally
    ) {
        Text(
            text = formatTime(time),
            fontSize = 48.sp,
            fontWeight = FontWeight.Bold
        )
        
        Spacer(modifier = Modifier.height(32.dp))
        
        Row(
            horizontalArrangement = Arrangement.spacedBy(16.dp)
        ) {
            Button(onClick = { isRunning = !isRunning }) {
                Text(if (isRunning) "Pause" else "Start")
            }
            
            Button(
                onClick = {
                    time = 0L
                    isRunning = false
                }
            ) {
                Text("Reset")
            }
        }
    }
    
    LaunchedEffect(isRunning) {
        if (isRunning) {
            startTime = System.currentTimeMillis() - time
            
            while (isRunning) {
                time = System.currentTimeMillis() - startTime
                delay(10L)
            }
        }
    }
}

fun formatTime(timeInMillis: Long): String {
    val totalSeconds = timeInMillis / 1000
    val hours = totalSeconds / 3600
    val minutes = (totalSeconds % 3600) / 60
    val seconds = totalSeconds % 60
    
    return String.format("%02d:%02d:%02d", hours, minutes, seconds)
}
```

## Mejoras opcionales

### Agregar milisegundos

```kotlin
fun formatTimeWithMillis(timeInMillis: Long): String {
    val totalSeconds = timeInMillis / 1000
    val millis = (timeInMillis % 1000) / 10
    val hours = totalSeconds / 3600
    val minutes = (totalSeconds % 3600) / 60
    val seconds = totalSeconds % 60
    
    return String.format("%02d:%02d:%02d.%02d", hours, minutes, seconds, millis)
}
```

### Botones con iconos

```kotlin
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.PlayArrow
import androidx.compose.material.icons.filled.Pause
import androidx.compose.material.icons.filled.Refresh

Button(onClick = { isRunning = !isRunning }) {
    Icon(
        imageVector = if (isRunning) Icons.Default.Pause else Icons.Default.PlayArrow,
        contentDescription = null
    )
    Spacer(modifier = Modifier.width(8.dp))
    Text(if (isRunning) "Pause" else "Start")
}
```

### Añadir botón de vuelta (Lap)

```kotlin
var laps by remember { mutableStateOf(listOf<Long>()) }

Button(
    onClick = {
        if (isRunning) {
            laps = laps + time
        }
    }
) {
    Text("Lap")
}

// Mostrar lista de laps
LazyColumn {
    items(laps.size) { index ->
        Text("Lap ${index + 1}: ${formatTime(laps[index])}")
    }
}
```

---

**Fecha:** 03-2023  
**Referencia:** [How to create a Timer in Jetpack Compose](http://www.youtube.com/watch?v=i19EHAe4y_o)