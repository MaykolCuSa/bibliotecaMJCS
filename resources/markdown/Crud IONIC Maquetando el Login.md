# Diseñar pantalla de login en Ionic con Angular

Guía completa para crear y diseñar una pantalla de login profesional en Ionic utilizando componentes nativos de Ionic (ion-input, ion-button, ion-item), configuración de routing para establecer login como página inicial, y mejores prácticas de UI/UX para formularios de autenticación móvil.

## Introducción

La pantalla de login es el punto de entrada de tu aplicación. Es crucial que sea intuitiva, atractiva y funcional. En esta guía aprenderás a crear un login completo usando los componentes nativos de Ionic que se adaptan automáticamente al estilo de iOS y Android.

```
🎨 Componentes que usaremos:

ion-content: Contenedor principal scrollable
ion-card: Tarjeta para agrupar elementos
ion-item: Contenedor para inputs
ion-label: Etiquetas de campos
ion-input: Campos de texto
ion-button: Botones de acción
ion-toolbar: Barra superior
ion-icon: Iconos

🎯 Características del login:
✅ Diseño responsive (móvil + tablet)
✅ Inputs con labels flotantes
✅ Validación visual
✅ Iconos descriptivos
✅ Colores de tema personalizados
✅ Navegación entre pantallas
```

**Login móvil vs web:**

```
📱 Consideraciones móviles:

Tamaño de touch targets:
- Mínimo 44x44 px (iOS)
- Mínimo 48x48 px (Android)
- Ionic lo maneja automáticamente

Teclado virtual:
- Ocupa ~50% de la pantalla
- Scroll automático al input activo
- Botón "Done" para cerrar teclado

Tipografía:
- Font size mínimo: 16px (evita zoom en iOS)
- Contraste adecuado (WCAG AA)

Biometría:
- Touch ID / Face ID (iOS)
- Fingerprint (Android)
- Implementar en siguiente fase
```

## Estructura de carpetas

```
src/app/
├── login/                    ⭐ Nueva página que crearemos
│   ├── login.page.html       (Template)
│   ├── login.page.scss       (Estilos)
│   ├── login.page.ts         (Lógica)
│   ├── login.module.ts       (Módulo)
│   └── login-routing.module.ts
├── home/                     (Página principal)
├── app-routing.module.ts     ⭐ Modificaremos
├── app.component.ts
└── app.module.ts
```

## Paso 1: Generar página de login

### Usar Ionic CLI

```bash
# Navegar al proyecto
cd mi-app-crud

# Generar página de login
ionic generate page login

# O con alias:
ionic g page login

# Con ruta específica:
ionic g page pages/login
```

**Output esperado:**

```
CREATE src/app/login/login.module.ts
CREATE src/app/login/login.page.scss
CREATE src/app/login/login.page.html
CREATE src/app/login/login-routing.module.ts
CREATE src/app/login/login.page.spec.ts
CREATE src/app/login/login.page.ts
UPDATE src/app/app-routing.module.ts
```

**¿Qué genera automáticamente?**

```typescript
// login.module.ts - Módulo de la página
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { LoginPageRoutingModule } from './login-routing.module';
import { LoginPage } from './login.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    LoginPageRoutingModule
  ],
  declarations: [LoginPage]
})
export class LoginPageModule {}
```

```typescript
// login-routing.module.ts - Ruta de la página
import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { LoginPage } from './login.page';

const routes: Routes = [
  {
    path: '',
    component: LoginPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class LoginPageRoutingModule {}
```

```typescript
// login.page.ts - Componente inicial
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
})
export class LoginPage implements OnInit {
  
  constructor() { }

  ngOnInit() {
  }

}
```

## Paso 2: Configurar routing inicial

### Modificar app-routing.module.ts

```typescript
// src/app/app-routing.module.ts
import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',  // ✅ Cambiar de 'home' a 'login'
    pathMatch: 'full'
  },
  {
    path: 'home',
    loadChildren: () => import('./home/home.module').then(m => m.HomePageModule)
  },
  {
    path: 'login',
    loadChildren: () => import('./login/login.module').then(m => m.LoginPageModule)
  }
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule {}
```

**Explicación del routing:**

