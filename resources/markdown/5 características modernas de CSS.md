# 5 características modernas de CSS

Las características modernas de CSS están revolucionando el desarrollo web, permitiendo crear interfaces más sofisticadas sin depender de preprocesadores o JavaScript.

## 1. La pseudoclase `:has()`

Es probablemente la característica más revolucionaria, actuando como un "selector de padre" que permite aplicar estilos a un elemento basándose en lo que ocurre con sus hijos.

**Ejemplo de uso:** Validar visualmente un formulario. Si un input es inválido y tiene el foco, puedes cambiar el color de fondo de todo el contenedor del formulario sin usar JavaScript.

```css
/* Cambia el color del formulario si contiene un input inválido enfocado */
form:has(input:invalid:focus) {
  background-color: #fee;
  border: 2px solid #f00;
}
```

## 2. CSS Nesting (anidación nativa)

La anidación, que antes era exclusiva de preprocesadores como Sass, ya es nativa en todos los navegadores modernos. Se ha mejorado recientemente para que ni siquiera sea obligatorio usar el símbolo ampersand (`&`) en muchos casos, haciendo el código mucho más limpio y legible.

```css
/* Anidación nativa sin preprocesadores */
.card {
  padding: 1rem;
  
  h2 {
    color: navy;
  }
  
  &:hover {
    box-shadow: 0 4px 8px rgba(0,0,0,0.2);
  }
}
```

## 3. `text-wrap: balance` y `text-wrap: pretty`

Estas propiedades mejoran automáticamente la tipografía y el diseño de los bloques de texto.

- **Balance:** Distribuye el texto de manera uniforme en las líneas para evitar que una línea sea muy larga y la siguiente muy corta. Ideal para títulos.
- **Pretty:** Evita las "viudas" (palabras sueltas al final de un párrafo), logrando un acabado mucho más profesional.

```css
/* Para títulos balanceados */
h1 {
  text-wrap: balance;
}

/* Para párrafos sin viudas */
p {
  text-wrap: pretty;
}
```

## 4. Subgrid

Permite que un elemento hijo herede la rejilla (grid) de su padre. Es extremadamente útil para alinear elementos internos de diferentes tarjetas o secciones de manera consistente, incluso si tienen contenidos de distintos tamaños.

```css
.grid-container {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
}

.card {
  display: grid;
  grid-template-rows: subgrid; /* Hereda la rejilla del padre */
  grid-row: span 3;
}
```

## 5. Container Queries (consultas de contenedor)

A diferencia de las media queries (que evalúan el tamaño de la pantalla), las container queries permiten que un componente cambie su diseño basándose en el tamaño del contenedor donde se encuentra. Esto permite crear componentes verdaderamente modulares que se adaptan, ya sea que estén en una barra lateral estrecha o en el centro de la página.

```css
/* Definir el contenedor */
.container {
  container-type: inline-size;
  container-name: card;
}

/* Aplicar estilos según el tamaño del contenedor */
@container card (min-width: 400px) {
  .card-content {
    display: grid;
    grid-template-columns: 1fr 2fr;
  }
}
```

## Conclusión

Estas herramientas están haciendo que CSS sea mucho más potente, reduciendo la dependencia de librerías externas y scripts para tareas que ahora pueden resolverse de forma nativa y eficiente.

---

**Fecha:** 08-2024  
**Referencia:** [Video explicativo en YouTube](http://www.youtube.com/watch?v=AvX6FJkJ350)