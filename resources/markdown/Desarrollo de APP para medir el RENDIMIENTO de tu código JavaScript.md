# Desarrollo de aplicación para medir el rendimiento de código JavaScript

Guía completa para crear una aplicación de benchmarking (comparativa de rendimiento) para código JavaScript usando únicamente tecnologías web nativas (Vanilla JavaScript, Web Workers, SVG, CSS moderno). Aprende a medir operaciones por segundo, ejecutar código en hilos separados sin bloquear la UI, crear gráficas animadas, y comparar la eficiencia de diferentes algoritmos directamente en el navegador sin frameworks ni librerías externas.

## Introducción

JSBench es una herramienta de benchmarking que permite comparar el rendimiento de diferentes fragmentos de código JavaScript. Similar a JSPerf, pero construida desde cero con tecnologías web nativas, demostrando el poder del JavaScript puro y las APIs modernas del navegador.

```
🎯 Objetivo del proyecto:

Crear herramienta que permita:
✅ Escribir múltiples casos de prueba
✅ Ejecutar benchmarks sin bloquear UI
✅ Medir operaciones por segundo
✅ Comparar resultados visualmente
✅ Identificar el código más rápido

Stack tecnológico:
📦 Vanilla JavaScript (sin frameworks)
🧵 Web Workers (hilos paralelos)
📊 SVG (gráficas animadas)
🎨 CSS moderno (field-sizing, transitions)
⚡ Performance API
```

**¿Por qué Vanilla JavaScript?**

```
Ventajas de no usar frameworks:

Performance:
- Sin overhead de frameworks
- Tamaño mínimo del bundle
- Carga instantánea

Aprendizaje:
- Entender APIs nativas del navegador
- Dominar el lenguaje base
- Código portable y duradero

Control:
- Sin abstracciones innecesarias
- Debugging directo
- Personalización total
```

## Arquitectura del proyecto

```
proyecto/
├── index.html              (Estructura y UI)
├── styles.css              (Estilos modernos)
├── app.js                  (Lógica principal)
├── worker.js               (Web Worker para benchmarks)
└── chart.js                (Renderizado de gráficas SVG)

Flujo de ejecución:
1. Usuario escribe casos de prueba
2. App envía código al Web Worker
3. Worker ejecuta benchmark (mide ops/s)
4. Worker retorna resultados
5. App renderiza gráfica SVG animada
6. Se muestra el código más rápido
```

## Paso 1: Estructura HTML

```html
<!-- index.html -->
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>JSBench - Comparador de Rendimiento JavaScript</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    
    <header>
        <h1>⚡ JSBench</h1>
        <p>Compara el rendimiento de tu código JavaScript</p>
    </header>

    <main>
        
        <!-- Sección de casos de prueba -->
        <section class="test-cases">
            <h2>Casos de Prueba</h2>
            <p class="subtitle">Escribe diferentes implementaciones para comparar</p>
            
            <div id="cases-container">
                <!-- Los casos se generan dinámicamente -->
            </div>

            <button id="add-case" class="btn-secondary">
                <span>➕</span> Agregar Caso
            </button>
        </section>

        <!-- Configuración del benchmark -->
        <section class="config">
            <h2>Configuración</h2>
            
            <div class="config-group">
                <label for="duration">Duración (segundos):</label>
                <input type="number" id="duration" value="1" min="1" max="10">
            </div>

            <div class="config-group">
                <label for="warmup">Calentamiento (ms):</label>
                <input type="number" id="warmup" value="100" min="0" max="1000">
            </div>

            <button id="run-benchmark" class="btn-primary">
                🚀 Ejecutar Benchmark
            </button>
        </section>

        <!-- Resultados -->
        <section class="results" id="results-section" style="display: none;">
            <h2>Resultados</h2>
            
            <div id="chart-container">
                <!-- Gráfica SVG se genera aquí -->
            </div>

            <div id="stats-container">
                <!-- Estadísticas detalladas -->
            </div>
        </section>

        <!-- Estado de ejecución -->
        <div id="status" class="status hidden">
            <div class="spinner"></div>
            <p id="status-text">Ejecutando benchmark...</p>
        </div>

    </main>

    <footer>
        <p>Construido con Vanilla JavaScript, Web Workers y SVG</p>
    </footer>

    <script src="app.js" type="module"></script>

</body>
</html>
```

