# Guía completa de JavaScript moderno: fundamentos, ES6+, asincronía, DOM y mejores prácticas

Guía exhaustiva de JavaScript moderno que cubre desde conceptos fundamentales hasta características avanzadas de ES6+, incluyendo closures, promesas, async/await, manipulación del DOM, programación funcional, patrones de diseño y mejores prácticas para desarrollo profesional.

## Introducción

JavaScript es el lenguaje de programación fundamental para el desarrollo web moderno. Es el único lenguaje que funciona nativamente en todos los navegadores y se ha expandido al backend con Node.js, desarrollo móvil con React Native, y aplicaciones de escritorio con Electron.

**Historia de JavaScript:**
- 1995: Creado por Brendan Eich en Netscape
- 1997: ECMAScript 1 (estándar oficial)
- 2009: ECMAScript 5 (strict mode, JSON)
- 2015: ECMAScript 6/ES2015 (revolución: let/const, arrow functions, promises, classes)
- 2016+: Actualizaciones anuales (ES2016, ES2017, etc.)

**Características principales:**
- Lenguaje interpretado y dinámico
- Basado en prototipos (no clases tradicionales)
- First-class functions (funciones como valores)
- Event-driven (programación basada en eventos)
- Single-threaded con event loop
- Tipado débil y dinámico

---

## Fundamentos del lenguaje

### Variables y tipos de datos

**Declaración de variables:**

```javascript
// var (evitar - scope funcional, hoisting)
var nombre = "Juan";

// let (preferir - scope de bloque, reasignable)
let edad = 25;
edad = 26; // OK

// const (preferir - scope de bloque, no reasignable)
const PI = 3.14159;
// PI = 3.14; // Error: Assignment to constant variable

// Múltiples declaraciones
let x = 1, y = 2, z = 3;

// Desestructuración
const [a, b] = [1, 2];
const { nombre: userName, edad: userAge } = { nombre: "Ana", edad: 30 };
```

**Tipos de datos primitivos:**

```javascript
// Number (enteros y decimales)
const entero = 42;
const decimal = 3.14;
const negativo = -10;
const infinito = Infinity;
const noNumero = NaN;

// String
const simple = 'Hola';
const doble = "Mundo";
const template = `Hola ${nombre}`;
const multilinea = `
    Esta es una cadena
    de múltiples líneas
`;

// Boolean
const verdadero = true;
const falso = false;

// Undefined (declarado pero sin valor)
let sinValor;
console.log(sinValor); // undefined

// Null (ausencia intencional de valor)
const vacio = null;

// Symbol (valor único e inmutable)
const id = Symbol('id');

// BigInt (números enteros muy grandes)
const numeroGrande = 9007199254740991n;
```

**Tipos complejos:**

```javascript
// Object
const persona = {
    nombre: "Juan",
    edad: 30,
    saludar() {
        return `Hola, soy ${this.nombre}`;
    }
};

// Array
const numeros = [1, 2, 3, 4, 5];
const mixto = [1, "dos", true, { id: 1 }, [1, 2]];

// Function
function sumar(a, b) {
    return a + b;
}

// Date
const ahora = new Date();
const fecha = new Date('2024-01-15');

// RegExp
const patron = /[a-z]+/gi;
const regex = new RegExp('[0-9]+', 'g');

// Map y Set
const mapa = new Map();
mapa.set('clave', 'valor');

const conjunto = new Set([1, 2, 3, 2, 1]); // [1, 2, 3]
```

### Operadores

