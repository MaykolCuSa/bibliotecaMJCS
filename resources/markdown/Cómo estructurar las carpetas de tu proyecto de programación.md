# Estructurar carpetas en proyectos de software con arquitectura modular

Guía completa sobre las tres estrategias principales para organizar archivos en proyectos de software: por tipo, por tipo y feature, y Screaming Architecture. Incluye ejemplos reales, mejores prácticas y cuándo usar cada enfoque.

## Introducción

La organización de carpetas en un proyecto de software es crucial para:

```
✅ Facilitar el mantenimiento
✅ Mejorar la colaboración en equipo
✅ Acelerar el desarrollo
✅ Reducir el tiempo de onboarding
✅ Escalar el proyecto eficientemente
```

**Pregunta clave:** ¿Cómo organizo mis archivos para que mi proyecto sea sostenible?

## Estrategia 1: Por Tipo (Layer-Based)

### Concepto

Organizar archivos según **qué son técnicamente** (capas técnicas).

**Filosofía:** Agrupar por responsabilidad técnica.

### Ejemplo: Proyecto React

```
src/
├── components/
│   ├── Button.jsx
│   ├── Input.jsx
│   ├── Modal.jsx
│   ├── Card.jsx
│   ├── Header.jsx
│   ├── Footer.jsx
│   ├── Sidebar.jsx
│   ├── UserProfile.jsx
│   ├── ProductCard.jsx
│   ├── LoginForm.jsx
│   ├── RegisterForm.jsx
│   └── ... (50+ componentes)
├── hooks/
│   ├── useAuth.js
│   ├── useFetch.js
│   ├── useForm.js
│   ├── useLocalStorage.js
│   └── useDebounce.js
├── services/
│   ├── api.js
│   ├── authService.js
│   ├── userService.js
│   ├── productService.js
│   └── paymentService.js
├── utils/
│   ├── formatDate.js
│   ├── validation.js
│   ├── constants.js
│   └── helpers.js
├── contexts/
│   ├── AuthContext.jsx
│   ├── ThemeContext.jsx
│   └── CartContext.jsx
├── pages/
│   ├── Home.jsx
│   ├── Login.jsx
│   ├── Dashboard.jsx
│   ├── Profile.jsx
│   └── Products.jsx
├── styles/
│   ├── global.css
│   ├── variables.css
│   └── components.css
└── assets/
    ├── images/
    └── icons/
```

### Ejemplo: Proyecto Node.js/Express

```
project-root/
├── controllers/
│   ├── authController.js
│   ├── userController.js
│   ├── productController.js
│   ├── orderController.js
│   └── paymentController.js
├── models/
│   ├── User.js
│   ├── Product.js
│   ├── Order.js
│   └── Payment.js
├── routes/
│   ├── authRoutes.js
│   ├── userRoutes.js
│   ├── productRoutes.js
│   └── orderRoutes.js
├── middleware/
│   ├── auth.js
│   ├── validation.js
│   └── errorHandler.js
├── services/
│   ├── emailService.js
│   ├── paymentService.js
│   └── notificationService.js
├── utils/
│   ├── database.js
│   ├── logger.js
│   └── helpers.js
├── config/
│   ├── database.js
│   ├── env.js
│   └── constants.js
└── app.js
```

### Ventajas

```
✅ Fácil de entender para principiantes
✅ Convención común y ampliamente conocida
✅ Funciona bien para proyectos pequeños (< 20 archivos)
✅ Búsqueda rápida por tipo de archivo
✅ Ideal para aprender y prototipos
```

### Desventajas

```
❌ Carpetas con 50+ archivos difíciles de navegar
❌ No refleja la funcionalidad del negocio
❌ Difícil encontrar archivos relacionados
❌ Acoplamiento implícito
❌ Escala mal en proyectos grandes
❌ No facilita la modularización
```

### Cuándo usarla

