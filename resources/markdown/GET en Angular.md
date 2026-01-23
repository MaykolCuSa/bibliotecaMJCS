# Peticiones HTTP GET en Angular: consumir APIs RESTful con HttpClient

Guía completa para realizar peticiones HTTP de tipo GET en Angular utilizando HttpClient. Aprende a configurar el módulo HTTP, crear servicios para consumir APIs, definir interfaces TypeScript para tipado, gestionar observables con RxJS, y renderizar datos dinámicos en templates con directivas estructurales.

## Introducción

Las peticiones HTTP son fundamentales en aplicaciones Angular modernas para comunicarse con APIs RESTful y obtener datos del servidor. Angular proporciona `HttpClient`, un servicio robusto basado en observables de RxJS que permite realizar peticiones HTTP de forma eficiente y con tipado estricto de TypeScript.

**Conceptos clave:**
- **HttpClient:** Servicio de Angular para realizar peticiones HTTP
- **Observable:** Patrón de diseño reactivo para manejar datos asíncronos
- **RxJS:** Librería de programación reactiva integrada en Angular
- **GET:** Método HTTP para obtener datos del servidor sin modificarlos
- **Tipado:** Uso de interfaces TypeScript para validar estructura de datos

**Flujo típico de una petición GET:**
1. Configurar HttpClientModule en el módulo
2. Crear interfaz TypeScript para tipar los datos
3. Crear servicio que use HttpClient para hacer la petición
4. Inyectar el servicio en el componente
5. Suscribirse al observable en ngOnInit
6. Renderizar datos en el template HTML

---

## Configuración inicial del módulo HTTP

Para utilizar HttpClient en tu aplicación Angular, primero debes importar y configurar el módulo HTTP.

### Importar HttpClientModule

Edita el archivo principal del módulo de tu aplicación:

**app.module.ts:**
```typescript
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { ListComponent } from './components/list/list.component';

@NgModule({
  declarations: [
    AppComponent,
    ListComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule  // Habilita peticiones HTTP
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
```

**Importante:** `HttpClientModule` debe estar en el array `imports` para que HttpClient esté disponible en toda la aplicación mediante inyección de dependencias.

### Configuración de API simulada (opcional)

Para desarrollo y testing sin backend, puedes usar `angular-in-memory-web-api`:

```bash
npm install angular-in-memory-web-api --save-dev
```

**app.module.ts (con API simulada):**
```typescript
import { HttpClientModule } from '@angular/common/http';
import { HttpClientInMemoryWebApiModule } from 'angular-in-memory-web-api';
import { InMemoryDataService } from './services/in-memory-data.service';

@NgModule({
  imports: [
    BrowserModule,
    HttpClientModule,
    HttpClientInMemoryWebApiModule.forRoot(
      InMemoryDataService, { dataEncapsulation: false }
    )
  ],
  // ...
})
export class AppModule { }
```

**in-memory-data.service.ts:**
```typescript
import { Injectable } from '@angular/core';
import { InMemoryDbService } from 'angular-in-memory-web-api';

@Injectable({
  providedIn: 'root'
})
export class InMemoryDataService implements InMemoryDbService {
  createDb() {
    const cities = [
      { id: '1', name: 'Madrid' },
      { id: '2', name: 'Lisboa' },
      { id: '3', name: 'London' },
      { id: '4', name: 'Paris' },
      { id: '5', name: 'Barcelona' }
    ];
    return { cities };
  }
}
```

---

## Creación de la estructura de archivos

### Generar componente

Usa Angular CLI para crear el componente que mostrará los datos:

```bash
ng generate component components/list
# o abreviado:
ng g c components/list
```

Esto crea:
```
src/app/components/list/
  ├── list.component.ts
  ├── list.component.html
  ├── list.component.css
  └── list.component.spec.ts
```

### Generar servicio

Crea el servicio que manejará las peticiones HTTP:

```bash
ng generate service components/list/data
# o abreviado:
ng g s components/list/data
```

Esto crea:
```
src/app/components/list/
  ├── data.service.ts
  └── data.service.spec.ts
```

**Alternativa:** Puedes crear el servicio en una carpeta global de servicios:
```bash
ng g s services/data
```

---

## Definición de interfaces TypeScript

Las interfaces permiten tipar los datos que recibes de la API, proporcionando autocompletado, validación en tiempo de compilación y mejor mantenibilidad.

### Crear modelo de datos

