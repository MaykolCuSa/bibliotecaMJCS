# Cómo instalar modelos de IA de código abierto en tu PC y Visual Studio Code con Ollama

Guía completa para instalar y ejecutar modelos de inteligencia artificial open source localmente usando Ollama, con integración directa en Visual Studio Code para programar con asistencia de IA sin costos.

## ¿Qué es Ollama?

Ollama es una herramienta que facilita la ejecución de modelos de lenguaje grandes (LLMs) de código abierto en tu ordenador local. Similar a Docker pero para modelos de IA, permite descargar, ejecutar y gestionar múltiples modelos con comandos simples.

### Ventajas de usar Ollama

- **Privacidad total**: Tus datos y código nunca salen de tu máquina
- **Sin costos recurrentes**: No pagas suscripciones mensuales
- **Independencia**: Funciona sin conexión a internet
- **Múltiples modelos**: Soporta Llama, Mistral, CodeLlama, y más
- **Fácil de usar**: Interfaz de línea de comandos simple
- **Integración con IDEs**: Compatible con VS Code, Cursor, Continue

---

## Instalación de Ollama

### Requisitos del sistema

**Mínimos:**
- **RAM**: 8GB (modelos pequeños 7B)
- **Almacenamiento**: 10GB libres
- **Sistema operativo**: macOS, Linux, Windows (WSL2 o nativo)

**Recomendados:**
- **RAM**: 16-32GB
- **GPU**: NVIDIA con 8GB+ VRAM o Apple Silicon (M1/M2/M3)
- **Almacenamiento**: 50GB+ SSD

### Instalación en diferentes sistemas operativos

#### macOS

```bash
# Método 1: Descarga desde la web oficial
# Visita https://ollama.com/download

# Método 2: Con Homebrew
brew install ollama
```

#### Linux

```bash
# Instalación con curl
curl -fsSL https://ollama.com/install.sh | sh

# Verificar instalación
ollama --version
```

#### Windows

```bash
# Opción 1: Descarga el instalador desde https://ollama.com/download

# Opción 2: Con WSL2 (recomendado para mejor rendimiento)
curl -fsSL https://ollama.com/install.sh | sh
```

### Verificar que Ollama está corriendo

```bash
# Ver si el servicio está activo
ollama list

# Si no está corriendo, iniciarlo manualmente
ollama serve
```

En macOS, el icono de Ollama aparecerá en la barra de menú cuando esté activo.

---

## Descargar y ejecutar modelos

### Explorar modelos disponibles

Ollama soporta múltiples modelos de código abierto:

**Modelos generales:**
- **Llama 3**: Modelo de Meta, excelente para uso general
- **Mistral**: Rápido y eficiente, bueno para programación
- **Gemma**: Modelo de Google, compacto y potente

**Modelos especializados en código:**
- **CodeLlama**: Optimizado para programación
- **DeepSeek Coder**: Especializado en múltiples lenguajes
- **Phind CodeLlama**: Versión mejorada para código

### Descargar y ejecutar GPT-OSS (o cualquier modelo)

#### Opción 1: Interfaz gráfica

1. Abre la aplicación Ollama
2. Busca el modelo deseado (ejemplo: `gpt-oss-20b`)
3. Haz clic en "Run" o "Download"
4. Espera a que se descargue
5. Comienza a chatear

#### Opción 2: Línea de comandos (recomendado)

```bash
# Ejecutar y descargar automáticamente si no existe
ollama run gpt-oss-20b

# Otros modelos populares
ollama run llama3:8b
ollama run mistral:7b
ollama run codellama:13b
ollama run deepseek-coder:6.7b
```

**Variantes de tamaño:**

```bash
# Modelo pequeño (7B parámetros, ~4GB)
ollama run gpt-oss-7b

# Modelo mediano (20B parámetros, ~12GB) - Recomendado
ollama run gpt-oss-20b

# Modelo grande (72B parámetros, ~40GB)
ollama run gpt-oss-72b
```

### Requisitos de memoria según modelo

| Modelo | Parámetros | RAM/VRAM mínima | Recomendada |
|--------|-----------|----------------|-------------|
| 7B | 7 mil millones | 8GB | 16GB |
| 13B | 13 mil millones | 12GB | 20GB |
| 20B | 20 mil millones | 16GB | 24GB |
| 34B | 34 mil millones | 24GB | 32GB |
| 70B+ | 70+ mil millones | 48GB | 64GB+ |

### Comandos básicos de Ollama

```bash
# Listar modelos descargados
ollama list

# Eliminar un modelo
ollama rm gpt-oss-20b

# Ver información de un modelo
ollama show gpt-oss-20b

# Detener el servidor
ollama stop

# Iniciar el servidor
ollama serve

# Actualizar un modelo
ollama pull gpt-oss-20b
```

### Chatear con el modelo

```bash
# Iniciar conversación
ollama run gpt-oss-20b

# Ejemplo de uso
>>> Escribe una función en Python que calcule el factorial
def factorial(n):
    if n == 0 or n == 1:
        return 1
    return n * factorial(n - 1)

# Ejemplo: Explicar código
>>> Explica qué hace este código: [pega tu código aquí]

# Salir del chat
>>> /bye
```

