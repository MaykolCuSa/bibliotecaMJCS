# Crear wizard o formulario multi-paso con Angular Material Stepper

Guía completa para implementar un wizard (stepper) personalizado en Angular usando Angular Material, con diseño atractivo, validación de formularios reactivos y barra de progreso visual.

## ¿Qué es un Wizard o Stepper?

Un **wizard** (asistente) o **stepper** es un patrón de UI que divide un proceso largo o complejo en múltiples pasos secuenciales, mejorando la experiencia del usuario al presentar información de manera progresiva.

**Casos de uso comunes:**

```
✅ Procesos de registro multi-paso
✅ Formularios de checkout e-commerce
✅ Configuradores de productos
✅ Onboarding de usuarios
✅ Encuestas largas
✅ Procesos de solicitud/aplicación
✅ Configuración de cuentas
```

**Ventajas del patrón Wizard:**

- **Reduce la carga cognitiva:** El usuario se enfoca en un conjunto pequeño de campos a la vez
- **Mejora la tasa de completación:** Los usuarios no se abruman con formularios extensos
- **Validación progresiva:** Se valida cada paso antes de avanzar
- **Sensación de progreso:** El usuario visualiza cuánto ha avanzado
- **Mejor en móviles:** Más fácil de navegar en pantallas pequeñas

## Características del Stepper personalizado

### 1. Diseño visual mejorado

```
❌ Angular Material por defecto
   - Diseño básico poco atractivo
   - Iconos estándar genéricos
   - Sin indicador de progreso global

✅ Stepper personalizado
   - Iconos personalizados por paso
   - Barra de progreso superior animada
   - Indicadores de estado visuales
   - Estilos modernos y atractivos
```

### 2. Validación de formularios reactivos

```typescript
// Cada paso vinculado a un FormGroup
firstFormGroup = this.formBuilder.group({
  firstName: ['', Validators.required],
  lastName: ['', Validators.required]
});

// El botón "Siguiente" se deshabilita si el formulario es inválido
<button mat-button matStepperNext [disabled]="!firstFormGroup.valid">
  Siguiente
</button>
```

### 3. Modo lineal

```html
<!-- linear="true" obliga a completar pasos en orden -->
<mat-stepper [linear]="true" #stepper>
  <!-- El usuario no puede saltar pasos -->
</mat-stepper>
```

### 4. Indicadores de estado

```
✅ Paso completado   → Ícono de check verde
🔵 Paso actual      → Ícono destacado, formulario visible
⚪ Paso pendiente   → Ícono deshabilitado, gris
```

## Configuración inicial

### 1. Instalar Angular Material

```bash
# Instalar Angular Material en tu proyecto
ng add @angular/material

# Selecciona un tema durante la instalación
# Ejemplo: Indigo/Pink, Deep Purple/Amber, Pink/Blue Grey
```

### 2. Importar módulos necesarios

```typescript
// app.module.ts o tu módulo específico
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ReactiveFormsModule } from '@angular/forms';

// Angular Material modules
import { MatStepperModule } from '@angular/material/stepper';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@NgModule({
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    ReactiveFormsModule,
    // Material modules
    MatStepperModule,
    MatProgressBarModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule
  ],
  declarations: [AppComponent, WizardComponent],
  bootstrap: [AppComponent]
})
export class AppModule { }
```

## Componente TypeScript completo