**src/app/models/city.interface.ts:**
```typescript
export interface City {
  id: string;
  name: string;
}
```

### Ejemplos de interfaces más complejas

**Para un usuario:**
```typescript
export interface User {
  id: number;
  name: string;
  email: string;
  avatar?: string;  // Opcional
  createdAt: Date;
  role: 'admin' | 'user';  // Union type
}
```

**Para respuestas paginadas:**
```typescript
export interface ApiResponse<T> {
  data: T[];
  page: number;
  perPage: number;
  total: number;
  totalPages: number;
}
```

**Uso con genéricos:**
```typescript
interface City {
  id: string;
  name: string;
}

type CitiesResponse = ApiResponse<City>;
```

---

## Implementación del servicio HTTP

El servicio encapsula la lógica de comunicación con la API y expone métodos que retornan observables.

### Servicio básico

**data.service.ts:**
```typescript
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { City } from '../../models/city.interface';

@Injectable({
  providedIn: 'root'  // Singleton en toda la app
})
export class DataService {
  private apiUrl = 'api/cities';  // URL de la API

  constructor(private http: HttpClient) { }

  /**
   * Obtiene todas las ciudades
   * @returns Observable con array de ciudades
   */
  getAllCities(): Observable<City[]> {
    return this.http.get<City[]>(this.apiUrl);
  }
}
```

**Explicación:**
- `@Injectable({ providedIn: 'root' })`: Hace el servicio disponible globalmente
- `HttpClient`: Servicio inyectado para hacer peticiones HTTP
- `Observable<City[]>`: El método retorna un observable que emitirá un array de ciudades
- `this.http.get<City[]>()`: Método GET con tipado genérico

### Servicio avanzado con operadores RxJS

**data.service.ts (completo):**
```typescript
import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, retry, map, tap } from 'rxjs/operators';
import { City } from '../../models/city.interface';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private apiUrl = 'api/cities';

  // Opciones HTTP
  private httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': 'Bearer TOKEN_AQUI'
    })
  };

  constructor(private http: HttpClient) { }

  /**
   * Obtiene todas las ciudades con manejo de errores
   */
  getAllCities(): Observable<City[]> {
    return this.http.get<City[]>(this.apiUrl, this.httpOptions)
      .pipe(
        retry(3),  // Reintentar 3 veces si falla
        tap(data => console.log('Ciudades recibidas:', data)),
        catchError(this.handleError)
      );
  }

  /**
   * Obtiene una ciudad por ID
   */
  getCityById(id: string): Observable<City> {
    const url = `${this.apiUrl}/${id}`;
    return this.http.get<City>(url)
      .pipe(
        catchError(this.handleError)
      );
  }

  /**
   * Busca ciudades con query params
   */
  searchCities(term: string): Observable<City[]> {
    const params = new HttpParams()
      .set('search', term)
      .set('limit', '10');

    return this.http.get<City[]>(this.apiUrl, { params })
      .pipe(
        map(cities => cities.filter(city => 
          city.name.toLowerCase().includes(term.toLowerCase())
        )),
        catchError(this.handleError)
      );
  }

  /**
   * Manejo centralizado de errores HTTP
   */
  private handleError(error: HttpErrorResponse): Observable<never> {
    let errorMessage = 'Ocurrió un error desconocido';

    if (error.error instanceof ErrorEvent) {
      // Error del cliente o de red
      errorMessage = `Error: ${error.error.message}`;
    } else {
      // Error del backend
      errorMessage = `Código: ${error.status}\nMensaje: ${error.message}`;
      
      // Manejar códigos específicos
      switch (error.status) {
        case 404:
          errorMessage = 'Recurso no encontrado';
          break;
        case 401:
          errorMessage = 'No autorizado';
          break;
        case 500:
          errorMessage = 'Error interno del servidor';
          break;
      }
    }

    console.error(errorMessage);
    return throwError(() => new Error(errorMessage));
  }
}
```

**Operadores RxJS comunes:**
- `retry(n)`: Reintenta la petición n veces si falla
- `tap()`: Ejecuta efectos secundarios sin modificar el flujo (útil para logs)
- `map()`: Transforma los datos emitidos
- `catchError()`: Captura y maneja errores
- `debounceTime()`: Espera antes de emitir (útil para búsquedas)
- `switchMap()`: Cancela peticiones anteriores (útil para autocompletado)

---

## Consumo del servicio en el componente

El componente inyecta el servicio, se suscribe al observable y maneja los datos recibidos.