---

## Integración con Visual Studio Code

### Método 1: Con GitHub Copilot (si ya tienes suscripción)

GitHub Copilot permite usar modelos personalizados desde versiones recientes.

#### Configuración

1. Abre Visual Studio Code
2. Ve a **Configuración** (Cmd/Ctrl + ,)
3. Busca "Copilot Model"
4. Selecciona "Manage Models"
5. Elige **Ollama** como proveedor
6. Selecciona el modelo (`gpt-oss-20b`)

#### Uso

```javascript
// Ejemplo: Pedir a Copilot que genere código
// Escribe un comentario y presiona Tab
// Generar función para validar email

// Copilot generará automáticamente:
function validarEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}
```

### Método 2: Con Continue (extensión gratuita)

Continue es una extensión gratuita y open source que funciona con Ollama.

#### Instalación

1. Abre VS Code
2. Ve a Extensions (Cmd/Ctrl + Shift + X)
3. Busca "Continue"
4. Instala la extensión

#### Configuración

```json
// Configuración de Continue (~/.continue/config.json)
{
  "models": [
    {
      "title": "GPT-OSS 20B",
      "provider": "ollama",
      "model": "gpt-oss-20b",
      "apiBase": "http://localhost:11434"
    }
  ],
  "tabAutocompleteModel": {
    "title": "DeepSeek Coder",
    "provider": "ollama",
    "model": "deepseek-coder:6.7b"
  }
}
```

#### Uso de Continue

**Comando de Chat (Cmd/Ctrl + L):**

```
# Pedir explicación de código seleccionado
Cmd/Ctrl + L → "Explica qué hace este código"

# Refactorizar código
Selecciona código → Cmd/Ctrl + L → "Refactoriza esto usando async/await"

# Generar tests
Selecciona función → Cmd/Ctrl + L → "Genera tests unitarios para esta función"
```

**Autocompletado inline:**

```javascript
// Simplemente escribe comentarios o empieza a tipear
// Continue sugerirá código automáticamente

// Función para conectar a MongoDB
// Tab para aceptar la sugerencia
```

### Método 3: Con CodeGPT (alternativa)

Otra extensión popular para usar modelos locales.

```bash
# Instalar extensión CodeGPT
# Configurar en Settings → CodeGPT → Provider: Ollama
# Model: gpt-oss-20b
```

---

## Optimización y configuración avanzada

### Aumentar el contexto (Context Length)

El tamaño del contexto determina cuánto código/texto puede "recordar" el modelo.

```bash
# Crear archivo de configuración para un modelo
ollama run gpt-oss-20b

# Dentro del chat, configurar contexto
>>> /set parameter num_ctx 8192

# Valores comunes:
# 2048 - Por defecto
# 4096 - Recomendado para proyectos medianos
# 8192 - Proyectos grandes
# 16384 - Repositorios completos (requiere mucha RAM)
```

### Configuración de temperatura

```bash
# Temperatura baja (0.1-0.5): Respuestas más predecibles y conservadoras
# Temperatura alta (0.8-1.0): Respuestas más creativas y variadas

# Configurar en el chat
>>> /set parameter temperature 0.3
```

### Mejorar el rendimiento

#### Usar GPU

```bash
# Verificar que Ollama detecta tu GPU
ollama run gpt-oss-20b --verbose

# En el output deberías ver:
# Using GPU: NVIDIA RTX 3080
# o
# Using GPU: Apple M2 (Metal)
```

#### Optimizar memoria

```bash
# Liberar modelos no usados de la memoria
ollama stop

# Ejecutar solo un modelo a la vez
# Cerrar aplicaciones que consuman mucha RAM
```

#### Configuración avanzada en Modelfile

```bash
# Crear un Modelfile personalizado
FROM gpt-oss-20b

PARAMETER temperature 0.3
PARAMETER num_ctx 4096
PARAMETER top_p 0.9
PARAMETER top_k 40

# Usar el modelo personalizado
ollama create mi-modelo-optimizado -f Modelfile
ollama run mi-modelo-optimizado
```

---

## Casos de uso prácticos

### 1. Autocompletado de código

```python
# Empieza a escribir una función
def calcular_area_

# El modelo sugiere automáticamente:
def calcular_area_circulo(radio):
    import math
    return math.pi * radio ** 2
```

### 2. Explicar código complejo

```javascript
// Selecciona este código y pregunta "¿Qué hace?"
const memoize = (fn) => {
    const cache = new Map();
    return (...args) => {
        const key = JSON.stringify(args);
        if (cache.has(key)) return cache.get(key);
        const result = fn(...args);
        cache.set(key, result);
        return result;
    };
};

// Respuesta del modelo:
// "Esta función implementa memoización, guardando resultados de 
// funciones costosas en caché para evitar recalcular con los mismos argumentos..."
```

### 3. Refactorización