```javascript
// Aritméticos
let suma = 5 + 3;        // 8
let resta = 5 - 3;       // 2
let mult = 5 * 3;        // 15
let div = 5 / 3;         // 1.666...
let modulo = 5 % 3;      // 2
let potencia = 5 ** 3;   // 125
let incremento = ++x;
let decremento = --y;

// Comparación
5 == "5"    // true (igualdad débil)
5 === "5"   // false (igualdad estricta)
5 != "5"    // false
5 !== "5"   // true
5 > 3       // true
5 >= 5      // true
5 < 10      // true

// Lógicos
true && false   // false (AND)
true || false   // true (OR)
!true          // false (NOT)

// Operador ternario
const resultado = edad >= 18 ? "Mayor" : "Menor";

// Nullish coalescing (??)
const valor = null ?? "Por defecto"; // "Por defecto"
const numero = 0 ?? "Por defecto";   // 0

// Optional chaining (?.)
const ciudad = persona?.direccion?.ciudad;

// Operadores de asignación
let n = 5;
n += 3;  // n = n + 3
n -= 2;  // n = n - 2
n *= 4;  // n = n * 4
n /= 2;  // n = n / 2
n ??= 10; // n = n ?? 10
```

---

## Funciones

### Declaración de funciones

```javascript
// Function declaration (hoisting)
function sumar(a, b) {
    return a + b;
}

// Function expression
const restar = function(a, b) {
    return a - b;
};

// Arrow function
const multiplicar = (a, b) => a * b;

const dividir = (a, b) => {
    if (b === 0) throw new Error('División por cero');
    return a / b;
};

// Arrow function con un parámetro (paréntesis opcional)
const cuadrado = x => x * x;

// IIFE (Immediately Invoked Function Expression)
(function() {
    console.log('Ejecutada inmediatamente');
})();

// Named function expression
const factorial = function fact(n) {
    return n <= 1 ? 1 : n * fact(n - 1);
};
```

### Parámetros y argumentos

```javascript
// Parámetros por defecto
function saludar(nombre = "Invitado") {
    return `Hola, ${nombre}`;
}

// Rest parameters
function sumarTodos(...numeros) {
    return numeros.reduce((acc, num) => acc + num, 0);
}
console.log(sumarTodos(1, 2, 3, 4, 5)); // 15

// Spread operator
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const combinado = [...arr1, ...arr2];

const obj1 = { a: 1, b: 2 };
const obj2 = { c: 3, ...obj1 }; // { c: 3, a: 1, b: 2 }

// Desestructuración de parámetros
function crearUsuario({ nombre, edad, email = "sin@email.com" }) {
    return { nombre, edad, email };
}
crearUsuario({ nombre: "Ana", edad: 25 });
```

### Closures

Los closures son funciones que tienen acceso al ámbito de una función externa, incluso después de que la función externa haya terminado de ejecutarse. Son fundamentales para encapsulación y privacidad de datos.

```javascript
// Closure básico
function crearContador() {
    let contador = 0; // Variable privada
    
    return {
        incrementar() {
            return ++contador;
        },
        decrementar() {
            return --contador;
        },
        obtener() {
            return contador;
        }
    };
}

const miContador = crearContador();
console.log(miContador.incrementar()); // 1
console.log(miContador.incrementar()); // 2
console.log(miContador.obtener());     // 2
// console.log(miContador.contador); // undefined (privado)

// Factory pattern con closures
function crearCalculadora() {
    let resultado = 0;
    
    return {
        sumar(n) {
            resultado += n;
            return this;
        },
        restar(n) {
            resultado -= n;
            return this;
        },
        multiplicar(n) {
            resultado *= n;
            return this;
        },
        resultado() {
            return resultado;
        }
    };
}

const calc = crearCalculadora();
const valor = calc.sumar(10).multiplicar(2).restar(5).resultado(); // 15

// Closure con setTimeout
function mostrarMensajes() {
    for (let i = 1; i <= 3; i++) {
        setTimeout(() => {
            console.log(`Mensaje ${i}`);
        }, i * 1000);
    }
}
```

### Callbacks

```javascript
// Callback básico
function procesarArray(array, callback) {
    const resultado = [];
    for (let item of array) {
        resultado.push(callback(item));
    }
    return resultado;
}

const numeros = [1, 2, 3, 4, 5];
const cuadrados = procesarArray(numeros, n => n * n);
console.log(cuadrados); // [1, 4, 9, 16, 25]

// Callbacks en eventos
document.getElementById('btn').addEventListener('click', function(event) {
    console.log('Botón clickeado', event);
});

// Error-first callbacks (patrón Node.js)
function leerArchivo(ruta, callback) {
    if (error) {
        callback(error, null);
    } else {
        callback(null, datos);
    }
}
```