```typescript
// wizard.component.ts
import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatStepper } from '@angular/material/stepper';

@Component({
  selector: 'app-wizard',
  templateUrl: './wizard.component.html',
  styleUrls: ['./wizard.component.scss']
})
export class WizardComponent implements OnInit {
  @ViewChild('stepper') stepper!: MatStepper;

  // FormGroups para cada paso
  personalInfoForm!: FormGroup;
  addressForm!: FormGroup;
  contentForm!: FormGroup;
  reviewForm!: FormGroup;

  // Barra de progreso
  progressValue: number = 0;
  totalSteps: number = 4;

  constructor(private formBuilder: FormBuilder) {}

  ngOnInit(): void {
    this.initializeForms();
    this.updateProgress();
  }

  /**
   * Inicializar todos los formularios con validaciones
   */
  private initializeForms(): void {
    // Paso 1: Información personal
    this.personalInfoForm = this.formBuilder.group({
      firstName: ['', [Validators.required, Validators.minLength(2)]],
      lastName: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]]
    });

    // Paso 2: Dirección
    this.addressForm = this.formBuilder.group({
      street: ['', Validators.required],
      city: ['', Validators.required],
      state: ['', Validators.required],
      zipCode: ['', [Validators.required, Validators.pattern(/^\d{5}$/)]]
    });

    // Paso 3: Contenido
    this.contentForm = this.formBuilder.group({
      title: ['', [Validators.required, Validators.minLength(5)]],
      description: ['', [Validators.required, Validators.minLength(20)]],
      category: ['', Validators.required]
    });

    // Paso 4: Revisión (sin validaciones, solo lectura)
    this.reviewForm = this.formBuilder.group({});
  }

  /**
   * Actualizar barra de progreso basado en paso actual
   */
  updateProgress(): void {
    setTimeout(() => {
      if (this.stepper) {
        const currentStep = this.stepper.selectedIndex + 1;
        this.progressValue = (currentStep / this.totalSteps) * 100;
      }
    });
  }

  /**
   * Avanzar al siguiente paso
   */
  nextStep(): void {
    this.stepper.next();
    this.updateProgress();
  }

  /**
   * Retroceder al paso anterior
   */
  previousStep(): void {
    this.stepper.previous();
    this.updateProgress();
  }

  /**
   * Obtener todos los datos del wizard
   */
  getAllFormData(): any {
    return {
      personalInfo: this.personalInfoForm.value,
      address: this.addressForm.value,
      content: this.contentForm.value
    };
  }

  /**
   * Submit final del wizard
   */
  onSubmit(): void {
    if (this.isAllFormsValid()) {
      const formData = this.getAllFormData();
      console.log('Datos del wizard:', formData);
      
      // Aquí enviarías los datos a tu backend
      // this.apiService.submitWizard(formData).subscribe(...)
      
      alert('¡Formulario enviado exitosamente!');
    }
  }

  /**
   * Validar que todos los formularios sean válidos
   */
  isAllFormsValid(): boolean {
    return this.personalInfoForm.valid && 
           this.addressForm.valid && 
           this.contentForm.valid;
  }

  /**
   * Resetear todo el wizard
   */
  resetWizard(): void {
    this.stepper.reset();
    this.personalInfoForm.reset();
    this.addressForm.reset();
    this.contentForm.reset();
    this.progressValue = 0;
  }
}
```

## Template HTML completo

