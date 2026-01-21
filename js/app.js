// Configuración de Marked.js
if (typeof marked !== 'undefined') {
    marked.setOptions({
        breaks: true,
        gfm: true,
        headerIds: true,
        mangle: false
    });
}

// Estado de la aplicación
const app = {
    resources: [],
    currentResource: null,
    searchTerm: ''
};

// Inicializar la aplicación
document.addEventListener('DOMContentLoaded', () => {
    loadResources();
    setupEventListeners();
});

// Cargar recursos desde el JSON
async function loadResources() {
    try {
        const response = await fetch('resources/recursos.json');
        const data = await response.json();
        app.resources = data.resources;
        
        // Ordenar por fecha (más recientes primero)
        app.resources.sort((a, b) => {
            const dateA = parseDateString(a.date || '01-1900');
            const dateB = parseDateString(b.date || '01-1900');
            return dateB - dateA; // Descendente (más reciente primero)
        });
        
        renderMenu(app.resources);
        updateStats();
    } catch (error) {
        console.error('Error cargando recursos:', error);
        showError('No se pudieron cargar los recursos. Asegúrate de que el archivo recursos.json existe.');
    }
}

// Parsear fecha en formato MM-YYYY
function parseDateString(dateString) {
    if (!dateString) return new Date(1900, 0);
    const [month, year] = dateString.split('-').map(Number);
    return new Date(year, month - 1);
}

// Formatear fecha para mostrar
function formatDate(dateString) {
    if (!dateString) return '';
    const [month, year] = dateString.split('-');
    const months = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 
                   'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
    return `${months[parseInt(month) - 1]} ${year}`;
}

// Renderizar el menú de recursos
function renderMenu(resources) {
    const menuContainer = document.getElementById('menuContainer');
    
    if (resources.length === 0) {
        menuContainer.innerHTML = '<p class="loading">No se encontraron recursos.</p>';
        return;
    }
    
    menuContainer.innerHTML = '';
    
    resources.forEach(resource => {
        const menuItem = document.createElement('a');
        menuItem.className = 'menu-item';
        
        // Crear estructura con título y fecha
        const titleDiv = document.createElement('div');
        titleDiv.className = 'menu-item-title';
        titleDiv.textContent = resource.title;
        
        const dateSpan = document.createElement('span');
        dateSpan.className = 'menu-item-date';
        dateSpan.textContent = formatDate(resource.date);
        
        menuItem.appendChild(titleDiv);
        if (resource.date) {
            menuItem.appendChild(dateSpan);
        }
        
        menuItem.dataset.file = resource.file;
        menuItem.onclick = (e) => {
            e.preventDefault();
            loadResource(resource);
        };
        
        menuContainer.appendChild(menuItem);
    });
}

// Cargar y mostrar un recurso
async function loadResource(resource) {
    try {
        const response = await fetch(`resources/markdown/${resource.file}`);
        const markdown = await response.text();
        
        // Convertir Markdown a HTML
        const html = marked.parse(markdown);
        
        // Mostrar contenido
        const contentArea = document.getElementById('contentArea');
        contentArea.innerHTML = `<div class="markdown-content">${html}</div>`;
        
        // Agregar botones de copiar a los bloques de código
        addCopyButtons();
        
        // Configurar enlaces para abrir en nueva pestaña
        configureLinks();
        
        // Actualizar menú activo
        document.querySelectorAll('.menu-item').forEach(item => {
            item.classList.remove('active');
            if (item.dataset.file === resource.file) {
                item.classList.add('active');
            }
        });
        
        app.currentResource = resource;
    } catch (error) {
        console.error('Error cargando recurso:', error);
        showError(`No se pudo cargar el recurso: ${resource.title}`);
    }
}

// Configurar enlaces para abrir en nueva pestaña
function configureLinks() {
    const links = document.querySelectorAll('.markdown-content a');
    
    links.forEach(link => {
        // Solo enlaces externos (http, https)
        if (link.href && (link.href.startsWith('http://') || link.href.startsWith('https://'))) {
            link.setAttribute('target', '_blank');
            link.setAttribute('rel', 'noopener noreferrer');
        }
    });
}

// Agregar botones de copiar a los bloques de código
function addCopyButtons() {
    const codeBlocks = document.querySelectorAll('.markdown-content pre');
    
    codeBlocks.forEach((pre, index) => {
        // Crear contenedor para el bloque de código
        const wrapper = document.createElement('div');
        wrapper.className = 'code-block-wrapper';
        
        // Envolver el pre existente
        pre.parentNode.insertBefore(wrapper, pre);
        wrapper.appendChild(pre);
        
        // Crear botón de copiar
        const button = document.createElement('button');
        button.className = 'copy-button';
        button.innerHTML = `
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
            </svg>
            <span>Copiar</span>
        `;
        button.setAttribute('aria-label', 'Copiar código');
        button.setAttribute('data-index', index);
        
        // Agregar evento de clic
        button.addEventListener('click', () => copyCode(button, pre));
        
        // Insertar botón
        wrapper.appendChild(button);
    });
}

// Copiar código al portapapeles
async function copyCode(button, pre) {
    const code = pre.querySelector('code') || pre;
    const text = code.textContent;
    
    try {
        await navigator.clipboard.writeText(text);
        
        // Cambiar el botón temporalmente
        const originalHTML = button.innerHTML;
        button.innerHTML = `
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
            <span>¡Copiado!</span>
        `;
        button.classList.add('copied');
        
        // Restaurar después de 2 segundos
        setTimeout(() => {
            button.innerHTML = originalHTML;
            button.classList.remove('copied');
        }, 2000);
    } catch (error) {
        console.error('Error al copiar:', error);
        
        // Fallback para navegadores antiguos
        const textArea = document.createElement('textarea');
        textArea.value = text;
        textArea.style.position = 'fixed';
        textArea.style.opacity = '0';
        document.body.appendChild(textArea);
        textArea.select();
        
        try {
            document.execCommand('copy');
            button.innerHTML = `
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
                <span>¡Copiado!</span>
            `;
            button.classList.add('copied');
            
            setTimeout(() => {
                button.innerHTML = originalHTML;
                button.classList.remove('copied');
            }, 2000);
        } catch (err) {
            console.error('Fallback falló:', err);
        }
        
        document.body.removeChild(textArea);
    }
}

// Configurar event listeners
function setupEventListeners() {
    const searchInput = document.getElementById('searchInput');
    
    searchInput.addEventListener('input', (e) => {
        app.searchTerm = e.target.value.toLowerCase();
        filterResources();
    });
}

// Filtrar recursos por búsqueda
function filterResources() {
    const filtered = app.resources.filter(resource => {
        return resource.title.toLowerCase().includes(app.searchTerm) ||
               (resource.tags && resource.tags.some(tag => tag.toLowerCase().includes(app.searchTerm)));
    });
    
    renderMenu(filtered);
}

// Actualizar estadísticas
function updateStats() {
    const totalResources = document.getElementById('totalResources');
    if (totalResources) {
        totalResources.textContent = app.resources.length;
    }
}

// Mostrar mensaje de error
function showError(message) {
    const contentArea = document.getElementById('contentArea');
    contentArea.innerHTML = `
        <div class="markdown-content">
            <h2>⚠️ Error</h2>
            <p>${message}</p>
        </div>
    `;
}

// Funciones auxiliares para exportar si se necesitan
window.appUtils = {
    loadResource,
    loadResources,
    filterResources
};