---

## Programación asíncrona

### Callbacks (callback hell)

```javascript
// Problema: Callback Hell (Pyramid of Doom)
obtenerUsuario(userId, (error, usuario) => {
    if (error) {
        console.error(error);
    } else {
        obtenerPedidos(usuario.id, (error, pedidos) => {
            if (error) {
                console.error(error);
            } else {
                obtenerDetalles(pedidos[0].id, (error, detalles) => {
                    if (error) {
                        console.error(error);
                    } else {
                        console.log(detalles);
                    }
                });
            }
        });
    }
});
```

### Promises

Las promesas representan el resultado eventual de una operación asíncrona.

```javascript
// Crear una promesa
const promesa = new Promise((resolve, reject) => {
    const exito = true;
    
    setTimeout(() => {
        if (exito) {
            resolve({ data: "Datos obtenidos" });
        } else {
            reject(new Error("Falló la operación"));
        }
    }, 1000);
});

// Consumir promesa
promesa
    .then(resultado => {
        console.log(resultado.data);
        return "Procesado";
    })
    .then(mensaje => {
        console.log(mensaje);
    })
    .catch(error => {
        console.error("Error:", error.message);
    })
    .finally(() => {
        console.log("Operación completada");
    });

// Encadenar promesas
function obtenerUsuario(id) {
    return fetch(`/api/usuarios/${id}`)
        .then(response => response.json());
}

function obtenerPedidos(userId) {
    return fetch(`/api/pedidos?userId=${userId}`)
        .then(response => response.json());
}

obtenerUsuario(1)
    .then(usuario => obtenerPedidos(usuario.id))
    .then(pedidos => console.log(pedidos))
    .catch(error => console.error(error));

// Promise.all (ejecutar en paralelo)
Promise.all([
    fetch('/api/usuarios'),
    fetch('/api/productos'),
    fetch('/api/categorias')
])
    .then(responses => Promise.all(responses.map(r => r.json())))
    .then(([usuarios, productos, categorias]) => {
        console.log({ usuarios, productos, categorias });
    });

// Promise.race (primera en completarse)
Promise.race([
    fetch('/api/fast'),
    fetch('/api/slow')
])
    .then(response => response.json())
    .then(data => console.log(data));

// Promise.allSettled (esperar todas, incluso si fallan)
Promise.allSettled([
    Promise.resolve(1),
    Promise.reject('Error'),
    Promise.resolve(3)
])
    .then(results => console.log(results));
    // [
    //   { status: 'fulfilled', value: 1 },
    //   { status: 'rejected', reason: 'Error' },
    //   { status: 'fulfilled', value: 3 }
    // ]

// Promise.any (primera en resolverse exitosamente)
Promise.any([
    Promise.reject('Error 1'),
    Promise.resolve('Éxito'),
    Promise.reject('Error 2')
])
    .then(resultado => console.log(resultado)); // 'Éxito'
```

### Async/Await

Sintaxis moderna para manejar operaciones asíncronas de forma más legible.

