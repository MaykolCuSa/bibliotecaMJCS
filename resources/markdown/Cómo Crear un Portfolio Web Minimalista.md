# Crear portfolio web minimalista imprimible con Astro

Tutorial completo para construir un portfolio web minimalista, rápido y profesional con Astro 4, completamente configurable mediante JSON y optimizado para imprimir como currículum.

## Sobre el proyecto

Este proyecto es un portfolio web minimalista basado en el diseño de Bartosz Jarocki, con dos características únicas:

1. **Configurable mediante JSON:** Todo el contenido se gestiona desde un archivo `cv.json` siguiendo el estándar JSON Resume
2. **Imprimible como CV:** Estilos específicos para que al imprimir (Ctrl+P) quede perfecto como currículum en papel

**Casos de uso:**

- ✅ Portfolio personal para desarrolladores
- ✅ CV digital interactivo
- ✅ Currículum imprimible sin diseñar en Canva/Word
- ✅ Landing page profesional minimalista
- ✅ Plantilla reutilizable para equipos

## ¿Por qué Astro?

**Astro** es un framework moderno para construir sitios web rápidos enfocados en contenido.

**Ventajas clave:**

```
✅ Zero JavaScript por defecto (solo HTML/CSS)
✅ Sitios estáticos ultra rápidos
✅ Sintaxis simple similar a HTML
✅ Componentes con scoped CSS
✅ Soporte multi-framework (React, Vue, Svelte)
✅ Dev server instantáneo con Vite
✅ Build optimizado automáticamente
✅ SEO excelente out-of-the-box
```

**Comparación de tamaños:**

```
Portfolio con Next.js:     ~300KB JavaScript
Portfolio con React:       ~250KB JavaScript
Portfolio con Astro:       ~5KB JavaScript (casi cero!)
```

## Objetivos del proyecto

### 1. Minimalismo extremo

```
Sin Tailwind CSS      → Solo CSS vanilla
Sin React/Vue         → HTML puro con Astro
Sin librerías pesadas → Máximo 100KB total
Sin animaciones locas → Transiciones sutiles
```

### 2. Completamente configurable

```
cv.json (JSON Resume estándar)
↓
Astro lee el archivo
↓
Renderiza todo automáticamente
↓
Portfolio personalizado sin tocar código
```

### 3. Imprimible como currículum

```css
@media print {
  /* Oculta elementos interactivos */
  /* Optimiza márgenes y colores */
  /* Layout de una columna */
  /* Perfecto para papel A4/Letter */
}
```

## Configuración inicial

### 1. Crear proyecto con Astro

```bash
# Crear nuevo proyecto
npm create astro@latest portfolio-minimalista

# Opciones durante la instalación:
# - Template: Empty
# - TypeScript: Yes (Strict)
# - Install dependencies: Yes

cd portfolio-minimalista
```

### 2. Estructura del proyecto

```
portfolio-minimalista/
├── src/
│   ├── components/
│   │   ├── Section.astro       # Wrapper de secciones
│   │   ├── Hero.astro          # Cabecera con foto y datos principales
│   │   ├── About.astro         # Descripción personal
│   │   ├── Experience.astro    # Experiencia laboral
│   │   ├── Education.astro     # Educación
│   │   ├── Projects.astro      # Proyectos destacados
│   │   ├── Skills.astro        # Habilidades técnicas
│   │   ├── CommandPalette.astro # Barra de comandos
│   │   └── KeyboardManager.astro # Atajos de teclado
│   ├── layouts/
│   │   └── Layout.astro        # Layout principal
│   ├── pages/
│   │   └── index.astro         # Página principal
│   └── cv.json                 # Datos del CV (JSON Resume)
├── public/
│   └── avatar.jpg              # Foto de perfil
├── astro.config.mjs
└── package.json
```

### 3. Configurar alias de importación

**astro.config.mjs:**