```
✅ Proyectos pequeños (< 50 archivos)
✅ MVPs y prototipos
✅ Aplicaciones CRUD simples
✅ Equipos muy pequeños (1-2 devs)
✅ Proyectos de aprendizaje
```

### Ejemplo real: Todo App simple

```
todo-app/
├── src/
│   ├── components/
│   │   ├── TodoList.jsx
│   │   ├── TodoItem.jsx
│   │   ├── AddTodo.jsx
│   │   └── FilterBar.jsx
│   ├── hooks/
│   │   ├── useTodos.js
│   │   └── useLocalStorage.js
│   ├── utils/
│   │   └── storage.js
│   └── App.jsx
└── package.json
```

## Estrategia 2: Por Tipo y Feature (Hybrid)

### Concepto

Combinar organización técnica con agrupación por funcionalidad.

**Filosofía:** Mantener capas técnicas pero con subdivisiones lógicas.

### Ejemplo: Proyecto React mediano

```
src/
├── components/
│   ├── common/           # Componentes reutilizables
│   │   ├── Button.jsx
│   │   ├── Input.jsx
│   │   ├── Modal.jsx
│   │   └── Card.jsx
│   ├── auth/             # Componentes de autenticación
│   │   ├── LoginForm.jsx
│   │   ├── RegisterForm.jsx
│   │   ├── ForgotPassword.jsx
│   │   └── OAuthButtons.jsx
│   ├── user/             # Componentes de usuario
│   │   ├── UserProfile.jsx
│   │   ├── UserSettings.jsx
│   │   ├── UserAvatar.jsx
│   │   └── UserList.jsx
│   ├── product/          # Componentes de productos
│   │   ├── ProductCard.jsx
│   │   ├── ProductList.jsx
│   │   ├── ProductDetail.jsx
│   │   └── ProductFilter.jsx
│   └── cart/             # Componentes de carrito
│       ├── CartItem.jsx
│       ├── CartSummary.jsx
│       └── CheckoutForm.jsx
├── hooks/
│   ├── auth/
│   │   ├── useAuth.js
│   │   └── useLogin.js
│   ├── user/
│   │   ├── useUser.js
│   │   └── useUserProfile.js
│   └── product/
│       ├── useProducts.js
│       └── useProductFilters.js
├── services/
│   ├── auth/
│   │   ├── authService.js
│   │   └── tokenService.js
│   ├── user/
│   │   └── userService.js
│   └── product/
│       └── productService.js
├── pages/
│   ├── Home.jsx
│   ├── Login.jsx
│   ├── Dashboard.jsx
│   └── Products.jsx
└── utils/
    ├── formatters.js
    ├── validators.js
    └── constants.js
```

### Ejemplo: Proyecto Node.js mediano

```
project-root/
├── src/
│   ├── modules/
│   │   ├── auth/
│   │   │   ├── controllers/
│   │   │   │   └── authController.js
│   │   │   ├── models/
│   │   │   │   └── User.js
│   │   │   ├── routes/
│   │   │   │   └── authRoutes.js
│   │   │   └── services/
│   │   │       └── authService.js
│   │   ├── products/
│   │   │   ├── controllers/
│   │   │   │   └── productController.js
│   │   │   ├── models/
│   │   │   │   └── Product.js
│   │   │   ├── routes/
│   │   │   │   └── productRoutes.js
│   │   │   └── services/
│   │   │       └── productService.js
│   │   └── orders/
│   │       ├── controllers/
│   │       ├── models/
│   │       ├── routes/
│   │       └── services/
│   ├── shared/
│   │   ├── middleware/
│   │   ├── utils/
│   │   └── config/
│   └── app.js
└── package.json
```

### Ventajas

```
✅ Mejor que "por tipo" puro
✅ Empieza a reflejar funcionalidades del negocio
✅ Más fácil encontrar archivos relacionados
✅ Escalabilidad intermedia
✅ Transición natural desde Layer-Based
✅ Balance entre técnico y funcional
```