```typescript
/**
 * Lazy loading de módulos:
 * 
 * loadChildren: () => import('./ruta').then(m => m.Modulo)
 * 
 * Ventajas:
 * - Carga módulos solo cuando se necesitan
 * - Reduce tiempo de carga inicial
 * - Mejora performance
 * 
 * redirectTo: 'login'
 * - Al abrir app (ruta ''), redirige a login
 * - pathMatch: 'full' asegura match exacto
 */

// Ruta con parámetros:
{
  path: 'detalle/:id',
  loadChildren: () => import('./detalle/detalle.module').then(m => m.DetallePageModule)
}

// Ruta con wildcard (404):
{
  path: '**',
  redirectTo: 'login'
}
```

## Paso 3: Diseñar la interfaz

### login.page.html - Versión básica

```html
<!-- src/app/login/login.page.html -->
<ion-header [translucent]="true">
  <ion-toolbar color="success">
    <ion-title>
      <ion-icon name="log-in-outline"></ion-icon>
      Iniciar Sesión
    </ion-title>
  </ion-toolbar>
</ion-header>

<ion-content [fullscreen]="true" class="ion-padding">
  
  <!-- Logo o imagen de app -->
  <div class="logo-container">
    <ion-icon name="shield-checkmark" color="success" size="large"></ion-icon>
    <h1>Mi App CRUD</h1>
  </div>

  <!-- Formulario de login -->
  <ion-card>
    <ion-card-content>
      
      <!-- Campo Email -->
      <ion-item>
        <ion-label position="floating">
          <ion-icon name="mail-outline"></ion-icon>
          Correo electrónico
        </ion-label>
        <ion-input 
          type="email" 
          placeholder="usuario@ejemplo.com">
        </ion-input>
      </ion-item>
      
      <!-- Campo Password -->
      <ion-item>
        <ion-label position="floating">
          <ion-icon name="lock-closed-outline"></ion-icon>
          Contraseña
        </ion-label>
        <ion-input 
          type="password" 
          placeholder="••••••••">
        </ion-input>
      </ion-item>

      <!-- Botón Acceder -->
      <ion-button 
        expand="block" 
        color="primary" 
        class="ion-margin-top">
        Acceder
      </ion-button>

      <!-- Botón Registrarse -->
      <ion-button 
        expand="block" 
        fill="outline" 
        color="secondary" 
        class="ion-margin-top">
        Registrarse
      </ion-button>

      <!-- Recuperar contraseña -->
      <div class="forgot-password">
        <ion-text color="medium">
          <small>¿Olvidaste tu contraseña?</small>
        </ion-text>
      </div>

    </ion-card-content>
  </ion-card>

</ion-content>
```

### login.page.html - Versión completa con validación

