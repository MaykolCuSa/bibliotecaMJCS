# Ejecutar inteligencia artificial gratis y localmente en tu PC

Guía completa para ejecutar modelos de IA en tu ordenador sin depender de servicios en la nube, manteniendo privacidad total y sin pagar suscripciones.

## Ventajas de ejecutar IA localmente

### Privacidad y seguridad
- Tus datos nunca salen de tu ordenador
- No se envía información a servidores de terceros
- Ideal para documentos sensibles o empresariales
- Control total sobre la información procesada

### Independencia
- No requiere conexión a internet
- Sin límites de uso o cuotas mensuales
- No dependes de servicios externos que puedan cambiar precios
- Funciona aunque los servicios cloud estén caídos

### Rendimiento
- Aprovecha la potencia de tu tarjeta gráfica (GPU)
- Respuestas inmediatas sin latencia de red
- Personalización de modelos según tus necesidades

---

## 1. LM Studio: Modelos de lenguaje local

### ¿Qué es?

LM Studio es una aplicación de escritorio que permite descargar y ejecutar modelos de lenguaje (LLMs) como Llama 3, Phi-3, Gemma o Mistral directamente en tu PC.

### Características principales

- Interfaz de chat similar a ChatGPT
- Biblioteca de modelos preentrenados
- Aceleración por GPU (NVIDIA, AMD, Apple Silicon)
- Servidor local con API compatible con OpenAI
- Soporte para múltiples formatos (GGUF, GGML)

### Instalación

