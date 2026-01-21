# Lazy Loading en Angular: Carga perezosa de módulos y rutas

Guía completa para implementar lazy loading (carga perezosa) en Angular, una técnica de optimización que permite cargar módulos solo cuando el usuario los necesita, mejorando significativamente el rendimiento inicial de la aplicación.

## ¿Qué es lazy loading?

Lazy loading es una estrategia de optimización que divide tu aplicación en múltiples bundles (chunks) y los carga bajo demanda. En lugar de descargar todo el código de la aplicación al inicio, solo se descarga el código necesario para la página actual, reduciendo el tiempo de carga inicial.

**Beneficios principales:**
- Reduce el tamaño del bundle inicial
- Mejora el tiempo de carga de la aplicación
- Optimiza el uso de ancho de banda
- Mejora la experiencia del usuario
- Esencial para aplicaciones grandes

## Requisitos previos

- Angular CLI instalado
- Proyecto Angular con enrutamiento configurado
- Conocimientos básicos de módulos y routing en Angular

## Estructura de la aplicación ejemplo

Vamos a crear una aplicación con módulos separados:
- **Auth:** Módulo de autenticación (login, registro, recuperar contraseña)
- **Productos:** Gestión de productos
- **Usuarios:** Gestión de usuarios

## Implementación paso a paso

### 1. Crear módulos independientes

Genera módulos separados usando Angular CLI:

```bash
# Crear módulo de autenticación con routing
ng generate module auth --routing

# Crear módulo de productos con routing
ng generate module productos --routing

# Crear módulo de usuarios con routing
ng generate module usuarios --routing
```

### 2. Crear componentes dentro de cada módulo

Para el módulo Auth:

```bash
ng generate component auth/login
ng generate component auth/registro
ng generate component auth/forgot-password
```

Para el módulo Productos:

```bash
ng generate component productos/lista
ng generate component productos/detalle
ng generate component productos/crear
```

### 3. Configurar rutas hijas en cada módulo

En `auth/auth-routing.module.ts`:

```typescript
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { RegistroComponent } from './registro/registro.component';
import { ForgotPasswordComponent } from './forgot-password/forgot-password.component';

const routes: Routes = [
  {
    path: '',
    children: [
      { path: 'login', component: LoginComponent },
      { path: 'registro', component: RegistroComponent },
      { path: 'forgot-password', component: ForgotPasswordComponent },
      { path: '', redirectTo: 'login', pathMatch: 'full' },
      { path: '**', redirectTo: 'login' }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AuthRoutingModule { }
```

En `productos/productos-routing.module.ts`:

```typescript
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListaComponent } from './lista/lista.component';
import { DetalleComponent } from './detalle/detalle.component';
import { CrearComponent } from './crear/crear.component';

const routes: Routes = [
  {
    path: '',
    children: [
      { path: '', component: ListaComponent },
      { path: 'crear', component: CrearComponent },
      { path: ':id', component: DetalleComponent },
      { path: '**', redirectTo: '' }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ProductosRoutingModule { }
```

**Nota importante:** Usa `RouterModule.forChild()` para módulos secundarios, no `forRoot()`.

### 4. Implementar lazy loading en el routing principal

En `app-routing.module.ts`:

```typescript
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: 'auth',
    loadChildren: () => import('./auth/auth.module').then(m => m.AuthModule)
  },
  {
    path: 'productos',
    loadChildren: () => import('./productos/productos.module').then(m => m.ProductosModule)
  },
  {
    path: 'usuarios',
    loadChildren: () => import('./usuarios/usuarios.module').then(m => m.UsuariosModule)
  },
  {
    path: '',
    redirectTo: '/auth/login',
    pathMatch: 'full'
  },
  {
    path: '**',
    redirectTo: '/auth/login'
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
```

**Clave del lazy loading:**
- `loadChildren` usa una función con importación dinámica
- La sintaxis `() => import()` retorna una Promise
- `.then(m => m.ModuleName)` especifica qué módulo exportar

### 5. Eliminar importaciones directas en app.module

**Importante:** No importes los módulos lazy-loaded en `app.module.ts`:

