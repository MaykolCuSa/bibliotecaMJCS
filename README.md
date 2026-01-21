# 📚 Biblioteca - Repositorio de Recursos de Desarrollo

Una aplicación web simple y elegante para organizar y consultar recursos de desarrollo fullstack.

## 🚀 Características

- **SPA Vanilla**: HTML, CSS y JavaScript puro (sin frameworks)
- **Renderizado dinámico**: Carga archivos Markdown y los muestra en HTML
- **Búsqueda en tiempo real**: Filtra recursos por título o tags
- **Diseño responsivo**: Funciona en desktop, tablet y móvil
- **Fácil despliegue**: Compatible con Cloudflare Pages, GitHub Pages, etc.

## 📁 Estructura del Proyecto

```
/biblioteca
├── index.html              # Página principal
├── css/
│   └── style.css          # Estilos de la aplicación
├── js/
│   └── app.js             # Lógica de la aplicación
├── resources/
│   ├── recursos.json      # Índice de recursos
│   └── markdown/          # Archivos .md con contenido
│       ├── ejemplo-javascript.md
│       └── ejemplo-css.md
└── README.md              # Este archivo
```

## 🛠️ Cómo Usar

### Desarrollo Local

1. **Opción 1**: Usar un servidor local
   ```bash
   # Python
   python3 -m http.server 8000
   
   # Node.js (si tienes npx)
   npx http-server
   ```
   
   Luego abre `http://localhost:8000` en tu navegador

2. **Opción 2**: Abrir directamente
   - En algunos navegadores puedes abrir `index.html` directamente
   - Nota: Puede haber limitaciones de CORS en algunos navegadores modernos

### Agregar Nuevos Recursos

1. Crea tu archivo Markdown en `resources/markdown/`
2. Agrega una entrada en `resources/recursos.json`:

```json
{
  "title": "Nombre del Recurso",
  "file": "nombre-archivo.md",
  "tags": ["tag1", "tag2", "tag3"]
}
```

## ☁️ Despliegue en Cloudflare Pages

1. Sube tu proyecto a un repositorio Git (GitHub, GitLab, etc.)
2. Ve a Cloudflare Pages Dashboard
3. Conecta tu repositorio
4. Configura:
   - **Build command**: (vacío)
   - **Build output directory**: `/`
5. ¡Despliega!

## 🎨 Personalización

### Colores
Edita las variables CSS en `css/style.css`:

```css
:root {
    --primary-color: #2563eb;
    --secondary-color: #1e40af;
    /* ... más variables ... */
}
```

### Librería Markdown
El proyecto usa [Marked.js](https://marked.js.org/) para parsear Markdown. Se carga desde CDN en `index.html`.

## 📝 Formato de Archivos Markdown

Usa Markdown estándar con soporte para:

- Encabezados (H1-H6)
- Listas (ordenadas y no ordenadas)
- Enlaces e imágenes
- Bloques de código con syntax highlighting
- Citas (blockquotes)
- Tablas
- Negrita, cursiva, etc.

## 🤝 Contribuir

¡Las contribuciones son bienvenidas! Este es un proyecto personal para organizar recursos de desarrollo.

## 📄 Licencia

Proyecto personal - Uso libre

---

Creado con ❤️ para organizar años de recursos de desarrollo fullstack
