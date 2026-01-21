# CSS - Guía de Estilos Modernos

## 🎨 Introducción

CSS (Cascading Style Sheets) es el lenguaje utilizado para describir la presentación de documentos HTML. Con CSS moderno, puedes crear diseños increíbles y responsivos.

## 🔧 Herramientas Esenciales

- [Can I Use](https://caniuse.com/) - Compatibilidad de navegadores
- [CSS Tricks](https://css-tricks.com/) - Trucos y tutoriales
- [Flexbox Froggy](https://flexboxfroggy.com/) - Aprende Flexbox jugando
- [Grid Garden](https://cssgridgarden.com/) - Aprende CSS Grid jugando

## 📐 Layout Moderno

### Flexbox
Perfecto para layouts unidimensionales:

```css
.container {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
}
```

### CSS Grid
Ideal para layouts bidimensionales:

```css
.grid-container {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 2rem;
}
```

## 🎭 Variables CSS (Custom Properties)

Las variables CSS hacen tu código más mantenible:

```css
:root {
    --primary-color: #3b82f6;
    --secondary-color: #8b5cf6;
    --spacing-unit: 1rem;
}

.button {
    background-color: var(--primary-color);
    padding: var(--spacing-unit);
}
```

## 🌈 Animaciones y Transiciones

### Transiciones
```css
.elemento {
    transition: all 0.3s ease;
}

.elemento:hover {
    transform: scale(1.05);
}
```

### Animaciones
```css
@keyframes fadeIn {
    from {
        opacity: 0;
        transform: translateY(20px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.animado {
    animation: fadeIn 0.5s ease-out;
}
```

## 📱 Responsive Design

```css
/* Mobile First */
.container {
    padding: 1rem;
}

/* Tablet */
@media (min-width: 768px) {
    .container {
        padding: 2rem;
    }
}

/* Desktop */
@media (min-width: 1024px) {
    .container {
        padding: 3rem;
        max-width: 1200px;
        margin: 0 auto;
    }
}
```

## 🚀 Frameworks y Preprocesadores

- **Tailwind CSS** - Utility-first CSS
- **Bootstrap** - Framework completo
- **Sass/SCSS** - Preprocesador CSS
- **PostCSS** - Transformación de CSS

## 💎 Tips y Trucos

> **Tip**: Usa `box-sizing: border-box` globalmente para un manejo más predecible del tamaño de elementos.

```css
*, *::before, *::after {
    box-sizing: border-box;
}
```

---

*Última actualización: Enero 2026*
