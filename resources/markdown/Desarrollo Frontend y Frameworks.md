# Guía completa de herramientas y recursos para desarrollo frontend, frameworks y tecnologías modernas

Compilación de herramientas esenciales, frameworks, recursos educativos y servicios para el desarrollo web moderno. Esta guía abarca desde CLIs y generadores de proyectos hasta patrones de diseño, recursos de IA y servicios de infraestructura gratuitos para desarrolladores.

## Frameworks y herramientas CLI

### Angular CLI

Interfaz de línea de comandos oficial para Angular que automatiza tareas de creación, desarrollo y despliegue. Permite generar componentes, servicios y módulos siguiendo las mejores prácticas de arquitectura de Angular de forma instantánea.

```bash
# Instalación global
npm install -g @angular/cli

# Crear nuevo proyecto
ng new mi-proyecto

# Generar componente
ng generate component mi-componente

# Servir aplicación en desarrollo
ng serve
```

### Spring Initializr

Generador de proyectos para el framework Spring Boot (Java/Kotlin). Permite configurar visualmente las dependencias (Maven/Gradle), la versión de Java y los módulos necesarios antes de descargar el código base.

Ideal para iniciar rápidamente proyectos backend con Spring Boot sin configuración manual.

### Comparativa de frameworks frontend

Los frameworks más utilizados en la actualidad (React, Vue, Angular) tienen diferentes fortalezas:

- **React**: Máxima flexibilidad, gran ecosistema, ideal para aplicaciones complejas
- **Vue**: Curva de aprendizaje suave, excelente documentación, perfecto para equipos pequeños
- **Angular**: Framework completo, arquitectura estructurada, ideal para aplicaciones empresariales


## Android y Material Design

### Estilo de texto en Jetpack Compose

Guía oficial de Google para aplicar estilos, fuentes y formatos a textos usando Jetpack Compose. Esencial para dominar la tipografía en las nuevas interfaces declarativas de Android.

```kotlin
// Ejemplo de estilo de texto en Compose
Text(
    text = "Título principal",
    style = MaterialTheme.typography.headlineLarge,
    fontWeight = FontWeight.Bold,
    color = MaterialTheme.colorScheme.primary
)
```

### Dashboard de distribución de Android

Datos oficiales sobre el porcentaje de dispositivos que usan cada versión de Android. Vital para decidir la "Minimum SDK" (API mínima) que tu aplicación debe soportar. Esta información se actualiza regularmente y ayuda a tomar decisiones informadas sobre compatibilidad.

### Drag and drop en Jetpack Compose

Implementación de listas reordenables mediante arrastrar y soltar en Jetpack Compose. Código listo para usar en aplicaciones que requieran personalización de orden en listas.

```kotlin
// Patrón básico para drag and drop
@Composable
fun DraggableList(items: List<Item>) {
    LazyColumn(
        modifier = Modifier.dragAndDropReorder(
            onMove = { from, to -> /* reordenar items */ }
        )
    ) {
        items(items) { item ->
            DraggableItem(item)
        }
    }
}
```

---

## Diseño, colores y UI

### Color Scheme Designer (Paletton)

Herramienta interactiva para crear esquemas de colores basados en la teoría del color. Genera paletas monocromáticas, análogas o complementarias con sus códigos hexadecimales. Útil para mantener coherencia visual en proyectos.

**Tipos de paletas:**
- **Monocromática**: Variaciones de un solo color
- **Análoga**: Colores adyacentes en el círculo cromático
- **Complementaria**: Colores opuestos que generan contraste
- **Tríada**: Tres colores equidistantes

### Refactoring Guru - Patrones de diseño

El catálogo más visual y comprensible sobre patrones creacionales, estructurales y de comportamiento. Explica conceptos complejos como Singleton, Factory o Observer con analogías de la vida real.

**Patrones esenciales:**
- **Singleton**: Garantiza una única instancia de una clase
- **Factory**: Crea objetos sin especificar la clase exacta
- **Observer**: Notifica cambios a múltiples objetos
- **Strategy**: Encapsula algoritmos intercambiables
- **Decorator**: Añade funcionalidad a objetos dinámicamente

---

## Preparación para entrevistas y recursos educativos

### Guía de entrevistas de programación

Recopilación en español de preguntas técnicas y consejos para procesos de selección. Incluye desde algoritmos básicos hasta preguntas de cultura general de ingeniería de software.