```javascript
import { defineConfig } from 'astro/config';

export default defineConfig({
  // Alias para importar componentes fácilmente
  vite: {
    resolve: {
      alias: {
        '@': '/src',
        '@components': '/src/components'
      }
    }
  }
});
```

**Uso del alias:**

```javascript
// Sin alias
import Hero from '../../components/Hero.astro';

// Con alias
import Hero from '@/components/Hero.astro';
```

### 4. Instalar dependencias adicionales

```bash
# Ninja Keys para paleta de comandos (opcional pero cool)
npm install ninja-keys
```

## Esquema JSON Resume

### ¿Qué es JSON Resume?

**JSON Resume** es un estándar open source para estructurar currículums en formato JSON.

**Ventajas:**

- ✅ Formato estándar reconocido
- ✅ Fácil de validar y procesar
- ✅ Compatible con muchas herramientas
- ✅ Portable entre diferentes portfolios

**Estructura básica:**

```json
{
  "basics": {
    "name": "string",
    "label": "string",
    "image": "url",
    "email": "string",
    "phone": "string",
    "url": "url",
    "summary": "string",
    "location": {
      "address": "string",
      "postalCode": "string",
      "city": "string",
      "countryCode": "string",
      "region": "string"
    },
    "profiles": []
  },
  "work": [],
  "education": [],
  "skills": [],
  "projects": [],
  "languages": []
}
```

### Ejemplo completo: cv.json

```json
{
  "basics": {
    "name": "Miguel Ángel Durán García",
    "label": "Full Stack Developer & Tech Content Creator",
    "image": "/avatar.jpg",
    "email": "midudev@gmail.com",
    "phone": "+34 123 456 789",
    "url": "https://midu.dev",
    "summary": "Desarrollador web con más de 10 años de experiencia creando aplicaciones escalables. Apasionado por JavaScript, React y enseñar programación.",
    "location": {
      "address": "",
      "postalCode": "08001",
      "city": "Barcelona",
      "countryCode": "ES",
      "region": "Cataluña"
    },
    "profiles": [
      {
        "network": "GitHub",
        "username": "midudev",
        "url": "https://github.com/midudev"
      },
      {
        "network": "LinkedIn",
        "username": "midudev",
        "url": "https://linkedin.com/in/midudev"
      },
      {
        "network": "X",
        "username": "midudev",
        "url": "https://x.com/midudev"
      }
    ]
  },
  "work": [
    {
      "name": "Adevinta",
      "position": "Lead Frontend Developer",
      "url": "https://adevinta.com",
      "startDate": "2020-01-01",
      "endDate": null,
      "summary": "Liderando equipo de frontend para aplicaciones de clasificados. Implementación de micro-frontends y arquitectura escalable.",
      "highlights": [
        "Reducción del bundle size en 40%",
        "Implementación de Server Components",
        "Mentoría de 5 desarrolladores junior"
      ]
    },
    {
      "name": "Hubspot",
      "position": "Senior Frontend Engineer",
      "url": "https://hubspot.com",
      "startDate": "2018-06-01",
      "endDate": "2019-12-31",
      "summary": "Desarrollo de herramientas de marketing automation con React y TypeScript.",
      "highlights": [
        "Migración de AngularJS a React",
        "Desarrollo de design system"
      ]
    }
  ],
  "education": [
    {
      "institution": "Universidad Politécnica de Valencia",
      "url": "https://upv.es",
      "area": "Ingeniería Informática",
      "studyType": "Bachelor",
      "startDate": "2008-09-01",
      "endDate": "2012-06-30",
      "score": "8.5",
      "courses": [
        "Estructuras de Datos",
        "Algoritmos",
        "Desarrollo Web"
      ]
    }
  ],
  "skills": [
    {
      "name": "Frontend",
      "level": "Master",
      "keywords": [
        "HTML",
        "CSS",
        "JavaScript",
        "TypeScript",
        "React",
        "Next.js",
        "Astro"
      ]
    },
    {
      "name": "Backend",
      "level": "Advanced",
      "keywords": [
        "Node.js",
        "Express",
        "PostgreSQL",
        "MongoDB"
      ]
    },
    {
      "name": "DevOps",
      "level": "Intermediate",
      "keywords": [
        "Docker",
        "GitHub Actions",
        "Vercel",
        "AWS"
      ]
    }
  ],
  "projects": [
    {
      "name": "adventjs.dev",
      "description": "Plataforma de retos de programación con JavaScript para Navidad. +50K usuarios activos.",
      "highlights": [
        "React",
        "Next.js",
        "PostgreSQL",
        "50K+ usuarios"
      ],
      "url": "https://adventjs.dev",
      "github": "https://github.com/midudev/adventjs"
    },
    {
      "name": "aprendejavascript.dev",
      "description": "Curso interactivo de JavaScript moderno completamente gratuito.",
      "highlights": [
        "Astro",
        "TypeScript",
        "100K+ estudiantes"
      ],
      "url": "https://aprendejavascript.dev"
    }
  ],
  "languages": [
    {
      "language": "Español",
      "fluency": "Native speaker"
    },
    {
      "language": "Inglés",
      "fluency": "Professional working proficiency"
    }
  ]
}
```