### Desventajas

```
❌ Puede crear anidación profunda
❌ No siempre está claro dónde poner un archivo
❌ Carpetas "common" se pueden llenar mucho
❌ Aún requiere navegar entre carpetas técnicas
```

### Cuándo usarla

```
✅ Proyectos medianos (50-200 archivos)
✅ Equipos de 3-8 desarrolladores
✅ Aplicaciones con varias funcionalidades definidas
✅ Transición hacia arquitectura modular
✅ Cuando "por tipo" ya no escala bien
```

### Ejemplo real: E-commerce mediano

```
ecommerce-app/
├── src/
│   ├── components/
│   │   ├── common/
│   │   │   ├── Button/
│   │   │   │   ├── Button.jsx
│   │   │   │   ├── Button.test.js
│   │   │   │   └── Button.module.css
│   │   │   └── Input/
│   │   ├── auth/
│   │   │   ├── LoginForm/
│   │   │   └── RegisterForm/
│   │   ├── products/
│   │   │   ├── ProductCard/
│   │   │   ├── ProductList/
│   │   │   └── ProductFilters/
│   │   └── cart/
│   │       ├── CartItem/
│   │       └── CartSummary/
│   ├── hooks/
│   │   ├── auth/
│   │   ├── products/
│   │   └── cart/
│   ├── services/
│   │   ├── api.js
│   │   ├── authService.js
│   │   ├── productService.js
│   │   └── cartService.js
│   └── pages/
│       ├── HomePage.jsx
│       ├── ProductsPage.jsx
│       └── CheckoutPage.jsx
└── package.json
```

## Estrategia 3: Screaming Architecture (Feature-Based)

### Concepto

Organizar carpetas según **qué hace la aplicación** (funcionalidades de negocio).

**Filosofía:** La estructura grita de qué trata tu aplicación, no qué frameworks usa.

### Ejemplo: Proyecto React grande