**Temas cubiertos:**
- Estructuras de datos (arrays, listas, árboles, grafos)
- Algoritmos de ordenamiento y búsqueda
- Complejidad temporal y espacial (Big O)
- Preguntas de comportamiento y soft skills
- Casos de estudio y problemas de diseño de sistemas

### Front-end Interview Handbook

Guía especializada en entrevistas para desarrolladores frontend. Cubre temas profundos de JavaScript, CSS y arquitectura web que otros manuales generales omiten.

**Áreas clave:**
- JavaScript: closures, prototipos, event loop, promises
- CSS: especificidad, flexbox, grid, animaciones
- Performance: lazy loading, code splitting, optimización
- Accesibilidad: ARIA, navegación por teclado, lectores de pantalla

### Free Programming Books

La lista más grande de libros de programación gratuitos en varios idiomas. Un recurso inagotable para el aprendizaje autodidacta con cientos de libros sobre todos los lenguajes y tecnologías principales.

---

## IA y herramientas emergentes

### Model Context Protocol (MCP)

Protocolo abierto para conectar modelos de IA con fuentes de datos externas. Permite a IAs como Claude interactuar con herramientas locales de forma segura, habilitando casos de uso como acceso a bases de datos, sistemas de archivos y APIs.

**Características:**
- Conexión segura entre IA y recursos locales
- Arquitectura extensible mediante servidores MCP
- Control granular de permisos y acceso
- Integración con múltiples plataformas de IA

### OpenAI Codex

Sistema de IA de OpenAI que traduce lenguaje natural a código. Es el motor que dio origen a herramientas como GitHub Copilot. Soporta múltiples lenguajes de programación y puede generar código funcional a partir de descripciones en lenguaje natural.

### Trae.ai

Un nuevo entorno de desarrollo (IDE) potenciado por IA diseñado para ser un "agente" de desarrollo. Busca competir con VS Code ofreciendo una integración nativa de IA que entiende todo tu repositorio y puede realizar tareas complejas de desarrollo de forma autónoma.

---

## Utilidades de backend y base de datos

### ChartDB

Herramienta para visualizar esquemas de bases de datos de forma gratuita. Permite importar scripts SQL y generar diagramas de Entidad-Relación (ERD) automáticamente, facilitando la comprensión de estructuras de datos complejas.

```sql
-- Ejemplo de importación
-- La herramienta puede leer DDL estándar y generar visualizaciones
CREATE TABLE usuarios (
    id INT PRIMARY KEY,
    nombre VARCHAR(100),
    email VARCHAR(100) UNIQUE
);

CREATE TABLE pedidos (
    id INT PRIMARY KEY,
    usuario_id INT,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id)
);
```

### Manejo de BLOB en PHP/MySQL

Técnicas para almacenar archivos binarios (imágenes, PDFs) directamente en la base de datos usando el tipo BLOB (Binary Large Object). Crucial para sistemas que necesitan centralizar archivos sin depender del sistema de archivos del servidor.

```php
// Ejemplo básico de inserción de BLOB
$archivo = file_get_contents($_FILES['archivo']['tmp_name']);
$stmt = $pdo->prepare("INSERT INTO archivos (nombre, contenido) VALUES (?, ?)");
$stmt->execute([$nombre, $archivo]);
```

**Consideraciones:**
- Para archivos grandes (>1MB), considerar almacenamiento en filesystem
- BLOB incrementa el tamaño de la base de datos
- Útil para mantener integridad referencial de archivos críticos

---

## Infraestructura y hosting

### Cloudflare para particulares

Servicios gratuitos de seguridad y rendimiento para sitios web personales. Incluye protección contra ataques DDoS y un CDN (Content Delivery Network) que acelera la carga de tu sitio globalmente distribuyendo el contenido en servidores edge.

**Beneficios principales:**
- Protección DDoS automática
- SSL/TLS gratuito
- CDN global sin costo
- Caché inteligente
- Analytics básico

### Free For Dev

Una lista masiva de servicios (SaaS, PaaS, IaaS) que tienen capas gratuitas para desarrolladores. Esencial para lanzar proyectos personales o MVPs con costo cero.

**Categorías incluidas:**
- Hosting y deployment (Vercel, Netlify, Railway)
- Bases de datos (MongoDB Atlas, PlanetScale)
- Autenticación (Auth0, Clerk)
- Monitoreo (Sentry, LogRocket)
- APIs y servicios externos

---

**Fecha:** 01-2025
**Referencia:** Guía completa de herramientas y recursos para desarrollo frontend, frameworks y tecnologías modernas