```html
<!-- src/app/login/login.page.html -->
<ion-header [translucent]="true">
  <ion-toolbar color="success">
    <ion-title>
      <ion-icon name="log-in-outline" slot="start"></ion-icon>
      Iniciar Sesión
    </ion-title>
  </ion-toolbar>
</ion-header>

<ion-content [fullscreen]="true" class="ion-padding">
  
  <!-- Header con logo -->
  <div class="header-section">
    <div class="logo-container">
      <ion-icon name="shield-checkmark" color="success"></ion-icon>
    </div>
    <h1>Bienvenido</h1>
    <p class="subtitle">Ingresa tus credenciales para continuar</p>
  </div>

  <!-- Formulario -->
  <form [formGroup]="loginForm" (ngSubmit)="onSubmit()">
    
    <ion-card class="login-card">
      <ion-card-content>
        
        <!-- Email -->
        <ion-item 
          lines="none" 
          class="input-item"
          [class.ion-invalid]="isFieldInvalid('email')"
          [class.ion-valid]="isFieldValid('email')">
          <ion-label position="floating">
            <ion-icon name="mail-outline"></ion-icon>
            Correo electrónico
          </ion-label>
          <ion-input 
            type="email" 
            formControlName="email"
            placeholder="usuario@ejemplo.com"
            clearInput="true">
          </ion-input>
        </ion-item>
        
        <!-- Error Email -->
        <div class="error-message" *ngIf="isFieldInvalid('email')">
          <ion-text color="danger">
            <small *ngIf="loginForm.get('email')?.errors?.['required']">
              El correo es obligatorio
            </small>
            <small *ngIf="loginForm.get('email')?.errors?.['email']">
              Ingresa un correo válido
            </small>
          </ion-text>
        </div>

        <!-- Password -->
        <ion-item 
          lines="none" 
          class="input-item"
          [class.ion-invalid]="isFieldInvalid('password')"
          [class.ion-valid]="isFieldValid('password')">
          <ion-label position="floating">
            <ion-icon name="lock-closed-outline"></ion-icon>
            Contraseña
          </ion-label>
          <ion-input 
            [type]="showPassword ? 'text' : 'password'" 
            formControlName="password"
            placeholder="••••••••">
          </ion-input>
          <ion-button 
            slot="end" 
            fill="clear" 
            (click)="togglePassword()">
            <ion-icon 
              slot="icon-only" 
              [name]="showPassword ? 'eye-off-outline' : 'eye-outline'">
            </ion-icon>
          </ion-button>
        </ion-item>
        
        <!-- Error Password -->
        <div class="error-message" *ngIf="isFieldInvalid('password')">
          <ion-text color="danger">
            <small *ngIf="loginForm.get('password')?.errors?.['required']">
              La contraseña es obligatoria
            </small>
            <small *ngIf="loginForm.get('password')?.errors?.['minlength']">
              Mínimo 6 caracteres
            </small>
          </ion-text>
        </div>

        <!-- Remember me -->
        <ion-item lines="none" class="remember-item">
          <ion-checkbox 
            slot="start" 
            formControlName="rememberMe">
          </ion-checkbox>
          <ion-label>Recordarme</ion-label>
        </ion-item>

        <!-- Botones -->
        <div class="buttons-section">
          
          <!-- Botón Login -->
          <ion-button 
            expand="block" 
            type="submit"
            [disabled]="loginForm.invalid || isLoading"
            class="login-button">
            <ion-spinner name="crescent" *ngIf="isLoading"></ion-spinner>
            <span *ngIf="!isLoading">Acceder</span>
          </ion-button>

          <!-- Botón Registro -->
          <ion-button 
            expand="block" 
            fill="outline" 
            color="secondary"
            (click)="goToRegister()"
            [disabled]="isLoading">
            <ion-icon name="person-add-outline" slot="start"></ion-icon>
            Crear cuenta
          </ion-button>

        </div>

        <!-- Enlaces -->
        <div class="footer-links">
          <ion-text color="medium" (click)="forgotPassword()">
            <small>¿Olvidaste tu contraseña?</small>
          </ion-text>
        </div>

      </ion-card-content>
    </ion-card>

  </form>

  <!-- Divider -->
  <div class="divider-section">
    <div class="divider-line"></div>
    <ion-text color="medium">
      <small>o continúa con</small>
    </ion-text>
    <div class="divider-line"></div>
  </div>

  <!-- Social Login -->
  <div class="social-login">
    <ion-button fill="outline" color="dark" (click)="loginWithGoogle()">
      <ion-icon name="logo-google" slot="start"></ion-icon>
      Google
    </ion-button>
    <ion-button fill="outline" color="dark" (click)="loginWithFacebook()">
      <ion-icon name="logo-facebook" slot="start"></ion-icon>
      Facebook
    </ion-button>
  </div>

</ion-content>
```

### login.page.ts - Lógica del componente