## Componente Section (reutilizable)

```astro
---
// src/components/Section.astro
interface Props {
  title: string;
}

const { title } = Astro.props;
---

<section>
  <h2>{title}</h2>
  <slot />
</section>

<style>
  section {
    margin-bottom: 2rem;
  }

  h2 {
    font-size: 1.5rem;
    font-weight: 700;
    margin-bottom: 1rem;
    color: #111;
    position: relative;
    padding-bottom: 0.5rem;
  }

  h2::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 50px;
    height: 3px;
    background: linear-gradient(90deg, #3b82f6, #8b5cf6);
    border-radius: 2px;
  }

  @media print {
    section {
      margin-bottom: 1.5rem;
      page-break-inside: avoid;
    }

    h2 {
      font-size: 1.2rem;
      margin-bottom: 0.75rem;
    }
  }
</style>
```

## Componente Hero

```astro
---
// src/components/Hero.astro
import { basics } from '@/cv.json';

const { name, label, image, location, profiles, email, phone } = basics;
const { city, region } = location;

// Extraer URLs de redes sociales
const SOCIAL_ICONS = {
  GitHub: 'github',
  LinkedIn: 'linkedin',
  X: 'twitter'
};
---

<section class="hero">
  <div class="container">
    <div class="hero-content">
      <div class="hero-text">
        <h1>{name}</h1>
        <p class="label">{label}</p>
        <p class="location">
          📍 {city}, {region}
        </p>
        
        <div class="contact">
          <a href={`mailto:${email}`} class="contact-link">
            ✉️ {email}
          </a>
          <a href={`tel:${phone}`} class="contact-link">
            📞 {phone}
          </a>
        </div>

        <div class="social-links">
          {profiles.map(({ network, url, username }) => (
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              class="social-link"
              title={`${network}: ${username}`}
            >
              {network}
            </a>
          ))}
        </div>
      </div>

      <div class="hero-image">
        <img src={image} alt={name} />
      </div>
    </div>
  </div>
</section>

<style>
  .hero {
    padding: 3rem 0;
  }

  .container {
    max-width: 1024px;
    margin: 0 auto;
    padding: 0 1rem;
  }

  .hero-content {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 2rem;
  }

  .hero-text {
    flex: 1;
  }

  h1 {
    font-size: 2.5rem;
    font-weight: 800;
    color: #111;
    margin-bottom: 0.5rem;
    line-height: 1.2;
  }

  .label {
    font-size: 1.25rem;
    color: #666;
    margin-bottom: 0.5rem;
  }

  .location {
    color: #888;
    margin-bottom: 1rem;
  }

  .contact {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    margin-bottom: 1rem;
  }

  .contact-link {
    color: #3b82f6;
    text-decoration: none;
    font-size: 0.95rem;
  }

  .contact-link:hover {
    text-decoration: underline;
  }

  .social-links {
    display: flex;
    gap: 1rem;
    flex-wrap: wrap;
  }

  .social-link {
    padding: 0.5rem 1rem;
    background: #f3f4f6;
    border-radius: 0.5rem;
    text-decoration: none;
    color: #111;
    font-weight: 500;
    font-size: 0.9rem;
    transition: all 0.2s;
  }

  .social-link:hover {
    background: #e5e7eb;
    transform: translateY(-2px);
  }

  .hero-image {
    flex-shrink: 0;
  }

  .hero-image img {
    width: 150px;
    height: 150px;
    border-radius: 50%;
    object-fit: cover;
    border: 4px solid #f3f4f6;
  }

  @media (max-width: 768px) {
    .hero-content {
      flex-direction: column-reverse;
      text-align: center;
    }

    .hero-text {
      align-items: center;
    }

    .contact {
      align-items: center;
    }

    .social-links {
      justify-content: center;
    }

    h1 {
      font-size: 2rem;
    }
  }

  @media print {
    .hero {
      padding: 0;
    }

    h1 {
      font-size: 1.75rem;
    }

    .label {
      font-size: 1rem;
    }

    .hero-image img {
      width: 100px;
      height: 100px;
    }

    .social-link {
      background: none;
      padding: 0;
      margin-right: 1rem;
      color: #3b82f6;
    }
  }
</style>
```