```
src/
├── features/
│   ├── auth/
│   │   ├── components/
│   │   │   ├── LoginForm.jsx
│   │   │   ├── RegisterForm.jsx
│   │   │   ├── ForgotPassword.jsx
│   │   │   └── OAuthButtons.jsx
│   │   ├── hooks/
│   │   │   ├── useAuth.js
│   │   │   ├── useLogin.js
│   │   │   └── useRegister.js
│   │   ├── services/
│   │   │   ├── authService.js
│   │   │   └── tokenService.js
│   │   ├── store/
│   │   │   └── authSlice.js
│   │   ├── types/
│   │   │   └── auth.types.ts
│   │   ├── utils/
│   │   │   └── tokenValidation.js
│   │   └── index.js       # Public API del módulo
│   ├── user/
│   │   ├── components/
│   │   │   ├── UserProfile.jsx
│   │   │   ├── UserSettings.jsx
│   │   │   ├── UserAvatar.jsx
│   │   │   └── UserList.jsx
│   │   ├── hooks/
│   │   │   ├── useUser.js
│   │   │   └── useUserProfile.js
│   │   ├── services/
│   │   │   └── userService.js
│   │   ├── store/
│   │   │   └── userSlice.js
│   │   └── index.js
│   ├── products/
│   │   ├── components/
│   │   │   ├── ProductCard.jsx
│   │   │   ├── ProductList.jsx
│   │   │   ├── ProductDetail.jsx
│   │   │   ├── ProductFilters.jsx
│   │   │   └── ProductSearch.jsx
│   │   ├── hooks/
│   │   │   ├── useProducts.js
│   │   │   ├── useProductDetail.js
│   │   │   └── useProductFilters.js
│   │   ├── services/
│   │   │   └── productService.js
│   │   ├── store/
│   │   │   └── productSlice.js
│   │   └── index.js
│   ├── cart/
│   │   ├── components/
│   │   │   ├── CartItem.jsx
│   │   │   ├── CartSummary.jsx
│   │   │   └── CartButton.jsx
│   │   ├── hooks/
│   │   │   ├── useCart.js
│   │   │   └── useCartActions.js
│   │   ├── services/
│   │   │   └── cartService.js
│   │   ├── store/
│   │   │   └── cartSlice.js
│   │   └── index.js
│   ├── checkout/
│   │   ├── components/
│   │   │   ├── CheckoutForm.jsx
│   │   │   ├── PaymentForm.jsx
│   │   │   ├── ShippingForm.jsx
│   │   │   └── OrderSummary.jsx
│   │   ├── hooks/
│   │   │   └── useCheckout.js
│   │   ├── services/
│   │   │   ├── checkoutService.js
│   │   │   └── paymentService.js
│   │   └── index.js
│   └── dashboard/
│       ├── components/
│       │   ├── DashboardStats.jsx
│       │   ├── RecentOrders.jsx
│       │   └── ActivityFeed.jsx
│       ├── hooks/
│       │   └── useDashboard.js
│       ├── services/
│       │   └── dashboardService.js
│       └── index.js
├── shared/
│   ├── components/
│   │   ├── Button/
│   │   ├── Input/
│   │   ├── Modal/
│   │   ├── Card/
│   │   └── Loading/
│   ├── hooks/
│   │   ├── useFetch.js
│   │   ├── useDebounce.js
│   │   └── useLocalStorage.js
│   ├── utils/
│   │   ├── formatters.js
│   │   ├── validators.js
│   │   └── constants.js
│   └── styles/
│       ├── global.css
│       └── variables.css
├── core/
│   ├── api/
│   │   ├── client.js
│   │   └── interceptors.js
│   ├── store/
│   │   └── store.js
│   └── router/
│       └── routes.js
├── pages/
│   ├── HomePage.jsx
│   ├── LoginPage.jsx
│   ├── ProductsPage.jsx
│   ├── CheckoutPage.jsx
│   └── DashboardPage.jsx
└── App.jsx
```

### Ejemplo: Proyecto Node.js grande

```
project-root/
├── src/
│   ├── modules/
│   │   ├── auth/
│   │   │   ├── auth.controller.js
│   │   │   ├── auth.service.js
│   │   │   ├── auth.routes.js
│   │   │   ├── auth.middleware.js
│   │   │   ├── auth.validation.js
│   │   │   ├── models/
│   │   │   │   └── User.js
│   │   │   ├── dto/
│   │   │   │   ├── loginDto.js
│   │   │   │   └── registerDto.js
│   │   │   └── index.js
│   │   ├── users/
│   │   │   ├── users.controller.js
│   │   │   ├── users.service.js
│   │   │   ├── users.routes.js
│   │   │   ├── users.validation.js
│   │   │   ├── models/
│   │   │   │   └── UserProfile.js
│   │   │   └── index.js
│   │   ├── products/
│   │   │   ├── products.controller.js
│   │   │   ├── products.service.js
│   │   │   ├── products.routes.js
│   │   │   ├── products.validation.js
│   │   │   ├── models/
│   │   │   │   ├── Product.js
│   │   │   │   └── Category.js
│   │   │   └── index.js
│   │   ├── orders/
│   │   │   ├── orders.controller.js
│   │   │   ├── orders.service.js
│   │   │   ├── orders.routes.js
│   │   │   ├── models/
│   │   │   │   ├── Order.js
│   │   │   │   └── OrderItem.js
│   │   │   └── index.js
│   │   ├── payments/
│   │   │   ├── payments.controller.js
│   │   │   ├── payments.service.js
│   │   │   ├── payments.routes.js
│   │   │   ├── providers/
│   │   │   │   ├── stripe.provider.js
│   │   │   │   └── paypal.provider.js
│   │   │   ├── models/
│   │   │   │   └── Payment.js
│   │   │   └── index.js
│   │   └── notifications/
│   │       ├── notifications.service.js
│   │       ├── channels/
│   │       │   ├── email.channel.js
│   │       │   ├── sms.channel.js
│   │       │   └── push.channel.js
│   │       └── index.js
│   ├── shared/
│   │   ├── middleware/
│   │   │   ├── errorHandler.js
│   │   │   ├── logger.js
│   │   │   └── rateLimiter.js
│   │   ├── utils/
│   │   │   ├── database.js
│   │   │   ├── logger.js
│   │   │   └── helpers.js
│   │   ├── constants/
│   │   │   └── errorCodes.js
│   │   └── types/
│   │       └── common.types.ts
│   ├── config/
│   │   ├── database.js
│   │   ├── env.js
│   │   └── app.js
│   └── app.js
├── tests/
│   ├── unit/
│   └── integration/
└── package.json
```