```typescript
// src/app/login/login.page.ts
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AlertController, LoadingController, ToastController } from '@ionic/angular';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
})
export class LoginPage implements OnInit {
  
  loginForm!: FormGroup;
  showPassword = false;
  isLoading = false;

  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private alertController: AlertController,
    private loadingController: LoadingController,
    private toastController: ToastController
  ) {}

  ngOnInit() {
    this.initForm();
  }

  /**
   * Inicializar formulario reactivo
   */
  initForm() {
    this.loginForm = this.formBuilder.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      rememberMe: [false]
    });
  }

  /**
   * Verificar si campo es inválido y fue tocado
   */
  isFieldInvalid(fieldName: string): boolean {
    const field = this.loginForm.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  /**
   * Verificar si campo es válido y fue tocado
   */
  isFieldValid(fieldName: string): boolean {
    const field = this.loginForm.get(fieldName);
    return !!(field && field.valid && (field.dirty || field.touched));
  }

  /**
   * Toggle mostrar/ocultar contraseña
   */
  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  /**
   * Submit del formulario
   */
  async onSubmit() {
    if (this.loginForm.valid) {
      const { email, password, rememberMe } = this.loginForm.value;
      
      this.isLoading = true;
      const loading = await this.loadingController.create({
        message: 'Iniciando sesión...',
        spinner: 'crescent'
      });
      await loading.present();

      try {
        // Simular llamada a API (reemplazar con servicio real)
        await this.simulateLogin(email, password);
        
        // Guardar sesión si "recordarme" está activo
        if (rememberMe) {
          localStorage.setItem('rememberMe', 'true');
          localStorage.setItem('userEmail', email);
        }

        await loading.dismiss();
        this.isLoading = false;

        // Mostrar toast de éxito
        await this.showToast('¡Bienvenido!', 'success');

        // Navegar a home
        this.router.navigate(['/home']);

      } catch (error) {
        await loading.dismiss();
        this.isLoading = false;
        
        // Mostrar error
        await this.showAlert('Error', 'Credenciales incorrectas. Intenta de nuevo.');
      }
    } else {
      // Marcar todos los campos como tocados para mostrar errores
      Object.keys(this.loginForm.controls).forEach(key => {
        this.loginForm.get(key)?.markAsTouched();
      });
    }
  }

  /**
   * Simular login (reemplazar con AuthService real)
   */
  private simulateLogin(email: string, password: string): Promise<void> {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Validación dummy
        if (email === 'usuario@ejemplo.com' && password === '123456') {
          resolve();
        } else {
          reject(new Error('Invalid credentials'));
        }
      }, 2000);
    });
  }

  /**
   * Navegar a registro
   */
  goToRegister() {
    this.router.navigate(['/register']);
  }

  /**
   * Recuperar contraseña
   */
  async forgotPassword() {
    const alert = await this.alertController.create({
      header: 'Recuperar contraseña',
      message: 'Ingresa tu correo electrónico',
      inputs: [
        {
          name: 'email',
          type: 'email',
          placeholder: 'usuario@ejemplo.com'
        }
      ],
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel'
        },
        {
          text: 'Enviar',
          handler: async (data) => {
            if (data.email) {
              await this.showToast(
                'Se ha enviado un enlace de recuperación a tu correo',
                'success'
              );
            }
          }
        }
      ]
    });

    await alert.present();
  }

  /**
   * Login con Google (implementar OAuth)
   */
  async loginWithGoogle() {
    await this.showToast('Función en desarrollo', 'warning');
    // TODO: Implementar Google OAuth
  }

  /**
   * Login con Facebook (implementar OAuth)
   */
  async loginWithFacebook() {
    await this.showToast('Función en desarrollo', 'warning');
    // TODO: Implementar Facebook OAuth
  }

  /**
   * Mostrar alert
   */
  private async showAlert(header: string, message: string) {
    const alert = await this.alertController.create({
      header,
      message,
      buttons: ['OK']
    });
    await alert.present();
  }

  /**
   * Mostrar toast
   */
  private async showToast(message: string, color: string = 'primary') {
    const toast = await this.toastController.create({
      message,
      duration: 2000,
      position: 'top',
      color
    });
    await toast.present();
  }
}
```

### Actualizar login.module.ts para Reactive Forms

```typescript
// src/app/login/login.module.ts
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';  // ✅ Agregar
import { IonicModule } from '@ionic/angular';
import { LoginPageRoutingModule } from './login-routing.module';
import { LoginPage } from './login.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,  // ✅ Importar para formularios reactivos
    IonicModule,
    LoginPageRoutingModule
  ],
  declarations: [LoginPage]
})
export class LoginPageModule {}
```

## Paso 4: Estilos personalizados

### login.page.scss - Estilos completos