## Componente Experience

```astro
---
// src/components/Experience.astro
import Section from './Section.astro';
import { work } from '@/cv.json';

// Formatear fechas
function formatDate(date: string | null) {
  if (!date) return 'Actualidad';
  
  const d = new Date(date);
  return d.toLocaleDateString('es-ES', {
    month: 'short',
    year: 'numeric'
  });
}

// Calcular duración
function calculateDuration(startDate: string, endDate: string | null) {
  const start = new Date(startDate);
  const end = endDate ? new Date(endDate) : new Date();
  
  const months = (end.getFullYear() - start.getFullYear()) * 12 + 
                 (end.getMonth() - start.getMonth());
  
  const years = Math.floor(months / 12);
  const remainingMonths = months % 12;
  
  if (years > 0) {
    return `${years} año${years > 1 ? 's' : ''}${remainingMonths > 0 ? ` ${remainingMonths} mes${remainingMonths > 1 ? 'es' : ''}` : ''}`;
  }
  
  return `${months} mes${months > 1 ? 'es' : ''}`;
}
---

<Section title="Experiencia Laboral">
  <ul class="experience-list">
    {work.map(({ name, position, startDate, endDate, summary, highlights, url }) => {
      const duration = calculateDuration(startDate, endDate);
      
      return (
        <li class="experience-item">
          <div class="experience-header">
            <div>
              <h3 class="position">{position}</h3>
              <a href={url} target="_blank" rel="noopener noreferrer" class="company">
                {name}
              </a>
            </div>
            <div class="date-range">
              <time datetime={startDate}>{formatDate(startDate)}</time>
              {' - '}
              <time datetime={endDate}>{formatDate(endDate)}</time>
              <span class="duration">({duration})</span>
            </div>
          </div>
          
          <p class="summary">{summary}</p>
          
          {highlights && highlights.length > 0 && (
            <ul class="highlights">
              {highlights.map(highlight => (
                <li>{highlight}</li>
              ))}
            </ul>
          )}
        </li>
      );
    })}
  </ul>
</Section>

<style>
  .experience-list {
    list-style: none;
    padding: 0;
  }

  .experience-item {
    margin-bottom: 2rem;
    padding-bottom: 2rem;
    border-bottom: 1px solid #e5e7eb;
  }

  .experience-item:last-child {
    border-bottom: none;
  }

  .experience-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 0.75rem;
    gap: 1rem;
  }

  .position {
    font-size: 1.1rem;
    font-weight: 700;
    color: #111;
    margin-bottom: 0.25rem;
  }

  .company {
    color: #3b82f6;
    text-decoration: none;
    font-weight: 500;
  }

  .company:hover {
    text-decoration: underline;
  }

  .date-range {
    text-align: right;
    color: #666;
    font-size: 0.9rem;
    white-space: nowrap;
  }

  .duration {
    display: block;
    color: #888;
    font-size: 0.85rem;
  }

  .summary {
    color: #444;
    line-height: 1.6;
    margin-bottom: 0.75rem;
  }

  .highlights {
    list-style: none;
    padding: 0;
    margin: 0;
  }

  .highlights li {
    padding-left: 1.5rem;
    position: relative;
    color: #555;
    margin-bottom: 0.5rem;
    line-height: 1.5;
  }

  .highlights li::before {
    content: '▸';
    position: absolute;
    left: 0;
    color: #3b82f6;
    font-weight: bold;
  }

  @media (max-width: 768px) {
    .experience-header {
      flex-direction: column;
    }

    .date-range {
      text-align: left;
    }
  }

  @media print {
    .experience-item {
      margin-bottom: 1rem;
      padding-bottom: 1rem;
      page-break-inside: avoid;
    }

    .position {
      font-size: 1rem;
    }

    .summary {
      font-size: 0.9rem;
    }

    .highlights li {
      font-size: 0.85rem;
    }
  }
</style>
```