## Paso 2: Estilos modernos con CSS

```css
/* styles.css */

/* Variables de color */
:root {
    --primary: #2563eb;
    --secondary: #64748b;
    --success: #10b981;
    --danger: #ef4444;
    --warning: #f59e0b;
    --bg: #0f172a;
    --surface: #1e293b;
    --border: #334155;
    --text: #f1f5f9;
    --text-muted: #94a3b8;
}

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    background: var(--bg);
    color: var(--text);
    line-height: 1.6;
    padding: 20px;
}

/* Header */
header {
    text-align: center;
    margin-bottom: 40px;
}

header h1 {
    font-size: 3rem;
    font-weight: 900;
    background: linear-gradient(135deg, var(--primary), var(--success));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    margin-bottom: 10px;
}

header p {
    color: var(--text-muted);
    font-size: 1.1rem;
}

/* Main container */
main {
    max-width: 1200px;
    margin: 0 auto;
}

/* Sections */
section {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 12px;
    padding: 30px;
    margin-bottom: 30px;
}

section h2 {
    font-size: 1.5rem;
    margin-bottom: 10px;
}

.subtitle {
    color: var(--text-muted);
    margin-bottom: 20px;
}

/* Test Cases */
.test-case {
    background: var(--bg);
    border: 1px solid var(--border);
    border-radius: 8px;
    padding: 20px;
    margin-bottom: 15px;
    position: relative;
}

.test-case-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 15px;
}

.test-case-header input {
    background: transparent;
    border: none;
    border-bottom: 2px solid var(--border);
    color: var(--text);
    font-size: 1.1rem;
    font-weight: 600;
    padding: 5px 0;
    flex: 1;
    transition: border-color 0.3s;
}

.test-case-header input:focus {
    outline: none;
    border-bottom-color: var(--primary);
}

.btn-remove {
    background: transparent;
    border: none;
    color: var(--danger);
    cursor: pointer;
    font-size: 1.2rem;
    padding: 5px 10px;
    transition: transform 0.2s;
}

.btn-remove:hover {
    transform: scale(1.1);
}

/* Textarea con auto-resize moderno */
textarea {
    width: 100%;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 6px;
    color: var(--text);
    font-family: 'Fira Code', 'Consolas', monospace;
    font-size: 0.95rem;
    padding: 15px;
    resize: vertical;
    min-height: 100px;
    transition: border-color 0.3s;
    
    /* CSS moderno para auto-resize */
    field-sizing: content;
}

textarea:focus {
    outline: none;
    border-color: var(--primary);
}

/* Buttons */
button {
    font-family: inherit;
    font-size: 1rem;
    font-weight: 600;
    padding: 12px 24px;
    border-radius: 8px;
    border: none;
    cursor: pointer;
    transition: all 0.3s;
    display: inline-flex;
    align-items: center;
    gap: 8px;
}

.btn-primary {
    background: var(--primary);
    color: white;
}

.btn-primary:hover {
    background: #1d4ed8;
    transform: translateY(-2px);
    box-shadow: 0 10px 25px rgba(37, 99, 235, 0.3);
}

.btn-secondary {
    background: var(--secondary);
    color: white;
}

.btn-secondary:hover {
    background: #475569;
}

button:active {
    transform: translateY(0);
}

button:disabled {
    opacity: 0.5;
    cursor: not-allowed;
}

/* Config */
.config {
    display: flex;
    flex-wrap: wrap;
    gap: 20px;
    align-items: center;
}

.config h2 {
    width: 100%;
}

.config-group {
    display: flex;
    flex-direction: column;
    gap: 8px;
}

.config-group label {
    color: var(--text-muted);
    font-size: 0.9rem;
    font-weight: 500;
}

.config-group input {
    background: var(--bg);
    border: 1px solid var(--border);
    border-radius: 6px;
    color: var(--text);
    padding: 10px;
    width: 150px;
    font-size: 1rem;
}

/* Results */
.results {
    animation: fadeIn 0.5s;
}

#chart-container {
    margin: 30px 0;
}

#stats-container {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 20px;
}

.stat-card {
    background: var(--bg);
    border: 1px solid var(--border);
    border-radius: 8px;
    padding: 20px;
}

.stat-card h3 {
    font-size: 0.9rem;
    color: var(--text-muted);
    margin-bottom: 10px;
    text-transform: uppercase;
    letter-spacing: 0.05em;
}

.stat-card .value {
    font-size: 2rem;
    font-weight: 700;
    color: var(--text);
}

.stat-card .label {
    font-size: 0.85rem;
    color: var(--text-muted);
    margin-top: 5px;
}

/* Status overlay */
.status {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(15, 23, 42, 0.95);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    z-index: 1000;
}

.status.hidden {
    display: none;
}

.spinner {
    width: 50px;
    height: 50px;
    border: 4px solid var(--border);
    border-top-color: var(--primary);
    border-radius: 50%;
    animation: spin 1s linear infinite;
}

@keyframes spin {
    to { transform: rotate(360deg); }
}

@keyframes fadeIn {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
}

/* Footer */
footer {
    text-align: center;
    color: var(--text-muted);
    margin-top: 60px;
    padding: 20px;
}

/* Responsive */
@media (max-width: 768px) {
    header h1 {
        font-size: 2rem;
    }

    section {
        padding: 20px;
    }

    .config {
        flex-direction: column;
        align-items: stretch;
    }

    .config-group input {
        width: 100%;
    }
}
```