```scss
// src/app/login/login.page.scss

ion-content {
  --background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  
  // Para fondos sólidos:
  // --background: var(--ion-color-light);
}

// Header section
.header-section {
  text-align: center;
  padding: 40px 0 30px;
  
  .logo-container {
    margin-bottom: 20px;
    
    ion-icon {
      font-size: 80px;
      filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.2));
    }
  }
  
  h1 {
    color: white;
    font-size: 28px;
    font-weight: 700;
    margin: 0 0 8px;
  }
  
  .subtitle {
    color: rgba(255, 255, 255, 0.8);
    font-size: 14px;
    margin: 0;
  }
}

// Login card
.login-card {
  border-radius: 20px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
  margin: 0;
  
  ion-card-content {
    padding: 30px 20px;
  }
}

// Input items
.input-item {
  --background: #f5f5f5;
  --border-radius: 12px;
  --padding-start: 16px;
  --padding-end: 16px;
  margin-bottom: 20px;
  border-radius: 12px;
  
  ion-label {
    margin-bottom: 8px;
    font-weight: 500;
    
    ion-icon {
      margin-right: 8px;
      font-size: 18px;
      vertical-align: middle;
    }
  }
  
  ion-input {
    --padding-top: 12px;
    --padding-bottom: 12px;
  }
  
  // Estado inválido
  &.ion-invalid {
    --background: #ffe6e6;
    border: 1px solid var(--ion-color-danger);
  }
  
  // Estado válido
  &.ion-valid {
    --background: #e6f7e6;
    border: 1px solid var(--ion-color-success);
  }
}

// Mensajes de error
.error-message {
  padding: 0 16px 10px;
  
  small {
    font-size: 12px;
  }
}

// Remember me
.remember-item {
  --background: transparent;
  --padding-start: 0;
  margin-bottom: 20px;
  
  ion-label {
    margin-left: 12px;
    font-size: 14px;
  }
}

// Botones
.buttons-section {
  margin-top: 30px;
  
  .login-button {
    --background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
    --border-radius: 12px;
    height: 50px;
    font-weight: 600;
    text-transform: none;
    font-size: 16px;
    margin-bottom: 12px;
    
    ion-spinner {
      margin-right: 8px;
    }
  }
  
  ion-button[fill="outline"] {
    --border-radius: 12px;
    height: 50px;
    font-weight: 600;
    text-transform: none;
    font-size: 16px;
  }
}

// Footer links
.footer-links {
  text-align: center;
  margin-top: 20px;
  
  ion-text {
    cursor: pointer;
    text-decoration: underline;
    
    &:hover {
      color: var(--ion-color-primary);
    }
  }
}

// Divider
.divider-section {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  margin: 30px 0;
  
  .divider-line {
    flex: 1;
    height: 1px;
    background: rgba(255, 255, 255, 0.3);
  }
  
  ion-text {
    white-space: nowrap;
    color: rgba(255, 255, 255, 0.7);
  }
}

// Social login
.social-login {
  display: flex;
  gap: 12px;
  margin-bottom: 30px;
  
  ion-button {
    flex: 1;
    --border-radius: 12px;
    --background: white;
    --color: #333;
    height: 48px;
    font-weight: 600;
    text-transform: none;
  }
}

// Responsive
@media (min-width: 768px) {
  .login-card {
    max-width: 500px;
    margin: 0 auto;
  }
}
```

### Estilos alternativos (minimalista)

```scss
// Versión minimalista blanca
ion-content {
  --background: white;
}

.header-section {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 60px 20px 40px;
  border-radius: 0 0 30px 30px;
  
  h1, .subtitle {
    color: white;
  }
  
  .logo-container ion-icon {
    color: white;
  }
}

.login-card {
  margin-top: -30px;
  position: relative;
  z-index: 10;
}
```

## Componentes Ionic explicados

### ion-item

```html
<!-- Líneas (borders) -->
<ion-item lines="full">Full border</ion-item>
<ion-item lines="inset">Inset border</ion-item>
<ion-item lines="none">Sin border</ion-item>

<!-- Colores -->
<ion-item color="primary">Con color</ion-item>

<!-- Detalle (flecha) -->
<ion-item detail="true">Con flecha</ion-item>

<!-- Button item (clickable) -->
<ion-item button (click)="doSomething()">Clickeable</ion-item>

<!-- Slots -->
<ion-item>
  <ion-icon name="star" slot="start"></ion-icon>
  <ion-label>Texto</ion-label>
  <ion-badge slot="end">5</ion-badge>
</ion-item>
```