```javascript
// Función async básica
async function obtenerDatos() {
    try {
        const response = await fetch('https://api.ejemplo.com/datos');
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error:', error);
        throw error;
    }
}

// Async/await con múltiples peticiones secuenciales
async function procesarUsuario(userId) {
    try {
        const usuario = await obtenerUsuario(userId);
        const pedidos = await obtenerPedidos(usuario.id);
        const detalles = await obtenerDetalles(pedidos[0].id);
        
        return { usuario, pedidos, detalles };
    } catch (error) {
        console.error('Error en el proceso:', error);
        throw error;
    }
}

// Async/await con operaciones en paralelo
async function obtenerTodosDatos() {
    try {
        const [usuarios, productos, categorias] = await Promise.all([
            fetch('/api/usuarios').then(r => r.json()),
            fetch('/api/productos').then(r => r.json()),
            fetch('/api/categorias').then(r => r.json())
        ]);
        
        return { usuarios, productos, categorias };
    } catch (error) {
        console.error('Error:', error);
    }
}

// Async/await en bucles
async function procesarItems(items) {
    // Secuencial (uno tras otro)
    for (const item of items) {
        await procesarItem(item);
    }
    
    // Paralelo (todos a la vez)
    await Promise.all(items.map(item => procesarItem(item)));
}

// Top-level await (módulos ES)
// const data = await fetch('/api/config').then(r => r.json());

// Manejo de errores específicos
async function login(email, password) {
    try {
        const response = await fetch('/api/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        return data;
    } catch (error) {
        if (error.name === 'TypeError') {
            console.error('Error de red');
        } else {
            console.error('Error:', error.message);
        }
        throw error;
    }
}
```

---

## Manipulación del DOM

### Selección de elementos

```javascript
// Por ID
const elemento = document.getElementById('miId');

// Por clase
const elementos = document.getElementsByClassName('miClase');
const elementosQuery = document.querySelectorAll('.miClase');

// Por tag
const parrafos = document.getElementsByTagName('p');

// Query selector (más flexible)
const primero = document.querySelector('.clase');
const todos = document.querySelectorAll('div.clase');

// Selección relativa
const padre = elemento.parentElement;
const hijos = elemento.children;
const hermano = elemento.nextElementSibling;
const hermanoAnterior = elemento.previousElementSibling;

// Verificar coincidencia
if (elemento.matches('.clase')) {
    console.log('Tiene la clase');
}

// Buscar ancestro
const ancestro = elemento.closest('.contenedor');
```

### Manipulación de elementos

```javascript
// Crear elementos
const div = document.createElement('div');
const texto = document.createTextNode('Hola Mundo');
div.appendChild(texto);

// Agregar contenido
elemento.textContent = 'Texto plano';
elemento.innerHTML = '<strong>HTML</strong>';
elemento.innerText = 'Texto visible';

// Manipular atributos
elemento.setAttribute('data-id', '123');
const id = elemento.getAttribute('data-id');
elemento.removeAttribute('data-id');

// Dataset (data-* attributes)
elemento.dataset.userId = '456'; // data-user-id="456"
const userId = elemento.dataset.userId;

// Clases
elemento.classList.add('nueva-clase');
elemento.classList.remove('vieja-clase');
elemento.classList.toggle('activo');
elemento.classList.contains('activo'); // true/false
elemento.classList.replace('old', 'new');

// Estilos
elemento.style.color = 'red';
elemento.style.backgroundColor = '#f0f0f0';
elemento.style.fontSize = '16px';

// Múltiples estilos
Object.assign(elemento.style, {
    color: 'blue',
    fontSize: '18px',
    padding: '10px'
});

// Insertar elementos
padre.appendChild(hijo);
padre.insertBefore(nuevo, referencia);
padre.prepend(primero);
padre.append(ultimo);
elemento.after(siguiente);
elemento.before(anterior);

// Reemplazar y eliminar
padre.replaceChild(nuevo, viejo);
padre.removeChild(hijo);
elemento.remove();

// Clonar elementos
const clon = elemento.cloneNode(true); // true = profundo
```

### Eventos