## Paso 3: Lógica principal (app.js)

```javascript
// app.js

// Estado de la aplicación
const state = {
    cases: [],
    results: null,
    worker: null
};

// Inicialización
document.addEventListener('DOMContentLoaded', init);

function init() {
    // Agregar casos iniciales
    addCase('Array.find', 'const arr = Array.from({ length: 1000 }, (_, i) => i);\nconst result = arr.find(x => x === 999);');
    addCase('Array.filter', 'const arr = Array.from({ length: 1000 }, (_, i) => i);\nconst result = arr.filter(x => x === 999)[0];');

    // Event listeners
    document.getElementById('add-case').addEventListener('click', () => addCase());
    document.getElementById('run-benchmark').addEventListener('click', runBenchmark);

    // Crear Web Worker
    createWorker();
}

// Agregar caso de prueba
function addCase(name = '', code = '') {
    const id = Date.now();
    const caseData = { id, name: name || `Caso ${state.cases.length + 1}`, code };
    state.cases.push(caseData);

    const container = document.getElementById('cases-container');
    const caseElement = document.createElement('div');
    caseElement.className = 'test-case';
    caseElement.dataset.id = id;
    caseElement.innerHTML = `
        <div class="test-case-header">
            <input 
                type="text" 
                placeholder="Nombre del caso" 
                value="${caseData.name}"
                data-field="name"
            >
            <button class="btn-remove" data-action="remove">✕</button>
        </div>
        <textarea 
            placeholder="Escribe tu código JavaScript aquí..."
            data-field="code"
        >${caseData.code}</textarea>
    `;

    // Event listeners para inputs
    caseElement.querySelector('[data-field="name"]').addEventListener('input', (e) => {
        const caseObj = state.cases.find(c => c.id === id);
        caseObj.name = e.target.value;
    });

    caseElement.querySelector('[data-field="code"]').addEventListener('input', (e) => {
        const caseObj = state.cases.find(c => c.id === id);
        caseObj.code = e.target.value;
    });

    caseElement.querySelector('[data-action="remove"]').addEventListener('click', () => {
        removeCase(id);
    });

    container.appendChild(caseElement);
}

// Eliminar caso
function removeCase(id) {
    state.cases = state.cases.filter(c => c.id !== id);
    document.querySelector(`[data-id="${id}"]`).remove();
}

// Crear Web Worker
function createWorker() {
    if (state.worker) {
        state.worker.terminate();
    }

    const workerCode = `
        // worker.js inline
        self.addEventListener('message', async (event) => {
            const { code, duration, warmup } = event.data;

            try {
                // Fase de calentamiento
                if (warmup > 0) {
                    const warmupEnd = Date.now() + warmup;
                    while (Date.now() < warmupEnd) {
                        eval(code);
                    }
                }

                // Benchmark real
                let operations = 0;
                const start = Date.now();
                const end = start + (duration * 1000);

                while (Date.now() < end) {
                    eval(code);
                    operations++;
                }

                const elapsed = Date.now() - start;
                const opsPerSecond = Math.round((operations / elapsed) * 1000);

                self.postMessage({ 
                    success: true, 
                    operations,
                    opsPerSecond,
                    elapsed
                });

            } catch (error) {
                self.postMessage({ 
                    success: false, 
                    error: error.message 
                });
            }
        });
    `;

    const blob = new Blob([workerCode], { type: 'application/javascript' });
    const workerUrl = URL.createObjectURL(blob);
    state.worker = new Worker(workerUrl);
}

// Ejecutar benchmark
async function runBenchmark() {
    if (state.cases.length === 0) {
        alert('Agrega al menos un caso de prueba');
        return;
    }

    if (state.cases.some(c => !c.code.trim())) {
        alert('Todos los casos deben tener código');
        return;
    }

    const duration = parseInt(document.getElementById('duration').value);
    const warmup = parseInt(document.getElementById('warmup').value);

    // Mostrar estado de carga
    showStatus('Ejecutando benchmarks...');
    document.getElementById('run-benchmark').disabled = true;

    try {
        const results = [];

        // Ejecutar cada caso
        for (let i = 0; i < state.cases.length; i++) {
            const testCase = state.cases[i];
            updateStatus(`Ejecutando: ${testCase.name} (${i + 1}/${state.cases.length})`);

            const result = await runWorker(testCase.code, duration, warmup);
            results.push({
                ...testCase,
                ...result
            });
        }

        state.results = results;
        displayResults(results);

    } catch (error) {
        alert(`Error: ${error.message}`);
    } finally {
        hideStatus();
        document.getElementById('run-benchmark').disabled = false;
    }
}

// Ejecutar código en worker con Promise
function runWorker(code, duration, warmup) {
    // Usar Promise.withResolvers() (API moderna)
    const { promise, resolve, reject } = Promise.withResolvers();

    const handleMessage = (event) => {
        state.worker.removeEventListener('message', handleMessage);
        state.worker.removeEventListener('error', handleError);

        if (event.data.success) {
            resolve(event.data);
        } else {
            reject(new Error(event.data.error));
        }
    };

    const handleError = (error) => {
        state.worker.removeEventListener('message', handleMessage);
        state.worker.removeEventListener('error', handleError);
        reject(error);
    };

    state.worker.addEventListener('message', handleMessage);
    state.worker.addEventListener('error', handleError);

    state.worker.postMessage({ code, duration, warmup });

    return promise;
}

// Polyfill para Promise.withResolvers (si no está disponible)
if (!Promise.withResolvers) {
    Promise.withResolvers = function() {
        let resolve, reject;
        const promise = new Promise((res, rej) => {
            resolve = res;
            reject = rej;
        });
        return { promise, resolve, reject };
    };
}

// Mostrar resultados
function displayResults(results) {
    const resultsSection = document.getElementById('results-section');
    resultsSection.style.display = 'block';

    // Encontrar el más rápido
    const maxOps = Math.max(...results.map(r => r.opsPerSecond));

    // Calcular porcentajes relativos
    const resultsWithPercentage = results.map(r => ({
        ...r,
        percentage: (r.opsPerSecond / maxOps) * 100,
        isFastest: r.opsPerSecond === maxOps
    }));

    // Renderizar gráfica
    renderChart(resultsWithPercentage);

    // Renderizar estadísticas
    renderStats(resultsWithPercentage);

    // Scroll a resultados
    resultsSection.scrollIntoView({ behavior: 'smooth' });
}

// Renderizar gráfica SVG
function renderChart(results) {
    const container = document.getElementById('chart-container');
    const width = container.clientWidth || 800;
    const height = 400;
    const padding = { top: 20, right: 20, bottom: 60, left: 150 };
    const chartWidth = width - padding.left - padding.right;
    const chartHeight = height - padding.top - padding.bottom;

    const svg = `
        <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
            <!-- Fondo -->
            <rect width="${width}" height="${height}" fill="#0f172a" rx="8"/>
            
            <!-- Barras -->
            ${results.map((result, i) => {
                const barHeight = 40;
                const barSpacing = 20;
                const y = padding.top + (i * (barHeight + barSpacing));
                const barWidth = (result.percentage / 100) * chartWidth;
                
                // Color dinámico: verde para el más rápido, gradiente a rojo
                const color = result.isFastest 
                    ? '#10b981' 
                    : `hsl(${result.percentage * 1.2}, 70%, 50%)`;

                return `
                    <!-- Label -->
                    <text 
                        x="${padding.left - 10}" 
                        y="${y + barHeight / 2}" 
                        text-anchor="end" 
                        dominant-baseline="middle"
                        fill="#94a3b8"
                        font-size="14"
                        font-weight="600"
                    >
                        ${result.name}
                    </text>
                    
                    <!-- Barra -->
                    <rect 
                        x="${padding.left}" 
                        y="${y}" 
                        width="${barWidth}" 
                        height="${barHeight}"
                        fill="${color}"
                        rx="4"
                    >
                        <animate 
                            attributeName="width" 
                            from="0" 
                            to="${barWidth}" 
                            dur="0.8s"
                            fill="freeze"
                        />
                    </rect>
                    
                    <!-- Valor -->
                    <text 
                        x="${padding.left + barWidth + 10}" 
                        y="${y + barHeight / 2}"
                        dominant-baseline="middle"
                        fill="#f1f5f9"
                        font-size="14"
                        font-weight="700"
                    >
                        ${result.opsPerSecond.toLocaleString()} ops/s
                    </text>
                    
                    ${result.isFastest ? `
                        <text 
                            x="${padding.left + barWidth + 10}" 
                            y="${y + barHeight / 2 + 20}"
                            dominant-baseline="middle"
                            fill="#10b981"
                            font-size="12"
                            font-weight="600"
                        >
                            ⚡ Más rápido
                        </text>
                    ` : `
                        <text 
                            x="${padding.left + barWidth + 10}" 
                            y="${y + barHeight / 2 + 20}"
                            dominant-baseline="middle"
                            fill="#64748b"
                            font-size="12"
                        >
                            ${result.percentage.toFixed(1)}% del más rápido
                        </text>
                    `}
                `;
            }).join('')}
        </svg>
    `;

    container.innerHTML = svg;
}

// Renderizar estadísticas
function renderStats(results) {
    const container = document.getElementById('stats-container');
    
    const fastest = results.find(r => r.isFastest);
    const slowest = results.reduce((min, r) => 
        r.opsPerSecond < min.opsPerSecond ? r : min
    );
    const totalOps = results.reduce((sum, r) => sum + r.operations, 0);
    const avgOps = Math.round(totalOps / results.length);

    container.innerHTML = `
        <div class="stat-card">
            <h3>🏆 Más Rápido</h3>
            <div class="value">${fastest.name}</div>
            <div class="label">${fastest.opsPerSecond.toLocaleString()} ops/s</div>
        </div>

        <div class="stat-card">
            <h3>🐌 Más Lento</h3>
            <div class="value">${slowest.name}</div>
            <div class="label">${slowest.opsPerSecond.toLocaleString()} ops/s</div>
        </div>

        <div class="stat-card">
            <h3>⚡ Diferencia</h3>
            <div class="value">${((fastest.opsPerSecond / slowest.opsPerSecond).toFixed(2))}x</div>
            <div class="label">El más rápido es ${((fastest.opsPerSecond / slowest.opsPerSecond).toFixed(1))}x más rápido</div>
        </div>

        <div class="stat-card">
            <h3>📊 Promedio</h3>
            <div class="value">${avgOps.toLocaleString()}</div>
            <div class="label">ops/s</div>
        </div>
    `;
}

// Utilidades de status
function showStatus(text) {
    document.getElementById('status').classList.remove('hidden');
    document.getElementById('status-text').textContent = text;
}

function updateStatus(text) {
    document.getElementById('status-text').textContent = text;
}

function hideStatus() {
    document.getElementById('status').classList.add('hidden');
}
```