### ion-label

```html
<!-- Posiciones -->
<ion-label position="fixed">Fixed</ion-label>
<ion-label position="floating">Floating</ion-label>
<ion-label position="stacked">Stacked</ion-label>

<!-- Fixed: Label fijo al lado del input -->
<!-- Floating: Label flota cuando input tiene focus -->
<!-- Stacked: Label siempre arriba del input -->

<!-- Colores -->
<ion-label color="primary">Texto</ion-label>
<ion-label color="danger">Error</ion-label>
```

### ion-input

```html
<!-- Tipos -->
<ion-input type="text"></ion-input>
<ion-input type="email"></ion-input>
<ion-input type="password"></ion-input>
<ion-input type="number"></ion-input>
<ion-input type="tel"></ion-input>
<ion-input type="url"></ion-input>

<!-- Atributos -->
<ion-input 
  placeholder="Texto aquí"
  clearInput="true"           <!-- Botón para limpiar -->
  readonly="false"
  disabled="false"
  maxlength="50"
  minlength="3"
  autocomplete="email"
  autocapitalize="sentences"
  spellcheck="true">
</ion-input>

<!-- Con FormControl -->
<ion-input [formControlName]="'email'"></ion-input>

<!-- Eventos -->
<ion-input 
  (ionInput)="onInput($event)"
  (ionChange)="onChange($event)"
  (ionFocus)="onFocus()"
  (ionBlur)="onBlur()">
</ion-input>
```

### ion-button

```html
<!-- Expand -->
<ion-button expand="full">Full width (sin margin)</ion-button>
<ion-button expand="block">Block (con margin)</ion-button>

<!-- Fill -->
<ion-button fill="solid">Sólido</ion-button>
<ion-button fill="outline">Outline</ion-button>
<ion-button fill="clear">Transparente</ion-button>

<!-- Size -->
<ion-button size="small">Pequeño</ion-button>
<ion-button size="default">Normal</ion-button>
<ion-button size="large">Grande</ion-button>

<!-- Shape -->
<ion-button shape="round">Redondeado</ion-button>

<!-- Con icono -->
<ion-button>
  <ion-icon slot="start" name="add"></ion-icon>
  Agregar
</ion-button>

<!-- Solo icono -->
<ion-button>
  <ion-icon slot="icon-only" name="star"></ion-icon>
</ion-button>

<!-- Estados -->
<ion-button [disabled]="true">Deshabilitado</ion-button>
```

## Validación de formularios

### Validadores comunes

```typescript
import { Validators } from '@angular/forms';

// Validadores built-in:
Validators.required                    // Obligatorio
Validators.email                       // Email válido
Validators.minLength(6)                // Mínimo caracteres
Validators.maxLength(50)               // Máximo caracteres
Validators.min(18)                     // Número mínimo
Validators.max(100)                    // Número máximo
Validators.pattern(/^[0-9]+$/)        // Regex personalizado

// Múltiples validadores:
this.formBuilder.group({
  email: ['', [
    Validators.required,
    Validators.email,
    Validators.maxLength(100)
  ]],
  password: ['', [
    Validators.required,
    Validators.minLength(8),
    Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/)
  ]]
});
```

### Validador personalizado

```typescript
// validators/custom-validators.ts
import { AbstractControl, ValidationErrors } from '@angular/forms';

export class CustomValidators {
  
  /**
   * Validar que contraseña tenga mayúscula, minúscula y número
   */
  static strongPassword(control: AbstractControl): ValidationErrors | null {
    const value = control.value;
    
    if (!value) {
      return null;
    }
    
    const hasUpperCase = /[A-Z]/.test(value);
    const hasLowerCase = /[a-z]/.test(value);
    const hasNumeric = /[0-9]/.test(value);
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(value);
    
    const passwordValid = hasUpperCase && hasLowerCase && hasNumeric;
    
    return passwordValid ? null : { strongPassword: true };
  }
  
  /**
   * Validar que dos campos coincidan (ej: confirmar contraseña)
   */
  static matchValues(matchTo: string) {
    return (control: AbstractControl): ValidationErrors | null => {
      return control.value === control.parent?.get(matchTo)?.value
        ? null
        : { matchValues: true };
    };
  }
}

// Uso:
this.formBuilder.group({
  password: ['', [
    Validators.required,
    CustomValidators.strongPassword
  ]],
  confirmPassword: ['', [
    Validators.required,
    CustomValidators.matchValues('password')
  ]]
});
```