```javascript
// addEventListener (recomendado)
elemento.addEventListener('click', function(event) {
    console.log('Click!', event);
});

// Arrow function
elemento.addEventListener('click', (event) => {
    console.log('Click!', event);
});

// Opciones de evento
elemento.addEventListener('click', handler, {
    once: true,      // Solo una vez
    capture: false,  // Fase de burbujeo
    passive: true    // No llamará preventDefault
});

// Remover evento
function handleClick(event) {
    console.log('Click');
}
elemento.addEventListener('click', handleClick);
elemento.removeEventListener('click', handleClick);

// Prevenir comportamiento por defecto
link.addEventListener('click', (event) => {
    event.preventDefault();
    console.log('Link no seguido');
});

// Detener propagación
boton.addEventListener('click', (event) => {
    event.stopPropagation();
    console.log('No se propaga al padre');
});

// Delegación de eventos
contenedor.addEventListener('click', (event) => {
    if (event.target.matches('.boton')) {
        console.log('Botón clickeado:', event.target);
    }
});

// Eventos comunes
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM cargado');
});

window.addEventListener('load', () => {
    console.log('Todo cargado (imágenes, etc.)');
});

input.addEventListener('input', (e) => {
    console.log('Valor:', e.target.value);
});

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    console.log(Object.fromEntries(formData));
});

// Custom events
const evento = new CustomEvent('miEvento', {
    detail: { mensaje: 'Hola' }
});
elemento.dispatchEvent(evento);

elemento.addEventListener('miEvento', (e) => {
    console.log(e.detail.mensaje);
});
```

---

## Arrays y métodos modernos

### Métodos de iteración

```javascript
const numeros = [1, 2, 3, 4, 5];

// forEach (iterar sin retorno)
numeros.forEach((num, index) => {
    console.log(`${index}: ${num}`);
});

// map (transformar array)
const dobles = numeros.map(num => num * 2);
// [2, 4, 6, 8, 10]

// filter (filtrar elementos)
const pares = numeros.filter(num => num % 2 === 0);
// [2, 4]

// reduce (reducir a un valor)
const suma = numeros.reduce((acc, num) => acc + num, 0);
// 15

// find (primer elemento que cumple)
const mayor3 = numeros.find(num => num > 3);
// 4

// findIndex (índice del primer elemento)
const indice = numeros.findIndex(num => num > 3);
// 3

// some (al menos uno cumple)
const hayPares = numeros.some(num => num % 2 === 0);
// true

// every (todos cumplen)
const todosPositivos = numeros.every(num => num > 0);
// true

// sort (ordenar)
const desordenado = [3, 1, 4, 1, 5];
desordenado.sort((a, b) => a - b); // [1, 1, 3, 4, 5]

// reverse (invertir)
const invertido = numeros.reverse();

// includes (contiene elemento)
numeros.includes(3); // true

// flat (aplanar array)
const anidado = [1, [2, 3], [4, [5, 6]]];
anidado.flat();     // [1, 2, 3, 4, [5, 6]]
anidado.flat(2);    // [1, 2, 3, 4, 5, 6]

// flatMap (map + flat)
const arr = [1, 2, 3];
arr.flatMap(x => [x, x * 2]);
// [1, 2, 2, 4, 3, 6]
```

### Métodos de modificación

```javascript
const arr = [1, 2, 3];

// push (agregar al final)
arr.push(4); // [1, 2, 3, 4]

// pop (quitar del final)
const ultimo = arr.pop(); // 4

// unshift (agregar al inicio)
arr.unshift(0); // [0, 1, 2, 3]

// shift (quitar del inicio)
const primero = arr.shift(); // 0

// splice (insertar/eliminar)
arr.splice(1, 1); // Eliminar 1 elemento en índice 1
arr.splice(1, 0, 'nuevo'); // Insertar en índice 1
arr.splice(1, 2, 'a', 'b'); // Reemplazar 2 elementos

// slice (copiar porción)
const copia = arr.slice(1, 3); // No modifica original

// concat (concatenar)
const combinado = arr.concat([4, 5, 6]);

// fill (rellenar)
const relleno = new Array(5).fill(0); // [0, 0, 0, 0, 0]

// at (acceso por índice, soporta negativos)
arr.at(-1); // Último elemento
```

---

## Objetos y programación orientada a objetos

### Objetos literales