## Ejemplos de casos de prueba

### Ejemplo 1: Array.find vs Array.filter

```javascript
// Caso 1: Array.find
const arr = Array.from({ length: 10000 }, (_, i) => i);
const result = arr.find(x => x === 9999);

// Caso 2: Array.filter
const arr = Array.from({ length: 10000 }, (_, i) => i);
const result = arr.filter(x => x === 9999)[0];

// Caso 3: for loop
const arr = Array.from({ length: 10000 }, (_, i) => i);
let result;
for (let i = 0; i < arr.length; i++) {
    if (arr[i] === 9999) {
        result = arr[i];
        break;
    }
}

// Resultado esperado: for loop > find > filter
```

### Ejemplo 2: String concatenation

```javascript
// Caso 1: Template literals
let str = '';
for (let i = 0; i < 1000; i++) {
    str = `${str}${i}`;
}

// Caso 2: Operador +
let str = '';
for (let i = 0; i < 1000; i++) {
    str = str + i;
}

// Caso 3: Array.join
const arr = [];
for (let i = 0; i < 1000; i++) {
    arr.push(i);
}
const str = arr.join('');

// Resultado esperado: Array.join >> template literals ≈ operador +
```

### Ejemplo 3: Object property access

```javascript
// Caso 1: Dot notation
const obj = { a: 1, b: 2, c: 3 };
for (let i = 0; i < 10000; i++) {
    const x = obj.a;
}

// Caso 2: Bracket notation
const obj = { a: 1, b: 2, c: 3 };
for (let i = 0; i < 10000; i++) {
    const x = obj['a'];
}

// Caso 3: Destructuring
const obj = { a: 1, b: 2, c: 3 };
for (let i = 0; i < 10000; i++) {
    const { a } = obj;
}

// Resultado esperado: dot ≈ bracket > destructuring
```