## Navegación programática

```typescript
import { Router } from '@angular/router';

constructor(private router: Router) {}

// Navegar a ruta
this.router.navigate(['/home']);

// Con parámetros
this.router.navigate(['/detalle', userId]);

// Con query params
this.router.navigate(['/home'], {
  queryParams: { tab: 'favorites' }
});

// Con state (no visible en URL)
this.router.navigate(['/home'], {
  state: { userData: user }
});

// Reemplazar en history (no permite volver atrás)
this.router.navigate(['/home'], {
  replaceUrl: true
});
```

```typescript
// NavController (alternativa Ionic)
import { NavController } from '@ionic/angular';

constructor(private navCtrl: NavController) {}

// Navegar
this.navCtrl.navigateForward('/home');

// Regresar
this.navCtrl.navigateBack('/login');

// Con animación
this.navCtrl.navigateForward('/home', {
  animated: true,
  animationDirection: 'forward'
});
```

## Próximos pasos

### 1. Crear servicio de autenticación

```typescript
// services/auth.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { tap } from 'rxjs/operators';

export interface User {
  id: number;
  email: string;
  nombre: string;
  token: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();
  
  constructor(private http: HttpClient) {
    this.loadUser();
  }
  
  login(email: string, password: string): Observable<User> {
    return this.http.post<User>('/api/auth/login', { email, password })
      .pipe(
        tap(user => {
          this.saveUser(user);
          this.currentUserSubject.next(user);
        })
      );
  }
  
  logout() {
    localStorage.removeItem('user');
    this.currentUserSubject.next(null);
  }
  
  private saveUser(user: User) {
    localStorage.setItem('user', JSON.stringify(user));
  }
  
  private loadUser() {
    const userStr = localStorage.getItem('user');
    if (userStr) {
      const user = JSON.parse(userStr);
      this.currentUserSubject.next(user);
    }
  }
  
  isAuthenticated(): boolean {
    return this.currentUserSubject.value !== null;
  }
}
```

### 2. Crear guard de autenticación

```typescript
// guards/auth.guard.ts
import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {
  
  constructor(
    private authService: AuthService,
    private router: Router
  ) {}
  
  canActivate(): boolean {
    if (this.authService.isAuthenticated()) {
      return true;
    }
    
    this.router.navigate(['/login']);
    return false;
  }
}

// Uso en routing:
{
  path: 'home',
  loadChildren: () => import('./home/home.module').then(m => m.HomePageModule),
  canActivate: [AuthGuard]  // ✅ Proteger ruta
}
```

### 3. Implementar Storage persistente

```bash
# Instalar Ionic Storage
npm install @ionic/storage-angular
```

```typescript
// app.module.ts
import { IonicStorageModule } from '@ionic/storage-angular';

@NgModule({
  imports: [
    IonicStorageModule.forRoot()
  ]
})
export class AppModule {}
```

```typescript
// services/storage.service.ts
import { Injectable } from '@angular/core';
import { Storage } from '@ionic/storage-angular';

@Injectable({
  providedIn: 'root'
})
export class StorageService {
  private _storage: Storage | null = null;

  constructor(private storage: Storage) {
    this.init();
  }

  async init() {
    this._storage = await this.storage.create();
  }

  public set(key: string, value: any) {
    return this._storage?.set(key, value);
  }

  public get(key: string) {
    return this._storage?.get(key);
  }

  public remove(key: string) {
    return this._storage?.remove(key);
  }

  public clear() {
    return this._storage?.clear();
  }
}
```

## Troubleshooting

### Problema 1: Formularios no funcionan

```
Error: Can't bind to 'formGroup' since it isn't a known property

Solución:
Importar ReactiveFormsModule en login.module.ts

import { ReactiveFormsModule } from '@angular/forms';

@NgModule({
  imports: [
    ReactiveFormsModule  // ✅
  ]
})
```

### Problema 2: Iconos no se muestran