### Ventajas

```
✅ La estructura "grita" de qué trata el negocio
✅ Máxima cohesión: todo relacionado está junto
✅ Fácil encontrar y modificar funcionalidades
✅ Escala perfectamente en proyectos grandes
✅ Facilita trabajo en equipo (equipos por feature)
✅ Permite lazy loading y code splitting por feature
✅ Aislamiento y bajo acoplamiento
✅ Testing más fácil y organizado
✅ Onboarding más rápido
✅ Migración incremental de features
```

### Desventajas

```
❌ Más complejo al inicio
❌ Requiere disciplina del equipo
❌ Puede haber duplicación de código
❌ Necesita buenos contratos entre módulos
❌ Curva de aprendizaje más alta
```

### Cuándo usarla

```
✅ Proyectos grandes (200+ archivos)
✅ Equipos medianos a grandes (8+ devs)
✅ Aplicaciones complejas con múltiples dominios
✅ Proyectos con largo ciclo de vida
✅ Arquitecturas modulares y microservicios
✅ Domain-Driven Design (DDD)
```

### Ejemplo real: Plataforma SaaS compleja

```
saas-platform/
├── src/
│   ├── features/
│   │   ├── authentication/
│   │   │   ├── components/
│   │   │   ├── hooks/
│   │   │   ├── services/
│   │   │   ├── store/
│   │   │   └── index.js
│   │   ├── billing/
│   │   │   ├── components/
│   │   │   │   ├── SubscriptionPlans.jsx
│   │   │   │   ├── PaymentMethods.jsx
│   │   │   │   └── InvoiceHistory.jsx
│   │   │   ├── hooks/
│   │   │   ├── services/
│   │   │   │   ├── stripeService.js
│   │   │   │   └── invoiceService.js
│   │   │   └── index.js
│   │   ├── analytics/
│   │   │   ├── components/
│   │   │   │   ├── AnalyticsDashboard.jsx
│   │   │   │   ├── Charts/
│   │   │   │   └── Reports/
│   │   │   ├── hooks/
│   │   │   ├── services/
│   │   │   └── index.js
│   │   ├── team-management/
│   │   │   ├── components/
│   │   │   │   ├── TeamList.jsx
│   │   │   │   ├── MemberInvite.jsx
│   │   │   │   └── RolesPermissions.jsx
│   │   │   ├── hooks/
│   │   │   ├── services/
│   │   │   └── index.js
│   │   └── integrations/
│   │       ├── components/
│   │       ├── providers/
│   │       │   ├── slack/
│   │       │   ├── github/
│   │       │   └── zapier/
│   │       └── index.js
│   ├── shared/
│   │   ├── components/
│   │   ├── hooks/
│   │   └── utils/
│   └── core/
│       ├── api/
│       ├── store/
│       └── router/
└── package.json
```

## Public API Pattern (módulos encapsulados)

### Concepto

Cada feature expone solo lo necesario mediante un archivo `index.js`.