### Ejemplo 4: Array methods

```javascript
// Caso 1: forEach
const arr = Array.from({ length: 1000 }, (_, i) => i);
let sum = 0;
arr.forEach(x => sum += x);

// Caso 2: for...of
const arr = Array.from({ length: 1000 }, (_, i) => i);
let sum = 0;
for (const x of arr) {
    sum += x;
}

// Caso 3: for loop tradicional
const arr = Array.from({ length: 1000 }, (_, i) => i);
let sum = 0;
for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
}

// Caso 4: reduce
const arr = Array.from({ length: 1000 }, (_, i) => i);
const sum = arr.reduce((acc, x) => acc + x, 0);

// Resultado esperado: for loop > for...of > forEach > reduce
```

## Web Workers explicados

### ¿Qué son los Web Workers?

```
Web Workers:
- Hilos de ejecución paralelos al main thread
- Ejecutan JavaScript en background
- NO bloquean la UI
- NO tienen acceso al DOM
- Comunicación por mensajes (postMessage)

Casos de uso:
✅ Cálculos intensivos
✅ Procesamiento de datos
✅ Benchmarking
✅ Encriptación
✅ Procesamiento de imágenes
✅ Parseo de archivos grandes

Main Thread:
- Maneja la UI
- Event listeners
- Rendering
- Debe permanecer responsive
```