```html
<!-- wizard.component.html -->
<div class="wizard-container">
  <!-- Barra de progreso superior -->
  <div class="progress-bar-container">
    <mat-progress-bar 
      mode="determinate" 
      [value]="progressValue"
      color="primary">
    </mat-progress-bar>
    <p class="progress-text">
      Progreso: {{ progressValue | number:'1.0-0' }}%
    </p>
  </div>

  <!-- Stepper principal -->
  <mat-stepper 
    [linear]="true" 
    #stepper 
    (selectionChange)="updateProgress()"
    class="custom-stepper">

    <!-- PASO 1: Información Personal -->
    <mat-step [stepControl]="personalInfoForm">
      <!-- Template para el header del paso -->
      <ng-template matStepLabel>
        <div class="step-label">
          <mat-icon>person</mat-icon>
          <span>Información Personal</span>
        </div>
      </ng-template>

      <!-- Contenido del paso -->
      <div class="step-content">
        <h2>Información personal</h2>
        <p class="step-description">
          Completa tus datos personales para continuar
        </p>

        <form [formGroup]="personalInfoForm">
          <div class="form-row">
            <mat-form-field appearance="outline" class="half-width">
              <mat-label>Nombre</mat-label>
              <input 
                matInput 
                formControlName="firstName" 
                placeholder="Juan"
                required>
              <mat-error *ngIf="personalInfoForm.get('firstName')?.hasError('required')">
                El nombre es obligatorio
              </mat-error>
              <mat-error *ngIf="personalInfoForm.get('firstName')?.hasError('minlength')">
                Mínimo 2 caracteres
              </mat-error>
            </mat-form-field>

            <mat-form-field appearance="outline" class="half-width">
              <mat-label>Apellido</mat-label>
              <input 
                matInput 
                formControlName="lastName" 
                placeholder="Pérez"
                required>
              <mat-error *ngIf="personalInfoForm.get('lastName')?.hasError('required')">
                El apellido es obligatorio
              </mat-error>
            </mat-form-field>
          </div>

          <div class="form-row">
            <mat-form-field appearance="outline" class="half-width">
              <mat-label>Email</mat-label>
              <input 
                matInput 
                formControlName="email" 
                placeholder="juan@ejemplo.com"
                type="email"
                required>
              <mat-icon matPrefix>email</mat-icon>
              <mat-error *ngIf="personalInfoForm.get('email')?.hasError('required')">
                El email es obligatorio
              </mat-error>
              <mat-error *ngIf="personalInfoForm.get('email')?.hasError('email')">
                Email inválido
              </mat-error>
            </mat-form-field>

            <mat-form-field appearance="outline" class="half-width">
              <mat-label>Teléfono</mat-label>
              <input 
                matInput 
                formControlName="phone" 
                placeholder="5512345678"
                type="tel"
                required>
              <mat-icon matPrefix>phone</mat-icon>
              <mat-error *ngIf="personalInfoForm.get('phone')?.hasError('required')">
                El teléfono es obligatorio
              </mat-error>
              <mat-error *ngIf="personalInfoForm.get('phone')?.hasError('pattern')">
                Debe ser un número de 10 dígitos
              </mat-error>
            </mat-form-field>
          </div>
        </form>

        <!-- Botones de navegación -->
        <div class="stepper-buttons">
          <button mat-button disabled>
            Anterior
          </button>
          <button 
            mat-raised-button 
            color="primary" 
            matStepperNext
            [disabled]="!personalInfoForm.valid">
            Siguiente
            <mat-icon>arrow_forward</mat-icon>
          </button>
        </div>
      </div>
    </mat-step>

    <!-- PASO 2: Dirección -->
    <mat-step [stepControl]="addressForm">
      <ng-template matStepLabel>
        <div class="step-label">
          <mat-icon>home</mat-icon>
          <span>Dirección</span>
        </div>
      </ng-template>

      <div class="step-content">
        <h2>Dirección</h2>
        <p class="step-description">
          Ingresa tu dirección completa
        </p>

        <form [formGroup]="addressForm">
          <mat-form-field appearance="outline" class="full-width">
            <mat-label>Calle y número</mat-label>
            <input 
              matInput 
              formControlName="street" 
              placeholder="Av. Insurgentes 123"
              required>
            <mat-icon matPrefix>location_on</mat-icon>
          </mat-form-field>

          <div class="form-row">
            <mat-form-field appearance="outline" class="third-width">
              <mat-label>Ciudad</mat-label>
              <input 
                matInput 
                formControlName="city" 
                placeholder="Ciudad de México"
                required>
            </mat-form-field>

            <mat-form-field appearance="outline" class="third-width">
              <mat-label>Estado</mat-label>
              <input 
                matInput 
                formControlName="state" 
                placeholder="CDMX"
                required>
            </mat-form-field>

            <mat-form-field appearance="outline" class="third-width">
              <mat-label>Código Postal</mat-label>
              <input 
                matInput 
                formControlName="zipCode" 
                placeholder="01000"
                type="text"
                required>
              <mat-error *ngIf="addressForm.get('zipCode')?.hasError('pattern')">
                Debe ser un código de 5 dígitos
              </mat-error>
            </mat-form-field>
          </div>
        </form>

        <div class="stepper-buttons">
          <button mat-button matStepperPrevious>
            <mat-icon>arrow_back</mat-icon>
            Anterior
          </button>
          <button 
            mat-raised-button 
            color="primary" 
            matStepperNext
            [disabled]="!addressForm.valid">
            Siguiente
            <mat-icon>arrow_forward</mat-icon>
          </button>
        </div>
      </div>
    </mat-step>

    <!-- PASO 3: Contenido -->
    <mat-step [stepControl]="contentForm">
      <ng-template matStepLabel>
        <div class="step-label">
          <mat-icon>description</mat-icon>
          <span>Contenido</span>
        </div>
      </ng-template>

      <div class="step-content">
        <h2>Contenido</h2>
        <p class="step-description">
          Describe el contenido de tu solicitud
        </p>

        <form [formGroup]="contentForm">
          <mat-form-field appearance="outline" class="full-width">
            <mat-label>Título</mat-label>
            <input 
              matInput 
              formControlName="title" 
              placeholder="Título de tu solicitud"
              required>
            <mat-error *ngIf="contentForm.get('title')?.hasError('minlength')">
              Mínimo 5 caracteres
            </mat-error>
          </mat-form-field>

          <mat-form-field appearance="outline" class="full-width">
            <mat-label>Descripción</mat-label>
            <textarea 
              matInput 
              formControlName="description" 
              placeholder="Describe detalladamente tu solicitud..."
              rows="6"
              required>
            </textarea>
            <mat-error *ngIf="contentForm.get('description')?.hasError('minlength')">
              Mínimo 20 caracteres
            </mat-error>
          </mat-form-field>

          <mat-form-field appearance="outline" class="full-width">
            <mat-label>Categoría</mat-label>
            <select matNativeControl formControlName="category" required>
              <option value="">Selecciona una categoría</option>
              <option value="soporte">Soporte Técnico</option>
              <option value="ventas">Ventas</option>
              <option value="rrhh">Recursos Humanos</option>
              <option value="otro">Otro</option>
            </select>
          </mat-form-field>
        </form>

        <div class="stepper-buttons">
          <button mat-button matStepperPrevious>
            <mat-icon>arrow_back</mat-icon>
            Anterior
          </button>
          <button 
            mat-raised-button 
            color="primary" 
            matStepperNext
            [disabled]="!contentForm.valid">
            Siguiente
            <mat-icon>arrow_forward</mat-icon>
          </button>
        </div>
      </div>
    </mat-step>

    <!-- PASO 4: Revisión y Confirmación -->
    <mat-step [stepControl]="reviewForm">
      <ng-template matStepLabel>
        <div class="step-label">
          <mat-icon>check_circle</mat-icon>
          <span>Revisión</span>
        </div>
      </ng-template>

      <div class="step-content">
        <h2>Revisa tu información</h2>
        <p class="step-description">
          Verifica que todos los datos sean correctos antes de enviar
        </p>

        <!-- Resumen de información personal -->
        <div class="review-section">
          <h3>
            <mat-icon>person</mat-icon>
            Información Personal
          </h3>
          <div class="review-data">
            <p><strong>Nombre:</strong> 
              {{ personalInfoForm.get('firstName')?.value }} 
              {{ personalInfoForm.get('lastName')?.value }}
            </p>
            <p><strong>Email:</strong> {{ personalInfoForm.get('email')?.value }}</p>
            <p><strong>Teléfono:</strong> {{ personalInfoForm.get('phone')?.value }}</p>
          </div>
          <button mat-button color="primary" (click)="stepper.selectedIndex = 0">
            <mat-icon>edit</mat-icon>
            Editar
          </button>
        </div>

        <!-- Resumen de dirección -->
        <div class="review-section">
          <h3>
            <mat-icon>home</mat-icon>
            Dirección
          </h3>
          <div class="review-data">
            <p><strong>Calle:</strong> {{ addressForm.get('street')?.value }}</p>
            <p><strong>Ciudad:</strong> {{ addressForm.get('city')?.value }}</p>
            <p><strong>Estado:</strong> {{ addressForm.get('state')?.value }}</p>
            <p><strong>CP:</strong> {{ addressForm.get('zipCode')?.value }}</p>
          </div>
          <button mat-button color="primary" (click)="stepper.selectedIndex = 1">
            <mat-icon>edit</mat-icon>
            Editar
          </button>
        </div>

        <!-- Resumen de contenido -->
        <div class="review-section">
          <h3>
            <mat-icon>description</mat-icon>
            Contenido
          </h3>
          <div class="review-data">
            <p><strong>Título:</strong> {{ contentForm.get('title')?.value }}</p>
            <p><strong>Categoría:</strong> {{ contentForm.get('category')?.value }}</p>
            <p><strong>Descripción:</strong></p>
            <p class="description-text">{{ contentForm.get('description')?.value }}</p>
          </div>
          <button mat-button color="primary" (click)="stepper.selectedIndex = 2">
            <mat-icon>edit</mat-icon>
            Editar
          </button>
        </div>

        <!-- Botones finales -->
        <div class="stepper-buttons">
          <button mat-button matStepperPrevious>
            <mat-icon>arrow_back</mat-icon>
            Anterior
          </button>
          <div class="final-buttons">
            <button mat-button (click)="resetWizard()">
              <mat-icon>refresh</mat-icon>
              Reiniciar
            </button>
            <button 
              mat-raised-button 
              color="accent" 
              (click)="onSubmit()"
              [disabled]="!isAllFormsValid()">
              <mat-icon>send</mat-icon>
              Enviar
            </button>
          </div>
        </div>
      </div>
    </mat-step>
  </mat-stepper>
</div>
```