### Componente básico

**list.component.ts:**
```typescript
import { Component, OnInit } from '@angular/core';
import { City } from '../../models/city.interface';
import { DataService } from './data.service';

@Component({
  selector: 'app-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.css']
})
export class ListComponent implements OnInit {
  cities: City[] = [];  // Array para almacenar las ciudades
  loading: boolean = false;
  error: string = '';

  constructor(private dataService: DataService) { }

  ngOnInit(): void {
    this.getCities();
  }

  getCities(): void {
    this.loading = true;
    this.dataService.getAllCities()
      .subscribe({
        next: (data) => {
          this.cities = data;
          this.loading = false;
        },
        error: (err) => {
          this.error = err.message;
          this.loading = false;
          console.error('Error al obtener ciudades:', err);
        },
        complete: () => {
          console.log('Petición completada');
        }
      });
  }
}
```

**Explicación del subscribe:**
- `next`: Se ejecuta cuando el observable emite datos exitosamente
- `error`: Se ejecuta si ocurre un error
- `complete`: Se ejecuta cuando el observable se completa (opcional para HTTP)

### Componente avanzado con unsubscribe

Para evitar memory leaks, es importante desuscribirse de los observables:

**list.component.ts (con cleanup):**
```typescript
import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subject, takeUntil } from 'rxjs';
import { City } from '../../models/city.interface';
import { DataService } from './data.service';

@Component({
  selector: 'app-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.css']
})
export class ListComponent implements OnInit, OnDestroy {
  cities: City[] = [];
  loading: boolean = false;
  error: string = '';
  
  private destroy$ = new Subject<void>();  // Para cleanup

  constructor(private dataService: DataService) { }

  ngOnInit(): void {
    this.getCities();
  }

  getCities(): void {
    this.loading = true;
    this.error = '';

    this.dataService.getAllCities()
      .pipe(takeUntil(this.destroy$))  // Se desuscribe automáticamente
      .subscribe({
        next: (data) => {
          this.cities = data;
          this.loading = false;
        },
        error: (err) => {
          this.error = err.message;
          this.loading = false;
        }
      });
  }

  refreshCities(): void {
    this.getCities();
  }

  ngOnDestroy(): void {
    this.destroy$.next();      // Emite para cancelar suscripciones
    this.destroy$.complete();  // Completa el subject
  }
}
```

**Alternativas para unsubscribe:**

1. **Guardar suscripción:**
```typescript
import { Subscription } from 'rxjs';

subscription: Subscription;

ngOnInit() {
  this.subscription = this.dataService.getAllCities()
    .subscribe(data => this.cities = data);
}

ngOnDestroy() {
  this.subscription.unsubscribe();
}
```

2. **Async pipe (recomendado):**
```typescript
cities$: Observable<City[]>;

ngOnInit() {
  this.cities$ = this.dataService.getAllCities();
}
```

```html
<div *ngFor="let city of cities$ | async">
  {{ city.name }}
</div>
```

---

## Visualización de datos en el template

Utiliza directivas de Angular para renderizar los datos dinámicamente.

### Template básico

**list.component.html:**
```html
<div class="container">
  <h2>Lista de Ciudades</h2>

  <!-- Indicador de carga -->
  <div *ngIf="loading" class="loading">
    Cargando ciudades...
  </div>

  <!-- Mensaje de error -->
  <div *ngIf="error" class="error">
    {{ error }}
  </div>

  <!-- Lista de ciudades -->
  <ul *ngIf="!loading && !error && cities.length > 0">
    <li *ngFor="let city of cities">
      {{ city.name }}
    </li>
  </ul>

  <!-- Mensaje cuando no hay datos -->
  <div *ngIf="!loading && !error && cities.length === 0">
    No hay ciudades disponibles.
  </div>
</div>
```

### Template avanzado con Material Design