### Comunicación con Workers

```javascript
// Crear worker
const worker = new Worker('worker.js');

// Enviar mensaje
worker.postMessage({ 
    action: 'calculate', 
    data: [1, 2, 3] 
});

// Recibir mensaje
worker.addEventListener('message', (event) => {
    console.log('Resultado:', event.data);
});

// Manejo de errores
worker.addEventListener('error', (error) => {
    console.error('Error en worker:', error);
});

// Terminar worker
worker.terminate();
```

### Worker inline con Blob

```javascript
// Crear worker desde string (sin archivo separado)
const workerCode = `
    self.addEventListener('message', (e) => {
        const result = e.data * 2;
        self.postMessage(result);
    });
`;

const blob = new Blob([workerCode], { type: 'application/javascript' });
const workerUrl = URL.createObjectURL(blob);
const worker = new Worker(workerUrl);

// Usar worker
worker.postMessage(5);
worker.addEventListener('message', (e) => {
    console.log(e.data); // 10
});

// Limpiar URL
URL.revokeObjectURL(workerUrl);
```

## Performance API

### Medir tiempo de ejecución

```javascript
// performance.now() - Alta precisión
const start = performance.now();

// Código a medir
for (let i = 0; i < 1000000; i++) {
    Math.sqrt(i);
}

const end = performance.now();
console.log(`Tiempo: ${end - start}ms`);

// Performance marks y measures
performance.mark('inicio');

// Código...

performance.mark('fin');
performance.measure('operacion', 'inicio', 'fin');

const measure = performance.getEntriesByName('operacion')[0];
console.log(`Duración: ${measure.duration}ms`);
```

### Calcular operaciones por segundo