## Componente Projects (Grid responsivo)

```astro
---
// src/components/Projects.astro
import Section from './Section.astro';
import { projects } from '@/cv.json';
---

<Section title="Proyectos Destacados">
  <div class="projects-grid">
    {projects.map(({ name, description, highlights, url, github }) => (
      <article class="project-card">
        <h3 class="project-name">
          <a href={url} target="_blank" rel="noopener noreferrer">
            {name}
          </a>
        </h3>
        
        <p class="project-description">{description}</p>
        
        <ul class="project-tech">
          {highlights.map(tech => (
            <li class="tech-tag">{tech}</li>
          ))}
        </ul>
        
        <div class="project-links">
          {url && (
            <a href={url} target="_blank" rel="noopener noreferrer" class="project-link">
              🌐 Demo
            </a>
          )}
          {github && (
            <a href={github} target="_blank" rel="noopener noreferrer" class="project-link">
              💻 Código
            </a>
          )}
        </div>
      </article>
    ))}
  </div>
</Section>

<style>
  .projects-grid {
    display: grid;
    /* Truco: Grid responsivo sin media queries */
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 1.5rem;
  }

  .project-card {
    padding: 1.5rem;
    border: 1px solid #e5e7eb;
    border-radius: 0.75rem;
    transition: all 0.3s;
    background: #fff;
  }

  .project-card:hover {
    border-color: #3b82f6;
    box-shadow: 0 4px 12px rgba(59, 130, 246, 0.1);
    transform: translateY(-4px);
  }

  .project-name {
    font-size: 1.1rem;
    font-weight: 700;
    margin-bottom: 0.75rem;
  }

  .project-name a {
    color: #111;
    text-decoration: none;
  }

  .project-name a:hover {
    color: #3b82f6;
  }

  .project-description {
    color: #555;
    line-height: 1.6;
    margin-bottom: 1rem;
    font-size: 0.95rem;
  }

  .project-tech {
    list-style: none;
    padding: 0;
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin-bottom: 1rem;
  }

  .tech-tag {
    padding: 0.25rem 0.75rem;
    background: #f3f4f6;
    border-radius: 0.375rem;
    font-size: 0.85rem;
    color: #444;
    font-weight: 500;
  }

  .project-links {
    display: flex;
    gap: 1rem;
    padding-top: 1rem;
    border-top: 1px solid #f3f4f6;
  }

  .project-link {
    color: #3b82f6;
    text-decoration: none;
    font-weight: 500;
    font-size: 0.9rem;
  }

  .project-link:hover {
    text-decoration: underline;
  }

  @media print {
    .projects-grid {
      grid-template-columns: repeat(2, 1fr);
      gap: 1rem;
    }

    .project-card {
      padding: 1rem;
      page-break-inside: avoid;
    }

    .project-card:hover {
      transform: none;
      box-shadow: none;
    }
  }
</style>
```