```typescript
// ❌ INCORRECTO - esto rompe el lazy loading
import { AuthModule } from './auth/auth.module';

@NgModule({
  imports: [
    BrowserModule,
    AppRoutingModule,
    AuthModule  // ❌ No hagas esto
  ]
})

// ✅ CORRECTO - no importar módulos lazy-loaded
@NgModule({
  imports: [
    BrowserModule,
    AppRoutingModule
    // Los módulos se cargan dinámicamente
  ]
})
```

### 6. Crear navegación en la aplicación

En `app.component.html`:

```html
<nav>
  <a routerLink="/auth/login">Login</a>
  <a routerLink="/productos">Productos</a>
  <a routerLink="/usuarios">Usuarios</a>
</nav>

<router-outlet></router-outlet>
```

## Verificación del lazy loading

### 7. Comprobar en el navegador

1. Ejecuta la aplicación en modo desarrollo:

```bash
ng serve
```

2. Abre las **DevTools** del navegador (F12)
3. Ve a la pestaña **Network**
4. Navega entre las diferentes secciones
5. Observa cómo se descargan archivos JavaScript específicos (chunks) al cambiar de ruta

Ejemplo de lo que verás:
```
auth-auth-module.js          # Se carga al ir a /auth
productos-productos-module.js # Se carga al ir a /productos
usuarios-usuarios-module.js   # Se carga al ir a /usuarios
```

### 8. Verificar en producción

Compila para producción y analiza los bundles:

```bash
# Compilar con estadísticas
ng build --stats-json

# Analizar el tamaño de los bundles
npx webpack-bundle-analyzer dist/tu-app/stats.json
```

## Preloading strategies

Angular ofrece estrategias de precarga para mejorar aún más la experiencia:

### Preload All Modules

Carga todos los módulos lazy en segundo plano después de cargar el módulo inicial:

```typescript
import { PreloadAllModules } from '@angular/router';

@NgModule({
  imports: [
    RouterModule.forRoot(routes, {
      preloadingStrategy: PreloadAllModules
    })
  ]
})
```

### Custom Preloading Strategy

Crea una estrategia personalizada:

```typescript
import { PreloadingStrategy, Route } from '@angular/router';
import { Observable, of } from 'rxjs';

export class CustomPreloadingStrategy implements PreloadingStrategy {
  preload(route: Route, load: () => Observable<any>): Observable<any> {
    // Solo precargar si la ruta tiene data.preload = true
    return route.data && route.data['preload'] ? load() : of(null);
  }
}

// En las rutas
{
  path: 'productos',
  loadChildren: () => import('./productos/productos.module').then(m => m.ProductosModule),
  data: { preload: true }
}
```

## Guards con lazy loading

Puedes proteger rutas lazy-loaded con guards:

```typescript
{
  path: 'admin',
  loadChildren: () => import('./admin/admin.module').then(m => m.AdminModule),
  canLoad: [AuthGuard]  // Previene la carga del módulo
}
```

**Diferencia entre guards:**
- `canLoad`: Previene la descarga del módulo
- `canActivate`: Permite descargar pero bloquea la activación

## Mejores prácticas

1. **Organiza por features:** Cada módulo debe representar una funcionalidad completa
2. **Evita dependencias circulares:** No importes módulos lazy entre sí
3. **Shared modules:** Crea un módulo compartido para componentes comunes
4. **Core module:** Usa un módulo core para servicios singleton
5. **Análisis regular:** Monitorea el tamaño de los bundles con webpack-bundle-analyzer

## Estructura recomendada

```
src/app/
├── core/                    # Servicios singleton
│   └── core.module.ts
├── shared/                  # Componentes compartidos
│   └── shared.module.ts
├── auth/                    # Módulo lazy-loaded
│   ├── auth.module.ts
│   ├── auth-routing.module.ts
│   └── components/
├── productos/               # Módulo lazy-loaded
│   ├── productos.module.ts
│   ├── productos-routing.module.ts
│   └── components/
└── app-routing.module.ts    # Routing principal
```

## Medición del impacto

Antes del lazy loading:
- Bundle inicial: ~2-5 MB
- Tiempo de carga: 3-5 segundos

Después del lazy loading:
- Bundle inicial: ~500 KB - 1 MB
- Tiempo de carga: 1-2 segundos
- Módulos adicionales: Se cargan bajo demanda

---

**Fecha:** 05-2023  
**Referencia:** [Tutorial en YouTube](http://www.youtube.com/watch?v=K6XsI0svtwE)