```
Síntoma: <ion-icon> aparece vacío

Solución:
Verificar importación en app.module.ts:

import { IonicModule } from '@ionic/angular';

@NgModule({
  imports: [
    IonicModule.forRoot()  // ✅
  ]
})
```

### Problema 3: Navegación no funciona

```
Error: Cannot match any routes

Solución:
Verificar que la ruta existe en app-routing.module.ts:

{
  path: 'home',
  loadChildren: () => import('./home/home.module').then(m => m.HomePageModule)
}
```

### Problema 4: Estilos no se aplican

```
Síntoma: Cambios en .scss no se ven

Solución 1: Limpiar cache
ionic serve --no-cache

Solución 2: Verificar import en component
styleUrls: ['./login.page.scss']  // ✅

Solución 3: Reiniciar dev server
Ctrl+C → ionic serve
```

### Problema 5: Validación no muestra errores

```
Síntoma: Campos inválidos pero sin mensaje

Causa: No se está verificando estado del formulario

Solución:
isFieldInvalid(fieldName: string): boolean {
  const field = this.loginForm.get(fieldName);
  return !!(field && field.invalid && (field.dirty || field.touched));
}
```

## Checklist de login completo

```
ESTRUCTURA:
☑ Página login generada con CLI
☑ Routing configurado (redirectTo: 'login')
☑ ReactiveFormsModule importado

FORMULARIO:
☑ FormGroup creado con validadores
☑ Campos email y password
☑ Validación en tiempo real
☑ Mensajes de error personalizados
☑ Toggle mostrar/ocultar contraseña

UI/UX:
☑ Labels flotantes (floating)
☑ Iconos descriptivos
☑ Botones deshabilitados si form inválido
☑ Loading spinner al enviar
☑ Toast/Alert de confirmación
☑ Diseño responsive

FUNCIONALIDAD:
☑ Submit del formulario
☑ Navegación a home exitosa
☑ Navegación a registro
☑ Recuperar contraseña
☑ Remember me (opcional)

SIGUIENTES PASOS:
☑ Implementar AuthService
☑ Conectar con API backend
☑ Agregar AuthGuard
☑ Implementar Storage persistente
☑ Crear página de registro
☑ Agregar social login
```

## Recursos adicionales

```
📚 Documentación:
- Ionic Components: https://ionicframework.com/docs/components
- Angular Forms: https://angular.io/guide/reactive-forms
- Ionic Icons: https://ionic.io/ionicons

🎨 UI/UX:
- Material Design: https://material.io/design
- iOS Human Interface: https://developer.apple.com/design/human-interface-guidelines/
- Ionic UI Patterns: https://ionicframework.com/docs/layout

🔐 Seguridad:
- OWASP Mobile Security: https://owasp.org/www-project-mobile-security/
- JWT Best Practices: https://tools.ietf.org/html/rfc8725

🛠️ Herramientas:
- Ionic Lab: ionic serve --lab
- Chrome DevTools: Device mode
- iOS Simulator / Android Emulator
```

## Conclusión

Has creado una pantalla de login profesional y funcional para tu aplicación Ionic con:

**✅ Componentes implementados:**

- Formulario reactivo con validación
- Campos de email y contraseña
- Toggle de mostrar/ocultar contraseña
- Botones de login y registro
- Recuperación de contraseña
- Remember me
- Loading states
- Mensajes de error descriptivos

**✅ Mejores prácticas aplicadas:**

- Reactive Forms para validación robusta
- Componentes nativos de Ionic
- Diseño responsive
- Estados de loading/error
- Navegación programática
- Estilos personalizados

**✅ Próximos pasos:**

1. Implementar AuthService con HTTP
2. Conectar con backend real
3. Agregar AuthGuard para proteger rutas
4. Crear página de registro
5. Implementar social login (Google/Facebook)
6. Agregar biometría (Touch ID/Face ID)

La pantalla de login es ahora la puerta de entrada a tu aplicación y está lista para conectarse con un servicio de autenticación real en la siguiente parte del tutorial.

---

**Fecha:** 06-2021
**Referencia:** [Diseñar pantalla de login en Ionic con Angular](https://www.youtube.com/watch?v=L4hoaOJuFOY)