## Estilos CSS personalizados

```scss
// wizard.component.scss

.wizard-container {
  max-width: 900px;
  margin: 2rem auto;
  padding: 2rem;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

// Barra de progreso superior
.progress-bar-container {
  margin-bottom: 2rem;
  
  .progress-text {
    text-align: center;
    margin-top: 0.5rem;
    font-weight: 500;
    color: #666;
  }
}

// Personalización del stepper
.custom-stepper {
  // Ocultar el header horizontal por defecto
  ::ng-deep .mat-horizontal-stepper-header-container {
    background: transparent;
    box-shadow: none;
  }

  // Personalizar los íconos de los pasos
  ::ng-deep .mat-step-header {
    padding: 1rem;
    
    &.cdk-keyboard-focused,
    &.cdk-program-focused,
    &:hover {
      background-color: rgba(0, 0, 0, 0.04);
      border-radius: 8px;
    }
    
    .mat-step-icon {
      background-color: #e0e0e0;
      color: #666;
      width: 40px;
      height: 40px;
      
      // Paso actual
      &.mat-step-icon-state-edit {
        background-color: #3f51b5;
        color: white;
      }
      
      // Paso completado
      &.mat-step-icon-state-done {
        background-color: #4caf50;
        color: white;
      }
    }
  }

  // Línea de conexión entre pasos
  ::ng-deep .mat-stepper-horizontal-line {
    border-top-color: #e0e0e0;
    margin: 0 -16px;
  }
}

// Labels de los pasos
.step-label {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 500;
  
  mat-icon {
    font-size: 20px;
    width: 20px;
    height: 20px;
  }
}

// Contenido de cada paso
.step-content {
  padding: 2rem 1rem;
  
  h2 {
    margin-bottom: 0.5rem;
    color: #333;
  }
  
  .step-description {
    color: #666;
    margin-bottom: 2rem;
  }
}

// Formularios
form {
  .form-row {
    display: flex;
    gap: 1rem;
    margin-bottom: 1rem;
    
    @media (max-width: 768px) {
      flex-direction: column;
    }
  }
  
  .full-width {
    width: 100%;
  }
  
  .half-width {
    flex: 1;
    min-width: 0;
  }
  
  .third-width {
    flex: 1;
    min-width: 0;
  }
  
  mat-form-field {
    width: 100%;
  }
  
  textarea {
    resize: vertical;
    min-height: 100px;
  }
}

// Botones de navegación
.stepper-buttons {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 2rem;
  padding-top: 1.5rem;
  border-top: 1px solid #e0e0e0;
  
  button {
    mat-icon {
      vertical-align: middle;
    }
  }
  
  .final-buttons {
    display: flex;
    gap: 1rem;
  }
}

// Sección de revisión
.review-section {
  background: #f5f5f5;
  padding: 1.5rem;
  border-radius: 8px;
  margin-bottom: 1.5rem;
  position: relative;
  
  h3 {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin-bottom: 1rem;
    color: #3f51b5;
    font-size: 1.1rem;
    
    mat-icon {
      font-size: 24px;
      width: 24px;
      height: 24px;
    }
  }
  
  .review-data {
    margin-bottom: 1rem;
    
    p {
      margin: 0.5rem 0;
      color: #333;
      
      strong {
        color: #666;
        margin-right: 0.5rem;
      }
    }
    
    .description-text {
      padding: 1rem;
      background: white;
      border-radius: 4px;
      white-space: pre-wrap;
      word-break: break-word;
    }
  }
}

// Responsivo
@media (max-width: 768px) {
  .wizard-container {
    padding: 1rem;
    margin: 1rem;
  }
  
  .step-content {
    padding: 1rem 0;
  }
  
  .stepper-buttons {
    flex-direction: column;
    gap: 1rem;
    
    .final-buttons {
      width: 100%;
      flex-direction: column;
      
      button {
        width: 100%;
      }
    }
  }
}

// Animaciones suaves
::ng-deep .mat-step-header {
  transition: background-color 0.3s ease;
}

::ng-deep .mat-step-icon {
  transition: all 0.3s ease;
}
```