**list.component.html (con Angular Material):**
```html
<div class="container">
  <mat-toolbar color="primary">
    <span>Ciudades</span>
    <span class="spacer"></span>
    <button mat-icon-button (click)="refreshCities()">
      <mat-icon>refresh</mat-icon>
    </button>
  </mat-toolbar>

  <!-- Spinner de carga -->
  <div *ngIf="loading" class="loading-container">
    <mat-spinner></mat-spinner>
  </div>

  <!-- Error con snackbar style -->
  <mat-card *ngIf="error" class="error-card">
    <mat-icon color="warn">error</mat-icon>
    <span>{{ error }}</span>
  </mat-card>

  <!-- Lista con cards -->
  <div class="cities-grid" *ngIf="!loading && !error">
    <mat-card *ngFor="let city of cities; trackBy: trackById" class="city-card">
      <mat-card-header>
        <mat-icon mat-card-avatar>location_city</mat-icon>
        <mat-card-title>{{ city.name }}</mat-card-title>
        <mat-card-subtitle>ID: {{ city.id }}</mat-card-subtitle>
      </mat-card-header>
      <mat-card-actions>
        <button mat-button color="primary">VER DETALLES</button>
      </mat-card-actions>
    </mat-card>
  </div>

  <!-- Empty state -->
  <div *ngIf="!loading && !error && cities.length === 0" class="empty-state">
    <mat-icon>search_off</mat-icon>
    <p>No hay ciudades disponibles</p>
  </div>
</div>
```

**list.component.ts (con trackBy para performance):**
```typescript
trackById(index: number, city: City): string {
  return city.id;  // Ayuda a Angular a identificar items únicos
}
```

### Estilos del componente

**list.component.css:**
```css
.container {
  padding: 20px;
  max-width: 1200px;
  margin: 0 auto;
}

.loading {
  text-align: center;
  padding: 40px;
  font-size: 18px;
  color: #666;
}

.error {
  background-color: #f44336;
  color: white;
  padding: 15px;
  border-radius: 4px;
  margin-bottom: 20px;
}

ul {
  list-style: none;
  padding: 0;
}

li {
  padding: 12px 16px;
  border-bottom: 1px solid #e0e0e0;
  transition: background-color 0.2s;
}

li:hover {
  background-color: #f5f5f5;
}

/* Estilos para Material */
.cities-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 20px;
  margin-top: 20px;
}

.city-card {
  transition: transform 0.2s;
}

.city-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 16px rgba(0,0,0,0.2);
}

.loading-container {
  display: flex;
  justify-content: center;
  padding: 40px;
}

.empty-state {
  text-align: center;
  padding: 60px 20px;
  color: #999;
}

.empty-state mat-icon {
  font-size: 64px;
  width: 64px;
  height: 64px;
}

.spacer {
  flex: 1 1 auto;
}
```

---

## Interceptores HTTP (avanzado)

Los interceptores permiten modificar todas las peticiones/respuestas HTTP de forma centralizada.

### Crear interceptor de autenticación

```bash
ng generate interceptor interceptors/auth
```

**auth.interceptor.ts:**
```typescript
import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    // Obtener token del localStorage
    const token = localStorage.getItem('authToken');

    // Clonar y modificar la petición
    if (token) {
      const clonedRequest = req.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`
        }
      });
      return next.handle(clonedRequest);
    }

    return next.handle(req);
  }
}
```

### Registrar interceptor

**app.module.ts:**
```typescript
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { AuthInterceptor } from './interceptors/auth.interceptor';

@NgModule({
  providers: [
    {
      provide: HTTP_INTERCEPTORS,
      useClass: AuthInterceptor,
      multi: true
    }
  ]
})
export class AppModule { }
```

### Interceptor para logging

**logging.interceptor.ts:**
```typescript
import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { tap, finalize } from 'rxjs/operators';

@Injectable()
export class LoggingInterceptor implements HttpInterceptor {
  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    const started = Date.now();
    
    console.log(`🚀 Petición: ${req.method} ${req.url}`);

    return next.handle(req).pipe(
      tap(event => {
        if (event instanceof HttpResponse) {
          console.log(`✅ Respuesta: ${req.url} - Status: ${event.status}`);
        }
      }),
      finalize(() => {
        const elapsed = Date.now() - started;
        console.log(`⏱️  Tiempo: ${elapsed}ms`);
      })
    );
  }
}
```

---

## Pruebas unitarias

### Prueba del servicio

**data.service.spec.ts:**
```typescript
import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { DataService } from './data.service';
import { City } from '../../models/city.interface';