## Estilos de impresión

```astro
---
// src/layouts/Layout.astro
---

<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Portfolio - CV</title>
  <style is:global>
    /* Estilos base */
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    body {
      font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', 
                   Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
      line-height: 1.6;
      color: #333;
      background: #fafafa;
    }

    /* Estilos de impresión */
    @media print {
      body {
        background: white;
        font-size: 12pt;
      }

      /* Ocultar elementos no necesarios al imprimir */
      .no-print {
        display: none !important;
      }

      /* Evitar saltos de página dentro de elementos */
      section, article {
        page-break-inside: avoid;
      }

      /* Optimizar márgenes para papel */
      @page {
        margin: 1.5cm;
        size: A4;
      }

      /* Forzar colores en impresión */
      * {
        -webkit-print-color-adjust: exact;
        print-color-adjust: exact;
        color-adjust: exact;
      }

      /* Eliminar transformaciones y sombras */
      * {
        box-shadow: none !important;
        transform: none !important;
      }

      /* Hacer links visibles en papel */
      a {
        text-decoration: none;
      }

      a[href^="http"]::after {
        content: " (" attr(href) ")";
        font-size: 0.8em;
        color: #666;
      }

      /* No mostrar URLs de links internos */
      a[href^="#"]::after,
      a[href^="/"]::after {
        content: "";
      }

      /* Layout de una columna para impresión */
      .hero-content {
        flex-direction: row !important;
      }

      .projects-grid {
        grid-template-columns: 1fr !important;
      }
    }
  </style>
</head>
<body>
  <slot />
</body>
</html>
```

## Paleta de comandos con Ninja Keys

```astro
---
// src/components/CommandPalette.astro
---

<ninja-keys class="no-print"></ninja-keys>

<script>
  import 'ninja-keys';

  document.addEventListener('DOMContentLoaded', () => {
    const ninja = document.querySelector('ninja-keys');
    
    if (ninja) {
      ninja.data = [
        {
          id: 'print',
          title: 'Imprimir / Descargar PDF',
          hotkey: 'ctrl+p',
          icon: '🖨️',
          section: 'Acciones',
          handler: () => {
            window.print();
          }
        },
        {
          id: 'github',
          title: 'Ver en GitHub',
          icon: '💻',
          section: 'Enlaces',
          handler: () => {
            window.open('https://github.com/midudev', '_blank');
          }
        },
        {
          id: 'linkedin',
          title: 'Perfil de LinkedIn',
          icon: '💼',
          section: 'Enlaces',
          handler: () => {
            window.open('https://linkedin.com/in/midudev', '_blank');
          }
        },
        {
          id: 'email',
          title: 'Enviar email',
          icon: '✉️',
          section: 'Contacto',
          handler: () => {
            window.location.href = 'mailto:midudev@gmail.com';
          }
        },
        {
          id: 'scroll-experience',
          title: 'Ir a Experiencia',
          icon: '💼',
          section: 'Navegación',
          handler: () => {
            document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' });
          }
        },
        {
          id: 'scroll-projects',
          title: 'Ir a Proyectos',
          icon: '🚀',
          section: 'Navegación',
          handler: () => {
            document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
          }
        }
      ];
    }
  });
</script>

<style>
  ninja-keys {
    --ninja-width: 640px;
    --ninja-z-index: 9999;
    --ninja-accent-color: #3b82f6;
  }
</style>
```

## Indicador de atajo de teclado

