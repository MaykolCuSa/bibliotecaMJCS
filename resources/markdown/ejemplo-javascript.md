# JavaScript - Recursos Esenciales

## 📌 Descripción

JavaScript es el lenguaje de programación fundamental para el desarrollo web moderno. Este documento contiene recursos clave para mejorar tus habilidades.

## 🔗 Enlaces Útiles

- [MDN Web Docs](https://developer.mozilla.org/es/docs/Web/JavaScript) - Documentación oficial
- [JavaScript.info](https://javascript.info/) - Tutorial moderno e interactivo
- [ECMAScript Proposals](https://github.com/tc39/proposals) - Nuevas características del lenguaje

## 💡 Conceptos Clave

### Closures
Los closures son funciones que tienen acceso al ámbito de una función externa, incluso después de que la función externa haya terminado de ejecutarse.

```javascript
function crearContador() {
    let contador = 0;
    return function() {
        return ++contador;
    };
}

const contar = crearContador();
console.log(contar()); // 1
console.log(contar()); // 2
```

### Promises y Async/Await
Manejo moderno de operaciones asíncronas:

```javascript
async function obtenerDatos() {
    try {
        const response = await fetch('https://api.ejemplo.com/datos');
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error:', error);
    }
}
```

## 🎯 Mejores Prácticas

1. **Usar const y let** en lugar de var
2. **Arrow functions** para callbacks cortos
3. **Destructuring** para código más limpio
4. **Template literals** para strings dinámicos
5. **Módulos ES6** para organizar código

## 📚 Recursos Recomendados

- **Libros**: "You Don't Know JS" de Kyle Simpson
- **Cursos**: FreeCodeCamp, JavaScript30
- **Herramientas**: ESLint, Prettier, Webpack

---

*Última actualización: Enero 2026*