```javascript
// features/auth/index.js

// Exportar solo lo público
export { LoginForm, RegisterForm } from './components';
export { useAuth, useLogin } from './hooks';
export { default as authService } from './services/authService';

// No exportar implementaciones internas
// - authSlice.js (solo para Redux interno)
// - tokenValidation.js (utilidad privada)
```

### Consumo

```javascript
// En otra parte de la app
import { useAuth, LoginForm } from '@/features/auth';

// NO hacer esto:
// import { useAuth } from '@/features/auth/hooks/useAuth'; ❌
```

### Ventajas

```
✅ Encapsulación de módulos
✅ Fácil refactorizar internamente
✅ API clara y controlada
✅ Evita dependencias no deseadas
```

## Comparación de las tres estrategias

### Proyecto pequeño (20 archivos)

```
Por Tipo            ⭐⭐⭐⭐⭐ Perfecto
Por Tipo y Feature  ⭐⭐⭐ Innecesario
Screaming Arch      ⭐ Overkill
```

### Proyecto mediano (100 archivos)

```
Por Tipo            ⭐⭐ Empieza a ser caótico
Por Tipo y Feature  ⭐⭐⭐⭐⭐ Ideal
Screaming Arch      ⭐⭐⭐⭐ Buena opción
```

### Proyecto grande (500+ archivos)

```
Por Tipo            ⭐ Inmanejable
Por Tipo y Feature  ⭐⭐⭐ Funciona pero limitado
Screaming Arch      ⭐⭐⭐⭐⭐ La mejor opción
```

## Migración entre estrategias

### De "Por Tipo" a "Por Tipo y Feature"

```bash
# Antes
src/
├── components/
│   ├── LoginForm.jsx
│   ├── ProductCard.jsx
│   └── CartItem.jsx

# Después
src/
├── components/
│   ├── auth/
│   │   └── LoginForm.jsx
│   ├── products/
│   │   └── ProductCard.jsx
│   └── cart/
│       └── CartItem.jsx
```

**Pasos:**

1. Identificar agrupaciones lógicas de archivos
2. Crear subcarpetas por feature
3. Mover archivos relacionados
4. Actualizar imports
5. Probar que todo funcione

### De "Por Tipo y Feature" a "Screaming Architecture"

```bash
# Antes
src/
├── components/
│   └── auth/
│       └── LoginForm.jsx
├── hooks/
│   └── auth/
│       └── useAuth.js
└── services/
    └── auth/
        └── authService.js

# Después
src/
└── features/
    └── auth/
        ├── components/
        │   └── LoginForm.jsx
        ├── hooks/
        │   └── useAuth.js
        ├── services/
        │   └── authService.js
        └── index.js
```

**Pasos:**

1. Crear carpeta `features/`
2. Para cada feature, crear su carpeta
3. Mover todos los archivos relacionados juntos
4. Crear archivo `index.js` con public API
5. Actualizar todos los imports
6. Migrar feature por feature (incremental)

## Mejores prácticas generales

### 1. Consistencia

```
✅ Elige una estrategia y mantenla en todo el proyecto
✅ Documenta las decisiones en un README.md
✅ Usa herramientas de linting para forzar la estructura
```

### 2. Colocation

```javascript
// Colocar archivos relacionados juntos
Button/
├── Button.jsx          // Componente
├── Button.test.js      // Tests
├── Button.module.css   // Estilos
├── Button.stories.js   // Storybook
└── index.js            // Export
```

### 3. Evitar anidación profunda

```bash
# ❌ Mal: muy profundo
src/features/ecommerce/products/components/list/items/card/

# ✅ Bien: máximo 3-4 niveles
src/features/products/components/ProductCard/
```

### 4. Carpeta "shared" vs "common"

```
shared/    → Código reutilizable sin lógica de negocio
common/    → Igual que shared (preferir "shared")
core/      → Funcionalidad central de la app
lib/       → Wrappers de librerías externas
utils/     → Utilidades puras (formatters, validators)
```

### 5. Tests junto al código