```javascript
// Objeto básico
const persona = {
    nombre: 'Juan',
    edad: 30,
    saludar() {
        return `Hola, soy ${this.nombre}`;
    }
};

// Computed property names
const key = 'dinamica';
const obj = {
    [key]: 'valor',
    ['prop_' + 123]: 'otra'
};

// Property shorthand
const nombre = 'Ana';
const edad = 25;
const usuario = { nombre, edad }; // { nombre: 'Ana', edad: 25 }

// Spread operator
const copia = { ...persona };
const extendido = { ...persona, ciudad: 'Madrid' };

// Destructuring
const { nombre: n, edad: e } = persona;
const { nombre, ...resto } = persona;

// Object methods
Object.keys(persona);      // ['nombre', 'edad', 'saludar']
Object.values(persona);    // ['Juan', 30, function]
Object.entries(persona);   // [['nombre', 'Juan'], ...]
Object.assign({}, obj1, obj2); // Combinar objetos
Object.freeze(obj);        // Inmutable
Object.seal(obj);          // No agregar/eliminar props
```

### Clases

```javascript
// Clase básica
class Persona {
    constructor(nombre, edad) {
        this.nombre = nombre;
        this.edad = edad;
    }
    
    saludar() {
        return `Hola, soy ${this.nombre}`;
    }
    
    // Getter
    get info() {
        return `${this.nombre}, ${this.edad} años`;
    }
    
    // Setter
    set nombreCompleto(valor) {
        [this.nombre, this.apellido] = valor.split(' ');
    }
    
    // Método estático
    static crear(nombre, edad) {
        return new Persona(nombre, edad);
    }
}

// Herencia
class Empleado extends Persona {
    constructor(nombre, edad, salario) {
        super(nombre, edad);
        this.salario = salario;
    }
    
    trabajar() {
        return `${this.nombre} está trabajando`;
    }
    
    // Sobrescribir método
    saludar() {
        return `${super.saludar()}, soy empleado`;
    }
}

// Private fields (ES2022)
class Usuario {
    #password; // Campo privado
    
    constructor(email, password) {
        this.email = email;
        this.#password = password;
    }
    
    #encriptar(texto) {
        return btoa(texto);
    }
    
    verificar(password) {
        return this.#password === password;
    }
}
```

---

## Módulos ES6

```javascript
// Exportar (export.js)
export const PI = 3.14159;
export function sumar(a, b) {
    return a + b;
}

export class Calculadora {
    // ...
}

// Export por defecto
export default function restar(a, b) {
    return a - b;
}

// Importar (import.js)
import restar from './export.js'; // Default
import { PI, sumar, Calculadora } from './export.js'; // Named
import * as Math from './export.js'; // Todo
import { sumar as sum } from './export.js'; // Alias

// Re-exportar
export { sumar, restar } from './math.js';
export * from './utils.js';

// Import dinámico
async function cargarModulo() {
    const modulo = await import('./modulo.js');
    modulo.funcion();
}
```

---

## Mejores prácticas

### Convenciones de código

```javascript
// Nombres descriptivos
const getUserById = (id) => { };
const isActive = true;
const MAX_USERS = 100;

// Constantes en mayúsculas
const API_URL = 'https://api.ejemplo.com';
const TIMEOUT = 5000;

// CamelCase para variables y funciones
const miVariable = 10;
function calcularTotal() { }

// PascalCase para clases
class MiClase { }

// Prefijos booleanos: is, has, can
const isValid = true;
const hasPermission = false;
const canEdit = true;

// Funciones puras (sin efectos secundarios)
const sumar = (a, b) => a + b; // ✓
```

### Inmutabilidad

```javascript
// Evitar mutación directa
const original = [1, 2, 3];

// ✗ Mal
original.push(4);

// ✓ Bien
const nuevo = [...original, 4];

// Objetos
const obj = { a: 1 };
// ✗ Mal
obj.b = 2;

// ✓ Bien
const nuevoObj = { ...obj, b: 2 };
```

### Programación funcional