```python
# Código original
def process_data(data):
    result = []
    for item in data:
        if item > 0:
            result.append(item * 2)
    return result

# Pedir: "Refactoriza usando comprensión de listas"
# Resultado:
def process_data(data):
    return [item * 2 for item in data if item > 0]
```

### 4. Generación de tests

```typescript
// Función original
function sumar(a: number, b: number): number {
    return a + b;
}

// Pedir: "Genera tests con Jest"
// Resultado:
describe('sumar', () => {
    test('suma dos números positivos', () => {
        expect(sumar(2, 3)).toBe(5);
    });
    
    test('suma números negativos', () => {
        expect(sumar(-1, -1)).toBe(-2);
    });
    
    test('suma con cero', () => {
        expect(sumar(5, 0)).toBe(5);
    });
});
```

### 5. Documentación automática

```python
def quick_sort(arr):
    if len(arr) <= 1:
        return arr
    pivot = arr[len(arr) // 2]
    left = [x for x in arr if x < pivot]
    middle = [x for x in arr if x == pivot]
    right = [x for x in arr if x > pivot]
    return quick_sort(left) + middle + quick_sort(right)

# Pedir: "Agrega docstring detallado"
# Resultado:
def quick_sort(arr):
    """
    Implementa el algoritmo de ordenamiento Quick Sort.
    
    Args:
        arr (list): Lista de elementos a ordenar
    
    Returns:
        list: Lista ordenada de menor a mayor
    
    Example:
        >>> quick_sort([3, 6, 8, 10, 1, 2, 1])
        [1, 1, 2, 3, 6, 8, 10]
    
    Time Complexity: O(n log n) promedio, O(n²) peor caso
    Space Complexity: O(log n)
    """
    if len(arr) <= 1:
        return arr
    pivot = arr[len(arr) // 2]
    left = [x for x in arr if x < pivot]
    middle = [x for x in arr if x == pivot]
    right = [x for x in arr if x > pivot]
    return quick_sort(left) + middle + quick_sort(right)
```

---

## Solución de problemas comunes

### Problema: "Ollama no se inicia"

```bash
# Verificar si el puerto está ocupado
lsof -i :11434

# Matar proceso si es necesario
kill -9 <PID>

# Reiniciar Ollama
ollama serve
```

### Problema: "Modelo muy lento"

**Causas y soluciones:**

1. **No usa GPU**: Verificar que Ollama detecta la GPU
2. **Modelo muy grande**: Usar una variante más pequeña
3. **Poca RAM**: Cerrar otras aplicaciones
4. **Contexto muy largo**: Reducir `num_ctx`

```bash
# Verificar uso de recursos
# En macOS/Linux:
htop

# En Windows:
Administrador de Tareas → Rendimiento
```

### Problema: "Error de memoria insuficiente"

```bash
# Usar modelo más pequeño
ollama run gpt-oss-7b

# O cuantizado (usa menos memoria)
ollama run gpt-oss-20b:q4
```

### Problema: "VS Code no detecta Ollama"

1. Verificar que Ollama está corriendo: `ollama list`
2. Reiniciar VS Code
3. Verificar configuración del endpoint: `http://localhost:11434`
4. Revisar firewall/antivirus

---

## Comparación con otros servicios

| Característica | Ollama + Local | GitHub Copilot | ChatGPT Plus |
|----------------|----------------|----------------|--------------|
| **Costo** | Gratis | $10/mes | $20/mes |
| **Privacidad** | Total | Media | Baja |
| **Internet** | No requiere | Sí | Sí |
| **Velocidad** | Depende de tu GPU | Alta | Alta |
| **Contexto** | Configurable | Limitado | Limitado |
| **Personalización** | Total | Baja | Baja |

---

## Recursos adicionales

### Modelos recomendados por caso de uso

**Para código:**
- `codellama:13b`
- `deepseek-coder:6.7b`
- `phind-codellama:34b`

**Para explicaciones:**
- `llama3:8b`
- `mistral:7b`
- `gpt-oss-20b`

**Para documentación:**
- `llama3:8b`
- `mistral:7b`

### Comandos útiles

```bash
# Ejecutar con mayor verbosidad
ollama run gpt-oss-20b --verbose

# Exportar modelo a formato GGUF
ollama export gpt-oss-20b

# Ver logs
tail -f ~/.ollama/logs/server.log

# Limpiar caché
rm -rf ~/.ollama/cache
```

---

## Conclusión

Usar Ollama con Visual Studio Code te permite:

✅ **Programar con asistencia de IA sin costos recurrentes**  
✅ **Mantener privacidad total de tu código**  
✅ **Trabajar sin conexión a internet**  
✅ **Personalizar modelos según tus necesidades**  
✅ **Experimentar con múltiples modelos de código abierto**  

La combinación de Ollama + Continue/Copilot en VS Code ofrece una experiencia similar a GitHub Copilot pero con control total, privacidad y sin costos mensuales.

---

**Fecha:** 01-2025  
**Referencia:** [Instala modelos Open Source de IA en tu PC y VS Code](http://www.youtube.com/watch?v=IJx_G3IjamE)