1. Descarga desde [lmstudio.ai](https://lmstudio.ai/)
2. Instala según tu sistema operativo (Windows, macOS, Linux)
3. Ejecuta la aplicación

### Cómo funcionar

**Paso 1: Seleccionar un modelo**

```
Buscar modelo → Filtrar por tamaño → Descargar
```

**Recomendaciones según tu hardware:**

- **8GB RAM**: Modelos pequeños (3B-7B parámetros)
  - Phi-3-mini (3.8B)
  - Gemma-2B
  
- **16GB RAM**: Modelos medianos (7B-13B parámetros)
  - Llama-3-8B
  - Mistral-7B
  
- **32GB+ RAM con GPU potente**: Modelos grandes (13B-70B parámetros)
  - Llama-3-70B
  - Mixtral-8x7B

**Paso 2: Iniciar el servidor local**

```bash
# El servidor se inicia automáticamente en:
http://localhost:1234
```

**Paso 3: Chatear con el modelo**

Interfaz similar a ChatGPT donde puedes:
- Hacer preguntas
- Generar código
- Traducir textos
- Resumir documentos
- Escribir contenido creativo

### Uso de la API local

```javascript
// Ejemplo con Node.js/JavaScript
const response = await fetch('http://localhost:1234/v1/chat/completions', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    model: 'llama-3-8b',
    messages: [
      { role: 'user', content: '¿Cómo funciona la recursión en programación?' }
    ],
    temperature: 0.7,
    max_tokens: 500
  })
});

const data = await response.json();
console.log(data.choices[0].message.content);
```

```python
# Ejemplo con Python
import requests

response = requests.post('http://localhost:1234/v1/chat/completions', 
  json={
    'model': 'llama-3-8b',
    'messages': [
      {'role': 'user', 'content': '¿Cómo funciona la recursión en programación?'}
    ],
    'temperature': 0.7,
    'max_tokens': 500
  }
)

print(response.json()['choices'][0]['message']['content'])
```

---

## 2. AnythingLLM: Chat con tus documentos (RAG)

### ¿Qué es?

AnythingLLM es una aplicación que implementa RAG (Retrieval-Augmented Generation), permitiéndote hacer preguntas sobre tus propios documentos usando IA local.

### Características principales

- Procesamiento de PDFs, Word, TXT, Markdown
- Vectorización de documentos para búsqueda semántica
- Integración con LM Studio
- Múltiples espacios de trabajo (workspaces)
- Historial de conversaciones

### Instalación

1. Descarga desde [useanything.com](https://useanything.com/)
2. Instala la aplicación de escritorio
3. Conecta con LM Studio en la configuración

### Configuración con LM Studio

**Paso 1: Configurar el endpoint**

```
Settings → LLM Provider → Local LM Studio
Base URL: http://localhost:1234
Model: (selecciona el modelo activo en LM Studio)
```

**Paso 2: Configurar embeddings**

```
Settings → Embedding Provider → Local
Modelo recomendado: all-MiniLM-L6-v2
```

### Cómo usar

**1. Crear un workspace**

```
New Workspace → Nombre del proyecto → Create
```

**2. Subir documentos**

```
Upload Documents → Seleccionar archivos → Process
```

Formatos soportados:
- PDF
- DOCX
- TXT
- MD
- CSV
- XLSX

**3. Hacer preguntas**

```
Ejemplo con un paper técnico de 90 páginas:

Usuario: "Resume las conclusiones principales del estudio"
IA: [Respuesta basada en el contenido específico del documento]

Usuario: "¿Qué metodología utilizaron en el experimento?"
IA: [Cita las secciones relevantes del paper]
```

### Casos de uso prácticos

- **Investigación académica**: Analizar papers y artículos científicos
- **Legal**: Buscar cláusulas específicas en contratos
- **Empresarial**: Consultar políticas y documentación interna
- **Educación**: Estudiar materiales de curso extensos
- **Desarrollo**: Documentación técnica de proyectos

---

## 3. Pinokio: Instalador automático de herramientas IA

### ¿Qué es?

Pinokio es un instalador que simplifica la configuración de herramientas complejas de IA que normalmente requieren conocimientos de programación, Python, Git y configuración de entornos.

### Características principales

- Instalación con un clic
- Gestión automática de dependencias
- Navegador de aplicaciones IA
- Actualizaciones automáticas
- Interfaz visual sencilla

### Instalación

1. Descarga desde [pinokio.computer](https://pinokio.computer/)
2. Instala según tu sistema operativo
3. Ejecuta y explora el catálogo

### Herramientas disponibles

#### Generación de imágenes
- **Stable Diffusion WebUI**: Generador de imágenes con IA
- **ComfyUI**: Editor visual de workflows de IA
- **Invoke AI**: Interfaz profesional para generación de imágenes

#### Procesamiento de video
- **Live Portrait**: Animación facial en tiempo real
- **Video Face Swap**: Intercambio de rostros en videos
- **Frame Interpolation**: Aumento de FPS con IA

#### Audio y voz
- **Whisper**: Transcripción de audio a texto
- **TTS (Text-to-Speech)**: Generación de voz
- **RVC (Voice Cloning)**: Clonación de voces

#### Utilidades
- **OCR**: Reconocimiento de texto en imágenes
- **Background Removal**: Eliminación de fondos
- **Image Upscaling**: Mejora de resolución

### Ejemplo: Live Portrait

Herramienta para animar rostros estáticos con tus gestos faciales usando la webcam.

**Instalación:**
```
Pinokio → Search "Live Portrait" → Install
```

**Uso:**
1. Carga una imagen (ejemplo: Mona Lisa)
2. Activa tu webcam
3. Mueve tu cara y observa cómo la imagen replica tus gestos en tiempo real

**Aplicaciones:**
- Animación de retratos históricos
- Creación de avatares animados
- Efectos especiales para videos
- Presentaciones interactivas

---

## 4. Invoke AI: Generación de imágenes local

### ¿Qué es?

Invoke AI es una interfaz profesional para generar imágenes usando Stable Diffusion y otros modelos de difusión localmente.

### Características principales

- Lienzo infinito (infinite canvas)
- Inpainting: rellenar áreas de la imagen
- Outpainting: extender imágenes más allá de sus bordes
- Control de capas
- Historial de generaciones
- Prompt Builder integrado

### Instalación vía Pinokio

```
Pinokio → Search "Invoke" → Install → Launch
```

### Funcionalidades clave

#### 1. Text to Image (Texto a imagen)

```
Prompt: "A serene mountain landscape at sunset, 
         photorealistic, 8k resolution, detailed"
         
Negative Prompt: "blurry, low quality, distorted"

Settings:
- Steps: 30-50
- CFG Scale: 7-12
- Size: 512x512 o 768x768
```

#### 2. Inpainting (Relleno inteligente)

Proceso:
1. Genera una imagen base
2. Selecciona el área a modificar con el pincel
3. Escribe un nuevo prompt para esa área
4. La IA rellena manteniendo coherencia

Ejemplo:
```
Imagen original: Paisaje con cielo despejado
Área seleccionada: Cielo
Nuevo prompt: "Dramatic storm clouds"
Resultado: Mismo paisaje con nubes de tormenta
```

#### 3. Outpainting (Expansión de imagen)

Extiende los bordes de una imagen generando contenido coherente.

Ejemplo:
```
Imagen: Retrato de persona (512x512)
Acción: Expandir a 1024x1024
Resultado: Retrato con fondo extendido coherentemente
```

### Modelos recomendados

- **Realismo**: Realistic Vision, DreamShaper
- **Arte**: Anything V5, PastelMix
- **Arquitectura**: ArchitectureReal Mix
- **Fotografía**: Photon

---

## Requisitos del sistema

### Mínimos (experiencia básica)

- **CPU**: Intel i5 / AMD Ryzen 5 o superior
- **RAM**: 16GB
- **Almacenamiento**: 50GB libres (para modelos)
- **GPU**: Integrada (funcional pero lento)

### Recomendados (experiencia fluida)

- **CPU**: Intel i7 / AMD Ryzen 7 o superior
- **RAM**: 32GB
- **Almacenamiento**: 200GB SSD libres
- **GPU**: NVIDIA RTX 3060 (12GB VRAM) o superior

### Óptimos (rendimiento profesional)

- **CPU**: Intel i9 / AMD Ryzen 9 o Threadripper
- **RAM**: 64GB+
- **Almacenamiento**: 500GB+ NVMe SSD
- **GPU**: NVIDIA RTX 4080/4090 (16-24GB VRAM)

### Compatibilidad de GPU

#### NVIDIA (mejor soporte)
- RTX 40 series (Ada Lovelace): Rendimiento excepcional
- RTX 30 series (Ampere): Excelente
- RTX 20 series (Turing): Bueno
- GTX 16 series: Básico

#### AMD
- RX 7000 series: Soporte creciente con ROCm
- RX 6000 series: Funcional pero limitado

#### Apple Silicon
- M1/M2/M3: Soporte nativo con Metal
- Rendimiento competitivo en modelos pequeños-medianos

---

## Mejores prácticas

### 1. Gestión de almacenamiento

```bash
# Organiza tus modelos por tipo
~/AI/
  ├── models/
  │   ├── llm/          # Modelos de lenguaje
  │   ├── stable-diff/  # Modelos de imagen
  │   └── embeddings/   # Vectores para RAG
  ├── documents/        # Docs para AnythingLLM
  └── outputs/          # Imágenes generadas
```

### 2. Optimización de rendimiento

- Cierra aplicaciones innecesarias antes de ejecutar modelos grandes
- Usa modelos cuantizados (Q4, Q5) para ahorrar VRAM
- Ajusta el tamaño de lote (batch size) según tu hardware
- Monitorea el uso de VRAM con `nvidia-smi` (NVIDIA)

```bash
# Monitorear GPU en tiempo real
watch -n 1 nvidia-smi
```

### 3. Selección de modelos

**Para chat general:**
- Llama-3-8B: Balance perfecto
- Mistral-7B: Excelente en código
- Gemma-7B: Rápido y eficiente

**Para código:**
- CodeLlama-13B
- Phind-CodeLlama-34B
- DeepSeek-Coder

**Para tareas específicas:**
- Phi-3-mini: Respuestas rápidas
- Mixtral-8x7B: Razonamiento complejo

---

## Conclusión

Ejecutar IA localmente te proporciona:

✅ **Control total**: "Not your weights, not your AI"  
✅ **Privacidad**: Datos que nunca salen de tu PC  
✅ **Autonomía**: Sin depender de servicios cloud  
✅ **Gratuito**: Sin suscripciones mensuales  
✅ **Rendimiento**: Aprovecha tu hardware  

Con herramientas como LM Studio, AnythingLLM, Pinokio e Invoke AI, cualquier persona puede acceder a tecnología de IA avanzada sin necesidad de conocimientos técnicos profundos.

---

**Fecha:** 08-2024  
**Referencia:** [IA GRATIS en tu PC - Guía completa](http://www.youtube.com/watch?v=Ye7cERMKZDY)