```javascript
// Composición de funciones
const compose = (...fns) => x => 
    fns.reduceRight((acc, fn) => fn(acc), x);

const sumar5 = x => x + 5;
const multiplicar2 = x => x * 2;
const resultado = compose(multiplicar2, sumar5)(10); // (10+5)*2 = 30

// Pipe
const pipe = (...fns) => x => 
    fns.reduce((acc, fn) => fn(acc), x);

// Curry
const curry = (fn) => {
    return function curried(...args) {
        if (args.length >= fn.length) {
            return fn.apply(this, args);
        }
        return (...nextArgs) => curried(...args, ...nextArgs);
    };
};

const sumar = (a, b, c) => a + b + c;
const sumarCurry = curry(sumar);
sumarCurry(1)(2)(3); // 6
```

### Manejo de errores

```javascript
// Try-catch
try {
    const resultado = operacionRiesgosa();
    console.log(resultado);
} catch (error) {
    console.error('Error:', error.message);
    // Manejar error
} finally {
    // Siempre se ejecuta
    console.log('Limpieza');
}

// Errores personalizados
class ValidationError extends Error {
    constructor(message) {
        super(message);
        this.name = 'ValidationError';
    }
}

function validar(datos) {
    if (!datos) {
        throw new ValidationError('Datos inválidos');
    }
}

// Error boundaries en promesas
Promise.reject(new Error('Algo salió mal'))
    .catch(error => {
        console.error(error);
        return 'Valor por defecto';
    });
```

### Performance

```javascript
// Debounce (retrasar ejecución)
function debounce(func, delay) {
    let timeoutId;
    return function(...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func.apply(this, args), delay);
    };
}

const buscar = debounce((query) => {
    console.log('Buscando:', query);
}, 500);

// Throttle (limitar frecuencia)
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Memoización (cachear resultados)
function memoize(fn) {
    const cache = new Map();
    return function(...args) {
        const key = JSON.stringify(args);
        if (cache.has(key)) {
            return cache.get(key);
        }
        const result = fn.apply(this, args);
        cache.set(key, result);
        return result;
    };
}
```

---

## Herramientas y ecosistema

### Package managers

**npm (Node Package Manager)**
```bash
npm init -y
npm install package-name
npm install -D package-name  # devDependency
npm uninstall package-name
npm update
npm run script-name
```

**Yarn**
```bash
yarn init
yarn add package-name
yarn add -D package-name
yarn remove package-name
yarn upgrade
```

### Linters y formatters

**ESLint** - Detectar problemas en el código
```bash
npm install -D eslint
npx eslint --init
npx eslint src/
```

**Prettier** - Formatear código automáticamente
```bash
npm install -D prettier
npx prettier --write src/
```

### Bundlers

**Webpack** - Module bundler
**Vite** - Build tool moderno y rápido
**Rollup** - Bundler optimizado para librerías
**Parcel** - Zero-config bundler

### Testing

**Jest** - Framework de testing
```javascript
test('suma 1 + 2 es igual a 3', () => {
    expect(1 + 2).toBe(3);
});
```

**Vitest** - Testing rápido con Vite
**Cypress** - E2E testing
**Playwright** - Browser automation

---

## Recursos recomendados

**Documentación oficial:**
- MDN Web Docs - Referencia completa de JavaScript
- ECMAScript Proposals - Nuevas características del lenguaje
- JavaScript.info - Tutorial moderno e interactivo

**Libros:**
- "You Don't Know JS" de Kyle Simpson
- "Eloquent JavaScript" de Marijn Haverbeke
- "JavaScript: The Good Parts" de Douglas Crockford

**Cursos:**
- FreeCodeCamp - Certificación gratuita
- JavaScript30 - 30 proyectos en 30 días
- Frontend Masters - Cursos avanzados

**Herramientas:**
- CodePen - Experimentar con código
- StackBlitz - IDE online
- RunJS - REPL para JavaScript

---

**Fecha:** 01-2024
**Referencia:** Guía completa de JavaScript moderno: fundamentos, ES6+, asincronía, DOM y mejores prácticas