## Variante: Stepper vertical

```html
<!-- Para layout vertical, cambiar la propiedad orientation -->
<mat-stepper 
  [linear]="true" 
  orientation="vertical"
  #stepper>
  <!-- Mismo contenido de los pasos -->
</mat-stepper>
```

```scss
// Ajustes CSS para stepper vertical
.custom-stepper {
  ::ng-deep .mat-vertical-stepper-header {
    padding: 1rem;
  }
  
  ::ng-deep .mat-vertical-content {
    padding: 0 1rem 1rem 3rem;
  }
}
```

## Funcionalidades avanzadas

### 1. Guardar progreso en localStorage

```typescript
// Guardar progreso al cambiar de paso
saveProgress(): void {
  const wizardData = {
    currentStep: this.stepper.selectedIndex,
    personalInfo: this.personalInfoForm.value,
    address: this.addressForm.value,
    content: this.contentForm.value
  };
  
  localStorage.setItem('wizardProgress', JSON.stringify(wizardData));
}

// Recuperar progreso al iniciar
loadProgress(): void {
  const saved = localStorage.getItem('wizardProgress');
  
  if (saved) {
    const data = JSON.parse(saved);
    
    this.personalInfoForm.patchValue(data.personalInfo);
    this.addressForm.patchValue(data.address);
    this.contentForm.patchValue(data.content);
    
    // Ir al paso guardado
    this.stepper.selectedIndex = data.currentStep;
  }
}

// En ngOnInit
ngOnInit(): void {
  this.initializeForms();
  this.loadProgress();
  this.updateProgress();
}
```