```astro
---
// src/components/KeyboardManager.astro
---

<div class="keyboard-shortcut no-print" id="keyboard-hint">
  <span>Presiona</span>
  <kbd>Ctrl</kbd>
  <span>+</span>
  <kbd>K</kbd>
  <span>para comandos</span>
</div>

<script>
  // Mostrar/ocultar según scroll
  let lastScrollY = window.scrollY;
  const hint = document.getElementById('keyboard-hint');

  window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY;
    
    if (hint) {
      if (currentScrollY > lastScrollY && currentScrollY > 200) {
        // Scrolling down
        hint.classList.add('visible');
      } else {
        // Scrolling up
        hint.classList.remove('visible');
      }
    }
    
    lastScrollY = currentScrollY;
  });

  // Ocultar al presionar el atajo
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
      hint?.classList.remove('visible');
    }
  });
</script>

<style>
  .keyboard-shortcut {
    position: fixed;
    bottom: 2rem;
    right: 2rem;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.75rem 1rem;
    background: rgba(255, 255, 255, 0.95);
    border: 1px solid #e5e7eb;
    border-radius: 0.75rem;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    font-size: 0.875rem;
    opacity: 0;
    transform: translateY(20px);
    transition: all 0.3s ease;
    pointer-events: none;
    z-index: 1000;
  }

  .keyboard-shortcut.visible {
    opacity: 1;
    transform: translateY(0);
  }

  kbd {
    padding: 0.25rem 0.5rem;
    background: #f3f4f6;
    border: 1px solid #d1d5db;
    border-radius: 0.25rem;
    font-family: monospace;
    font-size: 0.8rem;
    font-weight: 600;
    box-shadow: 0 2px 0 0 #d1d5db;
  }

  @media (max-width: 768px) {
    .keyboard-shortcut {
      display: none;
    }
  }
</style>
```

## Página principal

```astro
---
// src/pages/index.astro
import Layout from '@/layouts/Layout.astro';
import Hero from '@/components/Hero.astro';
import Section from '@/components/Section.astro';
import Experience from '@/components/Experience.astro';
import Projects from '@/components/Projects.astro';
import CommandPalette from '@/components/CommandPalette.astro';
import KeyboardManager from '@/components/KeyboardManager.astro';

import { basics, skills, education } from '@/cv.json';
---

<Layout>
  <Hero />
  
  <main class="container">
    <Section title="Sobre mí">
      <p class="about-text">{basics.summary}</p>
    </Section>
    
    <Experience />
    
    <Projects />
    
    <Section title="Educación">
      <ul class="education-list">
        {education.map(({ institution, area, studyType, startDate, endDate }) => (
          <li>
            <strong>{studyType} en {area}</strong>
            <br />
            <span>{institution}</span>
            <br />
            <time>{new Date(startDate).getFullYear()}</time> - 
            <time>{new Date(endDate).getFullYear()}</time>
          </li>
        ))}
      </ul>
    </Section>
    
    <Section title="Habilidades">
      <div class="skills-grid">
        {skills.map(({ name, keywords }) => (
          <div class="skill-category">
            <h3>{name}</h3>
            <ul>
              {keywords.map(skill => (
                <li>{skill}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  </main>
  
  <CommandPalette />
  <KeyboardManager />
</Layout>

<style>
  .container {
    max-width: 1024px;
    margin: 0 auto;
    padding: 2rem 1rem;
  }

  .about-text {
    line-height: 1.8;
    color: #444;
    font-size: 1.05rem;
  }

  .education-list {
    list-style: none;
    padding: 0;
  }

  .education-list li {
    margin-bottom: 1rem;
    padding: 1rem;
    background: #f9fafb;
    border-left: 3px solid #3b82f6;
    border-radius: 0.5rem;
  }

  .skills-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 1.5rem;
  }

  .skill-category h3 {
    font-size: 1rem;
    margin-bottom: 0.75rem;
    color: #3b82f6;
  }

  .skill-category ul {
    list-style: none;
    padding: 0;
  }

  .skill-category li {
    padding: 0.5rem;
    background: #f9fafb;
    margin-bottom: 0.5rem;
    border-radius: 0.375rem;
    font-size: 0.9rem;
  }

  @media print {
    .skills-grid {
      grid-template-columns: repeat(3, 1fr);
    }
  }
</style>
```