```javascript
function benchmark(fn, duration = 1000) {
    let operations = 0;
    const start = Date.now();
    const end = start + duration;

    while (Date.now() < end) {
        fn();
        operations++;
    }

    const elapsed = Date.now() - start;
    const opsPerSecond = Math.round((operations / elapsed) * 1000);

    return {
        operations,
        elapsed,
        opsPerSecond
    };
}

// Uso
const result = benchmark(() => {
    Math.random() * Math.random();
}, 2000);

console.log(`${result.opsPerSecond.toLocaleString()} ops/s`);
```

## CSS Moderno: field-sizing

### Auto-resize de textarea

```css
/* CSS moderno - No JavaScript necesario */
textarea {
    field-sizing: content;
    min-height: 100px;
    max-height: 500px;
}

/* 
field-sizing: content
- Auto-ajusta altura según contenido
- Respeta min-height y max-height
- Sin JavaScript
- Experimental (Chrome 123+)
*/

/* Fallback para navegadores antiguos */
@supports not (field-sizing: content) {
    textarea {
        resize: vertical;
    }
}
```

### Alternativa con JavaScript

```javascript
// Para navegadores sin soporte de field-sizing
function autoResize(textarea) {
    textarea.style.height = 'auto';
    textarea.style.height = textarea.scrollHeight + 'px';
}

document.querySelectorAll('textarea').forEach(textarea => {
    textarea.addEventListener('input', () => autoResize(textarea));
    autoResize(textarea); // Inicial
});
```

## Mejores prácticas

### 1. Evitar eval() en producción

```javascript
// ❌ eval() - Riesgo de seguridad
eval(userCode);

// ✅ Function constructor (más seguro)
const fn = new Function(userCode);
fn();

// ✅ Web Worker (aislado)
// El código del usuario se ejecuta en worker separado
// No tiene acceso al DOM ni al contexto principal
```

### 2. Warmup antes de benchmark

```javascript
// Calentamiento para estabilizar JIT
function warmup(fn, duration = 100) {
    const end = Date.now() + duration;
    while (Date.now() < end) {
        fn();
    }
}

// Uso
warmup(testFunction, 100);  // 100ms de warmup
const result = benchmark(testFunction, 1000);
```

### 3. Multiple runs para precisión

```javascript
async function benchmarkMultiple(fn, runs = 5, duration = 1000) {
    const results = [];

    for (let i = 0; i < runs; i++) {
        await new Promise(resolve => setTimeout(resolve, 100)); // Pausa entre runs
        const result = benchmark(fn, duration);
        results.push(result.opsPerSecond);
    }

    // Calcular estadísticas
    const avg = results.reduce((a, b) => a + b) / results.length;
    const sorted = results.sort((a, b) => a - b);
    const median = sorted[Math.floor(sorted.length / 2)];
    const min = Math.min(...results);
    const max = Math.max(...results);

    return { avg, median, min, max, results };
}
```

### 4. Garbage collection awareness

```javascript
// Forzar GC antes de benchmark (solo en dev con --expose-gc)
if (global.gc) {
    global.gc();
}

// Evitar crear objetos innecesarios en el benchmark
// ❌ Malo
for (let i = 0; i < 1000; i++) {
    const obj = { value: i };  // Crea objetos en cada iteración
    process(obj.value);
}

// ✅ Bueno
let value;
for (let i = 0; i < 1000; i++) {
    value = i;
    process(value);
}
```

## Troubleshooting

### Problema 1: Worker no funciona

```
Error: Worker is not defined

Solución 1: Verificar soporte
if (typeof Worker !== 'undefined') {
    const worker = new Worker('worker.js');
} else {
    console.error('Web Workers no soportados');
}

Solución 2: CORS con archivos locales
// Usar blob URLs en lugar de archivos
const blob = new Blob([workerCode], { type: 'application/javascript' });
const url = URL.createObjectURL(blob);
const worker = new Worker(url);
```

### Problema 2: eval() bloqueado por CSP

```
Error: Refused to evaluate a string as JavaScript

Solución: Configurar Content Security Policy
<meta http-equiv="Content-Security-Policy" 
      content="default-src 'self'; script-src 'self' 'unsafe-eval';">

⚠️ Solo en desarrollo/herramientas internas
```

### Problema 3: Resultados inconsistentes