```
Button/
├── Button.jsx
├── Button.test.js     ✅
└── Button.module.css

tests/
└── Button.test.js     ❌ Separado
```

### 6. Nomenclatura clara

```javascript
// ✅ Nombres descriptivos
features/user-management/
features/payment-processing/
features/analytics-dashboard/

// ❌ Nombres ambiguos
features/stuff/
features/things/
features/module1/
```

## Herramientas útiles

### ESLint plugin para imports

```bash
npm install eslint-plugin-import --save-dev
```

```javascript
// .eslintrc.js
module.exports = {
  plugins: ['import'],
  rules: {
    'import/order': ['error', {
      groups: [
        'builtin',   // Node modules
        'external',  // npm packages
        'internal',  // Alias paths
        'parent',    // ../
        'sibling',   // ./
        'index'      // ./index
      ]
    }]
  }
};
```

### Plop.js para generar módulos

```bash
npm install --save-dev plop
```

```javascript
// plopfile.js
module.exports = function (plop) {
  plop.setGenerator('feature', {
    description: 'Create a new feature module',
    prompts: [{
      type: 'input',
      name: 'name',
      message: 'Feature name:'
    }],
    actions: [
      {
        type: 'add',
        path: 'src/features/{{name}}/components/.gitkeep'
      },
      {
        type: 'add',
        path: 'src/features/{{name}}/hooks/.gitkeep'
      },
      {
        type: 'add',
        path: 'src/features/{{name}}/services/.gitkeep'
      },
      {
        type: 'add',
        path: 'src/features/{{name}}/index.js',
        template: '// Public API for {{name}} feature\n'
      }
    ]
  });
};
```

```bash
# Usar
npm run plop feature
```

### Path aliases en JavaScript

```javascript
// jsconfig.json (React) o tsconfig.json (TypeScript)
{
  "compilerOptions": {
    "baseUrl": "src",
    "paths": {
      "@/features/*": ["features/*"],
      "@/shared/*": ["shared/*"],
      "@/core/*": ["core/*"]
    }
  }
}
```

```javascript
// Imports limpios
import { useAuth } from '@/features/auth';
import { Button } from '@/shared/components';
```

## Casos de estudio

### Caso 1: Startup MVP (3 meses)

**Elección:** Por Tipo

**Razón:**
- Equipo pequeño (2 devs)
- 30 archivos totales
- Velocidad > Escalabilidad
- Todos conocen el código completo

### Caso 2: Producto establecido (1 año)

**Elección:** Por Tipo y Feature

**Razón:**
- Equipo mediano (5 devs)
- 150 archivos
- Balance entre simplicidad y organización
- Aún manejable

### Caso 3: Plataforma enterprise (3+ años)

**Elección:** Screaming Architecture

**Razón:**
- Equipo grande (15+ devs)
- 800+ archivos
- Múltiples dominios de negocio
- Equipos especializados por feature
- Necesidad de modularidad extrema

## Conclusión

No existe una "bala de plata" (silver bullet) en arquitectura de software.

### Reglas generales

```
< 50 archivos     → Por Tipo
50-200 archivos   → Por Tipo y Feature
200+ archivos     → Screaming Architecture
```

### Factores de decisión

```
✅ Tamaño del proyecto
✅ Tamaño del equipo
✅ Complejidad del dominio
✅ Ciclo de vida esperado
✅ Experiencia del equipo
```

### Principio fundamental

> "La arquitectura debe gritar de qué trata la aplicación, no qué frameworks usa."
> — Uncle Bob (Robert C. Martin)

### Siguiente paso

```
1. Evalúa tu proyecto actual
2. Identifica los problemas de organización
3. Elige la estrategia apropiada
4. Migra incrementalmente si es necesario
5. Documenta la decisión
6. Mantén la consistencia
```

---

**Fecha:** 03-2023  
**Referencia:** [Arquitectura de carpetas en proyectos de software](https://www.youtube.com)