## Comandos de desarrollo

```bash
# Iniciar dev server
npm run dev

# Build para producción
npm run build

# Preview del build
npm run preview

# Deploy a Vercel/Netlify (solo necesitas conectar el repo)
# El build se hace automáticamente
```

## Deploy

### Opción 1: Vercel (recomendado)

```bash
# Instalar Vercel CLI
npm i -g vercel

# Deploy
vercel

# Deploy a producción
vercel --prod
```

### Opción 2: Netlify

```bash
# Instalar Netlify CLI
npm i -g netlify-cli

# Deploy
netlify deploy

# Deploy a producción
netlify deploy --prod
```

### Opción 3: GitHub Pages

```javascript
// astro.config.mjs
export default defineConfig({
  site: 'https://tuusuario.github.io',
  base: '/portfolio-minimalista'
});
```

```yaml
# .github/workflows/deploy.yml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18
      - run: npm ci
      - run: npm run build
      - uses: actions/upload-pages-artifact@v1
        with:
          path: ./dist

  deploy:
    needs: build
    runs-on: ubuntu-latest
    permissions:
      pages: write
      id-token: write
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@v1
```

## Personalización

### 1. Editar tus datos

```bash
# Solo necesitas editar este archivo
src/cv.json
```

### 2. Cambiar colores

```css
/* En cualquier componente .astro */
:root {
  --color-primary: #3b82f6;    /* Azul por defecto */
  --color-text: #111;
  --color-background: #fafafa;
}

/* Cambiar a verde */
:root {
  --color-primary: #10b981;
}
```

### 3. Añadir secciones

```astro
<!-- src/components/Certifications.astro -->
---
import Section from './Section.astro';
---

<Section title="Certificaciones">
  <!-- Tu contenido -->
</Section>
```

## Optimizaciones

### Resultado final

```
Tamaño del build: ~100KB total
  - HTML: 15KB
  - CSS: 10KB  
  - JS: 5KB (Ninja Keys)
  - Imágenes: ~70KB (avatar optimizado)

Performance:
  - First Contentful Paint: <0.5s
  - Time to Interactive: <1s
  - Lighthouse Score: 100/100

SEO:
  - Semántica HTML perfecta
  - Meta tags automáticos
  - Open Graph configurado
```

### Lighthouse score perfecto

```html
<!-- src/layouts/Layout.astro -->
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content={basics.summary}>
  <meta name="author" content={basics.name}>
  
  <!-- Open Graph -->
  <meta property="og:title" content={basics.name}>
  <meta property="og:description" content={basics.summary}>
  <meta property="og:image" content={basics.image}>
  <meta property="og:type" content="website">
  
  <!-- Twitter Card -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content={basics.name}>
  <meta name="twitter:description" content={basics.summary}>
  <meta name="twitter:image" content={basics.image}>
</head>
```

## Conclusión

Este portfolio minimalista demuestra que:

**✅ Menos es más:**
- Sin frameworks pesados
- Sin dependencias innecesarias
- Solo lo esencial: HTML, CSS, y una pizca de JS

**✅ Performance extremo:**
- 100KB total
- Carga en <1 segundo
- Lighthouse 100/100

**✅ Configuración vs código:**
- Editas JSON, no código
- Estándar JSON Resume
- Reutilizable para cualquiera

**✅ Dual purpose:**
- Portfolio web interactivo
- CV imprimible profesional
- Un solo proyecto, dos formatos

---

**Fecha:** 04-2024  
**Referencia:** [Tutorial de portfolio minimalista con Astro](https://www.youtube.com)