### 2. Modo opcional (no lineal)

```html
<!-- Permitir saltar entre pasos -->
<mat-stepper [linear]="false" #stepper>
  <mat-step [stepControl]="personalInfoForm" [optional]="true">
    <!-- Contenido -->
  </mat-step>
</mat-stepper>
```

### 3. Stepper editable después de completar

```typescript
// Permitir editar pasos completados
<mat-step [editable]="true" [stepControl]="personalInfoForm">
  <!-- El usuario puede regresar a editar -->
</mat-step>
```

### 4. Validación personalizada entre pasos

```typescript
// Validación custom antes de avanzar
canProceedToNextStep(): boolean {
  const currentIndex = this.stepper.selectedIndex;
  
  switch(currentIndex) {
    case 0:
      // Validación especial para paso 1
      const age = this.calculateAge(this.personalInfoForm.get('birthDate')?.value);
      if (age < 18) {
        alert('Debes ser mayor de 18 años');
        return false;
      }
      return true;
      
    case 1:
      // Validación para paso 2
      return this.addressForm.valid;
      
    default:
      return true;
  }
}

// En el botón
<button 
  mat-raised-button 
  color="primary" 
  (click)="canProceedToNextStep() && nextStep()">
  Siguiente
</button>
```

### 5. Indicador de tiempo estimado

```html
<div class="time-estimate">
  <mat-icon>schedule</mat-icon>
  <span>Tiempo estimado: {{ estimatedTime }} min</span>
</div>
```