describe('DataService', () => {
  let service: DataService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [DataService]
    });
    
    service = TestBed.inject(DataService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();  // Verifica que no hay peticiones pendientes
  });

  it('debe obtener todas las ciudades', () => {
    const mockCities: City[] = [
      { id: '1', name: 'Madrid' },
      { id: '2', name: 'Barcelona' }
    ];

    service.getAllCities().subscribe(cities => {
      expect(cities.length).toBe(2);
      expect(cities).toEqual(mockCities);
    });

    const req = httpMock.expectOne('api/cities');
    expect(req.request.method).toBe('GET');
    req.flush(mockCities);  // Simula respuesta
  });

  it('debe manejar errores HTTP', () => {
    const errorMessage = 'Error 404';

    service.getAllCities().subscribe({
      next: () => fail('Debería haber fallado'),
      error: (error) => {
        expect(error).toBeTruthy();
      }
    });

    const req = httpMock.expectOne('api/cities');
    req.flush(errorMessage, { status: 404, statusText: 'Not Found' });
  });
});
```

### Prueba del componente

**list.component.spec.ts:**
```typescript
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import { ListComponent } from './list.component';
import { DataService } from './data.service';
import { City } from '../../models/city.interface';

describe('ListComponent', () => {
  let component: ListComponent;
  let fixture: ComponentFixture<ListComponent>;
  let mockDataService: jasmine.SpyObj<DataService>;

  beforeEach(async () => {
    const spy = jasmine.createSpyObj('DataService', ['getAllCities']);

    await TestBed.configureTestingModule({
      declarations: [ ListComponent ],
      providers: [
        { provide: DataService, useValue: spy }
      ]
    }).compileComponents();

    mockDataService = TestBed.inject(DataService) as jasmine.SpyObj<DataService>;
    fixture = TestBed.createComponent(ListComponent);
    component = fixture.componentInstance;
  });

  it('debe cargar ciudades al inicializar', () => {
    const mockCities: City[] = [
      { id: '1', name: 'Madrid' }
    ];

    mockDataService.getAllCities.and.returnValue(of(mockCities));
    
    component.ngOnInit();

    expect(component.cities).toEqual(mockCities);
    expect(component.loading).toBeFalse();
  });

  it('debe manejar errores', () => {
    mockDataService.getAllCities.and.returnValue(
      throwError(() => new Error('Error de red'))
    );

    component.ngOnInit();

    expect(component.error).toBeTruthy();
    expect(component.loading).toBeFalse();
  });
});
```

---

## Mejores prácticas

### Organización de archivos

```
src/app/
├── models/
│   ├── city.interface.ts
│   └── user.interface.ts
├── services/
│   ├── data.service.ts
│   └── auth.service.ts
├── interceptors/
│   ├── auth.interceptor.ts
│   └── logging.interceptor.ts
├── components/
│   └── list/
│       ├── list.component.ts
│       ├── list.component.html
│       ├── list.component.css
│       └── list.component.spec.ts
└── shared/
    ├── loading/
    └── error/
```

### Recomendaciones

1. **Usa interfaces TypeScript** para todos los datos de API
2. **Centraliza las URLs** en environment files
3. **Implementa manejo de errores** consistente
4. **Usa async pipe** cuando sea posible (evita memory leaks)
5. **Implementa loading states** para mejor UX
6. **Usa interceptores** para lógica transversal (auth, logging)
7. **Escribe pruebas unitarias** para servicios y componentes
8. **Implementa retry logic** para peticiones críticas
9. **Cachea respuestas** cuando sea apropiado (con shareReplay)
10. **Usa HttpParams** para query strings dinámicos

### Environment configuration

**environment.ts:**
```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:4200/api'
};
```

**environment.prod.ts:**
```typescript
export const environment = {
  production: true,
  apiUrl: 'https://api.miapp.com'
};
```

**Uso en servicio:**
```typescript
import { environment } from '../../environments/environment';

export class DataService {
  private apiUrl = `${environment.apiUrl}/cities`;
  // ...
}
```

---

## Resultado final

Al ejecutar la aplicación con `ng serve`, verás:

1. **Estado de carga inicial:** Mensaje "Cargando ciudades..." mientras se obtienen los datos
2. **Lista renderizada:** Una vez completada la petición, se muestra la lista de ciudades:
   - Madrid
   - Lisboa
   - London
   - Paris
   - Barcelona
3. **Interactividad:** Los datos se obtienen del servidor mediante HTTP GET
4. **Tipado seguro:** TypeScript valida la estructura de datos en tiempo de compilación
5. **Reactividad:** Cualquier cambio en los datos se refleja automáticamente en la UI

**Flujo de datos:**
```
API Server → HttpClient → DataService → Observable → 
Component (subscribe) → Template (ngFor) → DOM
```

---

**Fecha:** 04-2021
**Referencia:** [Peticiones GET en Angular con HttpClient](https://www.youtube.com/watch?v=yIhxl-9YVsc)