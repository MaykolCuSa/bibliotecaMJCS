# Angular In-Memory Web API: Simulación de backend para desarrollo

Guía completa para simular un backend (API REST) en una aplicación Angular utilizando la librería `angular-in-memory-web-api`. Esta herramienta es ideal para desarrollar el frontend sin depender de un servidor real durante el desarrollo.

## ¿Qué es angular-in-memory-web-api?

Es una librería que intercepta las peticiones HTTP de Angular y responde con datos simulados almacenados en memoria. Permite trabajar con operaciones CRUD (Create, Read, Update, Delete) sin necesidad de un backend real.

**Ventajas:**
- Desarrollo frontend sin depender del backend
- Prototipado rápido de aplicaciones
- Testing y demos sin infraestructura
- No requiere configuración de servidor

## Requisitos previos

- Angular CLI instalado
- Proyecto Angular creado
- Conocimientos básicos de HTTP en Angular

## Instalación

### 1. Crear proyecto Angular (si es nuevo)

```bash
ng new mi-proyecto
cd mi-proyecto
```

### 2. Instalar la dependencia

```bash
npm install angular-in-memory-web-api --save-dev
```

**Nota:** Se usa `--save-dev` porque es una herramienta de desarrollo que no debe ir a producción.

## Configuración

### 3. Crear el servicio de datos simulados

Crea el archivo `src/app/in-memory-data.service.ts`:

```typescript
import { Injectable } from '@angular/core';
import { InMemoryDbService } from 'angular-in-memory-web-api';

@Injectable({
  providedIn: 'root'
})
export class InMemoryDataService implements InMemoryDbService {
  
  createDb() {
    // Define tus datos simulados aquí
    const ciudades = [
      { id: 1, name: 'Madrid' },
      { id: 2, name: 'Barcelona' },
      { id: 3, name: 'Valencia' },
      { id: 4, name: 'Sevilla' },
      { id: 5, name: 'Bilbao' }
    ];
    
    const usuarios = [
      { id: 1, nombre: 'Juan', email: 'juan@example.com' },
      { id: 2, nombre: 'María', email: 'maria@example.com' }
    ];
    
    // Retorna un objeto con las colecciones
    return { ciudades, usuarios };
  }
}
```

**Importante:** El nombre de cada propiedad (`ciudades`, `usuarios`) se convierte automáticamente en un endpoint de la API.

### 4. Registrar en el módulo principal

Modifica `src/app/app.module.ts`:

```typescript
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { HttpClientInMemoryWebApiModule } from 'angular-in-memory-web-api';

import { AppComponent } from './app.component';
import { InMemoryDataService } from './in-memory-data.service';

@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    // Configuración de la API simulada
    HttpClientInMemoryWebApiModule.forRoot(
      InMemoryDataService,
      { 
        dataEncapsulation: false,
        delay: 500  // Simula latencia de red (opcional)
      }
    )
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
```

**Opciones de configuración:**
- `dataEncapsulation: false` - Los datos se devuelven directamente sin envoltura
- `delay` - Milisegundos de retraso para simular latencia de red
- `passThruUnknownUrl: true` - Permite peticiones a URLs externas reales

## Uso de la API simulada

### 5. Crear un servicio para consumir la API

Genera un servicio con Angular CLI:

```bash
ng generate service services/ciudad
```

En `ciudad.service.ts`:

```typescript
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Ciudad {
  id: number;
  name: string;
}

@Injectable({
  providedIn: 'root'
})
export class CiudadService {
  
  private apiUrl = 'api/ciudades';  // URL de la API simulada

  constructor(private http: HttpClient) { }

  // Obtener todas las ciudades
  getCiudades(): Observable<Ciudad[]> {
    return this.http.get<Ciudad[]>(this.apiUrl);
  }

  // Obtener una ciudad por ID
  getCiudad(id: number): Observable<Ciudad> {
    return this.http.get<Ciudad>(`${this.apiUrl}/${id}`);
  }

  // Crear una nueva ciudad
  addCiudad(ciudad: Ciudad): Observable<Ciudad> {
    return this.http.post<Ciudad>(this.apiUrl, ciudad);
  }

  // Actualizar una ciudad
  updateCiudad(ciudad: Ciudad): Observable<any> {
    return this.http.put(`${this.apiUrl}/${ciudad.id}`, ciudad);
  }

  // Eliminar una ciudad
  deleteCiudad(id: number): Observable<Ciudad> {
    return this.http.delete<Ciudad>(`${this.apiUrl}/${id}`);
  }
}
```

### 6. Usar el servicio en un componente

En `app.component.ts`:

```typescript
import { Component, OnInit } from '@angular/core';
import { CiudadService, Ciudad } from './services/ciudad.service';

@Component({
  selector: 'app-root',
  template: `
    <h1>Ciudades</h1>
    <ul>
      <li *ngFor="let ciudad of ciudades">
        {{ ciudad.id }} - {{ ciudad.name }}
      </li>
    </ul>
  `
})
export class AppComponent implements OnInit {
  ciudades: Ciudad[] = [];

  constructor(private ciudadService: CiudadService) {}

  ngOnInit(): void {
    this.ciudadService.getCiudades()
      .subscribe(data => this.ciudades = data);
  }
}
```

## Endpoints automáticos generados

Para la colección `ciudades`, la librería genera automáticamente:

| Método | Endpoint | Acción |
|--------|----------|--------|
| GET | `api/ciudades` | Obtener todas las ciudades |
| GET | `api/ciudades/:id` | Obtener una ciudad específica |
| POST | `api/ciudades` | Crear una nueva ciudad |
| PUT | `api/ciudades/:id` | Actualizar una ciudad |
| DELETE | `api/ciudades/:id` | Eliminar una ciudad |

## Búsqueda y filtrado

La API simulada también soporta búsquedas:

```typescript
// Buscar ciudades por nombre
getCiudadesByName(name: string): Observable<Ciudad[]> {
  return this.http.get<Ciudad[]>(`api/ciudades/?name=${name}`);
}
```

## Desactivar para producción

Cuando estés listo para producción, simplemente comenta o elimina la importación en `app.module.ts`:

```typescript
// HttpClientInMemoryWebApiModule.forRoot(InMemoryDataService)
```

O usa una variable de entorno:

```typescript
import { environment } from '../environments/environment';

imports: [
  BrowserModule,
  HttpClientModule,
  // Solo en desarrollo
  ...(!environment.production ? 
    [HttpClientInMemoryWebApiModule.forRoot(InMemoryDataService)] : 
    [])
]
```

## Ventajas y limitaciones

**✅ Ventajas:**
- Desarrollo sin backend
- Testing simplificado
- Generación automática de CRUD
- Simula latencia de red

**⚠️ Limitaciones:**
- No persiste datos (se pierden al recargar)
- No valida lógica de negocio compleja
- No reemplaza testing con API real
- Solo para desarrollo/prototipos

---

**Fecha:** 04-2023  
**Referencia:** [Tutorial en YouTube](http://www.youtube.com/watch?v=lBSDoTADbAA)