```typescript
get estimatedTime(): number {
  const times = [2, 3, 5, 2]; // minutos por paso
  const currentIndex = this.stepper?.selectedIndex || 0;
  
  return times.slice(currentIndex).reduce((a, b) => a + b, 0);
}
```

## Mejores prácticas

### 1. UX del wizard

```
✅ Mantener pasos cortos (5-7 campos máximo)
✅ Mostrar progreso claramente
✅ Permitir navegación hacia atrás
✅ Validar en tiempo real
✅ Guardar progreso automáticamente
✅ Mostrar resumen antes de enviar
✅ Dar feedback visual inmediato

❌ Pasos muy largos
❌ No permitir correcciones
❌ Validación solo al final
❌ Sin indicador de progreso
❌ Perder datos al recargar
```

### 2. Accesibilidad

```html
<!-- Labels descriptivos -->
<mat-step label="Paso 1 de 4: Información Personal" aria-label="Información Personal">

<!-- ARIA para lectores de pantalla -->
<div role="progressbar" 
     [attr.aria-valuenow]="progressValue"
     attr.aria-valuemin="0"
     attr.aria-valuemax="100">
</div>

<!-- Mensajes de error accesibles -->
<mat-error id="email-error">Email inválido</mat-error>
<input matInput aria-describedby="email-error">
```

### 3. Performance

```typescript
// Lazy loading de pasos pesados
import { Component, OnInit } from '@angular/core';

@Component({
  template: `
    <mat-step>
      <ng-template matStepContent>
        <!-- Contenido se carga solo cuando se muestra el paso -->
        <app-heavy-component></app-heavy-component>
      </ng-template>
    </mat-step>
  `
})
```

### 4. Testing

```typescript
// wizard.component.spec.ts
describe('WizardComponent', () => {
  let component: WizardComponent;
  let fixture: ComponentFixture<WizardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ WizardComponent ],
      imports: [
        ReactiveFormsModule,
        MatStepperModule,
        BrowserAnimationsModule
      ]
    }).compileComponents();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize all forms', () => {
    component.ngOnInit();
    expect(component.personalInfoForm).toBeDefined();
    expect(component.addressForm).toBeDefined();
  });

  it('should not allow next step with invalid form', () => {
    component.ngOnInit();
    expect(component.personalInfoForm.valid).toBeFalse();
  });

  it('should update progress when changing steps', () => {
    component.ngOnInit();
    component.stepper.selectedIndex = 1;
    component.updateProgress();
    expect(component.progressValue).toBe(50);
  });

  it('should collect all form data', () => {
    component.ngOnInit();
    component.personalInfoForm.patchValue({
      firstName: 'Juan',
      lastName: 'Pérez'
    });
    
    const data = component.getAllFormData();
    expect(data.personalInfo.firstName).toBe('Juan');
  });
});
```

## Despliegue

```bash
# Build para producción
ng build --configuration production

# El wizard está listo para ser parte de tu aplicación Angular
```

## Recursos adicionales

### Documentación oficial

- [Angular Material Stepper](https://material.angular.io/components/stepper/overview)
- [Reactive Forms](https://angular.io/guide/reactive-forms)
- [Form Validation](https://angular.io/guide/form-validation)

### Alternativas y librerías

```typescript
// ng-wizard - Alternativa más configurable
npm install ng-wizard

// angular-archwizard - Otra opción robusta
npm install angular-archwizard

// Pero Angular Material es la más integrada y mantenida
```

## Conclusión

El stepper personalizado con Angular Material ofrece:

**✅ Experiencia de usuario mejorada:**
- Proceso dividido en pasos manejables
- Validación progresiva
- Feedback visual inmediato

**✅ Código mantenible:**
- Reactive Forms para validación
- Componentes modulares
- TypeScript fuertemente tipado

**✅ Diseño profesional:**
- Material Design consistente
- Personalizable con CSS
- Responsive por defecto

**✅ Funcionalidad completa:**
- Modo lineal y opcional
- Guardar progreso
- Edición de pasos completados
- Resumen antes de enviar

---

**Fecha:** 05-2023  
**Referencia:** [Tutorial de wizard con Angular Material](https://www.youtube.com)