```
Síntoma: Los números varían mucho entre ejecuciones

Soluciones:
1. Aumentar duración del benchmark (más tiempo = más estable)
2. Agregar warmup (estabiliza JIT)
3. Hacer múltiples runs y promediar
4. Cerrar otras aplicaciones (reduce variabilidad)
5. Usar modo headless para testing automatizado
```

### Problema 4: field-sizing no funciona

```
Síntoma: Textarea no auto-ajusta

Solución: Verificar soporte y fallback
@supports (field-sizing: content) {
    textarea {
        field-sizing: content;
    }
}

@supports not (field-sizing: content) {
    /* JavaScript fallback */
    textarea {
        resize: vertical;
    }
}
```

## Extensiones posibles

### 1. Exportar resultados

```javascript
function exportResults(results, format = 'json') {
    if (format === 'json') {
        const json = JSON.stringify(results, null, 2);
        downloadFile('benchmark-results.json', json, 'application/json');
    } else if (format === 'csv') {
        const csv = [
            ['Nombre', 'Operaciones', 'Ops/segundo', 'Tiempo (ms)'].join(','),
            ...results.map(r => [r.name, r.operations, r.opsPerSecond, r.elapsed].join(','))
        ].join('\n');
        downloadFile('benchmark-results.csv', csv, 'text/csv');
    }
}

function downloadFile(filename, content, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
}
```

### 2. Compartir benchmarks

```javascript
function shareUrl(cases) {
    const data = btoa(JSON.stringify(cases));
    const url = `${window.location.origin}${window.location.pathname}?data=${data}`;
    return url;
}

// Cargar desde URL
const urlParams = new URLSearchParams(window.location.search);
const data = urlParams.get('data');
if (data) {
    const cases = JSON.parse(atob(data));
    cases.forEach(c => addCase(c.name, c.code));
}
```

### 3. Comparar con baseline

```javascript
const baselines = {
    'Array.find': 50000000,  // ops/s esperadas
    'Array.filter': 30000000
};

function compareWithBaseline(results) {
    return results.map(r => ({
        ...r,
        baseline: baselines[r.name],
        vsBaseline: baselines[r.name] 
            ? ((r.opsPerSecond / baselines[r.name]) * 100).toFixed(1) + '%'
            : 'N/A'
    }));
}
```

## Recursos adicionales

```
📚 Documentación:

Web Workers:
https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API

Performance API:
https://developer.mozilla.org/en-US/docs/Web/API/Performance

SVG:
https://developer.mozilla.org/en-US/docs/Web/SVG

🛠️ Herramientas similares:

JSPerf: https://jsperf.app/
Benchmark.js: https://benchmarkjs.com/
Performance.now(): https://web.dev/custom-metrics/

📖 Lecturas recomendadas:

- JavaScript Performance Best Practices
- Understanding the V8 JavaScript Engine
- Web Workers Deep Dive
- CSS field-sizing specification
```

## Conclusión

Has aprendido a crear una aplicación completa de benchmarking con tecnologías web nativas:

**✅ Fundamentos implementados:**
- Vanilla JavaScript sin frameworks
- Web Workers para ejecución paralela
- SVG para gráficas animadas
- CSS moderno con field-sizing
- Performance API para mediciones precisas

**✅ Conceptos avanzados:**
- Comunicación con Workers por mensajes
- Promise.withResolvers() para async
- Cálculo de operaciones por segundo
- Visualización dinámica de resultados
- eval() para ejecución de código dinámico

**✅ Habilidades adquiridas:**
- Benchmarking de código JavaScript
- Comparación de algoritmos
- Optimización de rendimiento
- Uso de APIs modernas del navegador
- Creación de gráficas sin librerías

**✅ Próximos pasos:**
1. Agregar más tipos de gráficas (líneas, radar)
2. Implementar comparación con baselines
3. Guardar historial de benchmarks
4. Exportar resultados en múltiples formatos
5. Agregar suite de tests predefinidos
6. Implementar modo headless para CI/CD

Esta herramienta te permite medir y optimizar el rendimiento de tu código JavaScript de forma profesional, entendiendo qué algoritmos y técnicas son más eficientes para cada caso de uso.

---

**Fecha:** 03-2024
**Referencia:** [Desarrollo de aplicación para medir el rendimiento de código JavaScript](https://www.youtube.com/watch?v=VuOcLnzhbDw)