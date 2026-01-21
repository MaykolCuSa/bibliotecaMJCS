# Documentación de APIs con Swagger/OpenAPI

Guía completa para documentar APIs REST utilizando el estándar OpenAPI (Swagger) con formato YAML, desde la configuración básica hasta componentes reutilizables avanzados.

## ¿Qué es Swagger/OpenAPI?

**OpenAPI Specification** (anteriormente conocido como Swagger) es un estándar para describir APIs REST de forma legible tanto para humanos como para máquinas. Permite:
- Documentación interactiva automática
- Generación de código cliente y servidor
- Testing de endpoints
- Validación de requests/responses

**Swagger** es el conjunto de herramientas que implementan el estándar OpenAPI.

## Herramientas necesarias

### Editor de Swagger

Puedes usar el editor online oficial:
- **URL:** https://editor.swagger.io
- **Características:** 
  - Panel izquierdo: Editor de código YAML/JSON
  - Panel derecho: Vista previa de la documentación generada
  - Validación en tiempo real
  - Exportación a múltiples formatos

### Formato YAML

YAML (YAML Ain't Markup Language) es el formato recomendado por su legibilidad:

```yaml
# Sintaxis básica de YAML
clave: valor
lista:
  - item1
  - item2
objeto:
  propiedad1: valor1
  propiedad2: valor2
```

**Importante:** YAML es sensible a la indentación (usa espacios, no tabs).

## Estructura básica de un documento OpenAPI

### 1. Información general

```yaml
openapi: 3.0.1
info:
  title: API de Agencia de Viajes
  description: API REST para gestionar clientes y reservas de una agencia de viajes
  version: 1.0.0
  contact:
    name: Soporte Técnico
    email: soporte@tuviaje.com
  license:
    name: Apache 2.0
    url: https://www.apache.org/licenses/LICENSE-2.0.html

servers:
  - url: https://api.tuviaje.com/v1
    description: Servidor de producción
  - url: https://api-dev.tuviaje.com/v1
    description: Servidor de desarrollo

tags:
  - name: Clientes
    description: Operaciones relacionadas con clientes
  - name: Reservas
    description: Operaciones relacionadas con reservas
```

## Documentación de endpoints

### Endpoint POST: Crear cliente

```yaml
paths:
  /clientes:
    post:
      tags:
        - Clientes
      summary: Crear un nuevo cliente
      description: Registra un nuevo cliente en el sistema
      operationId: crearCliente
      
      parameters:
        - $ref: '#/components/parameters/TokenAuth'
      
      requestBody:
        required: true
        content:
          application/json:
            schema:
              $ref: '#/components/schemas/ClienteRequest'
            example:
              nombre: Juan
              apellido: Pérez
              email: juan.perez@example.com
              telefono: "+34612345678"
              fechaNacimiento: "1990-05-15"
      
      responses:
        '201':
          description: Cliente creado exitosamente
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ClienteResponse'
              example:
                idCliente: "12345"
                nombre: Juan
                apellido: Pérez
                email: juan.perez@example.com
                fechaRegistro: "2024-01-15T10:30:00Z"
        
        '400':
          $ref: '#/components/responses/BadRequest'
        
        '401':
          $ref: '#/components/responses/Unauthorized'
        
        '500':
          $ref: '#/components/responses/InternalError'
```

### Endpoint GET: Obtener cliente por ID

```yaml
  /clientes/{idCliente}:
    get:
      tags:
        - Clientes
      summary: Obtener información de un cliente
      description: Retorna la información detallada de un cliente específico
      operationId: obtenerCliente
      
      parameters:
        - $ref: '#/components/parameters/TokenAuth'
        - name: idCliente
          in: path
          required: true
          description: Identificador único del cliente
          schema:
            type: string
          example: "12345"
      
      responses:
        '200':
          description: Cliente encontrado
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ClienteResponse'
        
        '404':
          $ref: '#/components/responses/NotFound'
        
        '401':
          $ref: '#/components/responses/Unauthorized'
        
        '500':
          $ref: '#/components/responses/InternalError'
```

## Componentes reutilizables

Los componentes permiten definir una vez y reutilizar múltiples veces usando referencias `$ref`.

### Schemas (Modelos de datos)

```yaml
components:
  schemas:
    ClienteRequest:
      type: object
      required:
        - nombre
        - apellido
        - email
      properties:
        nombre:
          type: string
          minLength: 2
          maxLength: 50
          example: Juan
        apellido:
          type: string
          minLength: 2
          maxLength: 50
          example: Pérez
        email:
          type: string
          format: email
          example: juan.perez@example.com
        telefono:
          type: string
          pattern: '^\+?[1-9]\d{1,14}$'
          example: "+34612345678"
        fechaNacimiento:
          type: string
          format: date
          example: "1990-05-15"
    
    ClienteResponse:
      allOf:
        - $ref: '#/components/schemas/ClienteRequest'
        - type: object
          properties:
            idCliente:
              type: string
              example: "12345"
            fechaRegistro:
              type: string
              format: date-time
              example: "2024-01-15T10:30:00Z"
            activo:
              type: boolean
              default: true
    
    Error:
      type: object
      properties:
        codigo:
          type: string
          example: "ERR_400"
        mensaje:
          type: string
          example: "Datos inválidos en la petición"
        detalles:
          type: array
          items:
            type: string
          example:
            - "El campo 'email' es requerido"
            - "El formato del teléfono es inválido"
```

### Parameters (Parámetros reutilizables)

```yaml
  parameters:
    TokenAuth:
      name: Authorization
      in: header
      required: true
      description: Token de autenticación Bearer
      schema:
        type: string
      example: "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
    
    IdCliente:
      name: idCliente
      in: path
      required: true
      description: Identificador único del cliente
      schema:
        type: string
      example: "12345"
    
    Paginacion:
      name: page
      in: query
      description: Número de página para paginación
      schema:
        type: integer
        minimum: 1
        default: 1
      example: 1
    
    LimitePorPagina:
      name: limit
      in: query
      description: Cantidad de elementos por página
      schema:
        type: integer
        minimum: 1
        maximum: 100
        default: 10
      example: 10
```

### Responses (Respuestas reutilizables)

```yaml
  responses:
    BadRequest:
      description: Petición incorrecta - Datos inválidos
      content:
        application/json:
          schema:
            $ref: '#/components/schemas/Error'
          example:
            codigo: "ERR_400"
            mensaje: "Datos inválidos en la petición"
            detalles:
              - "El campo 'email' es requerido"
    
    Unauthorized:
      description: No autorizado - Token inválido o ausente
      content:
        application/json:
          schema:
            $ref: '#/components/schemas/Error'
          example:
            codigo: "ERR_401"
            mensaje: "Token de autenticación inválido"
    
    NotFound:
      description: Recurso no encontrado
      content:
        application/json:
          schema:
            $ref: '#/components/schemas/Error'
          example:
            codigo: "ERR_404"
            mensaje: "El cliente solicitado no existe"
    
    InternalError:
      description: Error interno del servidor
      content:
        application/json:
          schema:
            $ref: '#/components/schemas/Error'
          example:
            codigo: "ERR_500"
            mensaje: "Error interno del servidor"
```

### Security Schemes (Esquemas de seguridad)

```yaml
  securitySchemes:
    BearerAuth:
      type: http
      scheme: bearer
      bearerFormat: JWT
      description: Autenticación mediante token JWT
    
    ApiKeyAuth:
      type: apiKey
      in: header
      name: X-API-Key
      description: API Key para autenticación

# Aplicar seguridad globalmente
security:
  - BearerAuth: []
```

## Ejemplo completo de API

```yaml
openapi: 3.0.1
info:
  title: API de Agencia de Viajes
  version: 1.0.0
  description: API REST para gestionar clientes y reservas

servers:
  - url: https://api.tuviaje.com/v1

tags:
  - name: Clientes
    description: Gestión de clientes

paths:
  /clientes:
    post:
      tags:
        - Clientes
      summary: Crear cliente
      requestBody:
        required: true
        content:
          application/json:
            schema:
              $ref: '#/components/schemas/ClienteRequest'
      responses:
        '201':
          description: Cliente creado
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ClienteResponse'
        '400':
          $ref: '#/components/responses/BadRequest'
    
    get:
      tags:
        - Clientes
      summary: Listar clientes
      parameters:
        - $ref: '#/components/parameters/Paginacion'
        - $ref: '#/components/parameters/LimitePorPagina'
      responses:
        '200':
          description: Lista de clientes
          content:
            application/json:
              schema:
                type: object
                properties:
                  clientes:
                    type: array
                    items:
                      $ref: '#/components/schemas/ClienteResponse'
                  total:
                    type: integer
                  pagina:
                    type: integer

  /clientes/{idCliente}:
    get:
      tags:
        - Clientes
      summary: Obtener cliente
      parameters:
        - $ref: '#/components/parameters/IdCliente'
      responses:
        '200':
          description: Cliente encontrado
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ClienteResponse'
        '404':
          $ref: '#/components/responses/NotFound'

components:
  schemas:
    ClienteRequest:
      type: object
      required:
        - nombre
        - apellido
        - email
      properties:
        nombre:
          type: string
        apellido:
          type: string
        email:
          type: string
          format: email
    
    ClienteResponse:
      allOf:
        - $ref: '#/components/schemas/ClienteRequest'
        - type: object
          properties:
            idCliente:
              type: string
            fechaRegistro:
              type: string
              format: date-time
    
    Error:
      type: object
      properties:
        codigo:
          type: string
        mensaje:
          type: string

  parameters:
    IdCliente:
      name: idCliente
      in: path
      required: true
      schema:
        type: string
    
    Paginacion:
      name: page
      in: query
      schema:
        type: integer
        default: 1
    
    LimitePorPagina:
      name: limit
      in: query
      schema:
        type: integer
        default: 10

  responses:
    BadRequest:
      description: Petición incorrecta
      content:
        application/json:
          schema:
            $ref: '#/components/schemas/Error'
    
    NotFound:
      description: Recurso no encontrado
      content:
        application/json:
          schema:
            $ref: '#/components/schemas/Error'

  securitySchemes:
    BearerAuth:
      type: http
      scheme: bearer
      bearerFormat: JWT

security:
  - BearerAuth: []
```

## Buenas prácticas

### 1. Usa referencias ($ref)

Evita duplicar código usando `$ref` para reutilizar componentes:

```yaml
# ❌ Evitar
responses:
  '400':
    description: Error
    content:
      application/json:
        schema:
          type: object
          properties:
            mensaje:
              type: string

# ✅ Mejor
responses:
  '400':
    $ref: '#/components/responses/BadRequest'
```

### 2. Documenta exhaustivamente

```yaml
# Incluye descripciones, ejemplos y validaciones
properties:
  email:
    type: string
    format: email
    description: Correo electrónico del cliente
    example: "cliente@example.com"
    pattern: '^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'
```

### 3. Versionado de API

```yaml
servers:
  - url: https://api.ejemplo.com/v1
    description: Versión 1
  - url: https://api.ejemplo.com/v2
    description: Versión 2 (nueva)
```

### 4. Códigos de estado HTTP apropiados

- `200` OK - Éxito general
- `201` Created - Recurso creado
- `204` No Content - Éxito sin contenido
- `400` Bad Request - Error del cliente
- `401` Unauthorized - No autenticado
- `403` Forbidden - No autorizado
- `404` Not Found - Recurso no existe
- `500` Internal Server Error - Error del servidor

### 5. Consistencia en nombres

```yaml
# Usa snake_case o camelCase consistentemente
# ✅ Opción 1: camelCase
nombreCompleto: "Juan Pérez"
fechaNacimiento: "1990-01-01"

# ✅ Opción 2: snake_case
nombre_completo: "Juan Pérez"
fecha_nacimiento: "1990-01-01"
```

## Generación de código

Swagger permite generar código automáticamente:

### Cliente HTTP

```bash
# Generar cliente en JavaScript
npx @openapitools/openapi-generator-cli generate \
  -i swagger.yaml \
  -g javascript \
  -o ./cliente-api
```

### Servidor

```bash
# Generar servidor en Node.js
npx @openapitools/openapi-generator-cli generate \
  -i swagger.yaml \
  -g nodejs-express-server \
  -o ./servidor-api
```

## Integración con proyectos

### Express.js con Swagger UI

```javascript
const express = require('express');
const swaggerUi = require('swagger-ui-express');
const YAML = require('yamljs');

const app = express();
const swaggerDocument = YAML.load('./swagger.yaml');

// Servir documentación en /api-docs
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.listen(3000, () => {
  console.log('API corriendo en http://localhost:3000');
  console.log('Documentación en http://localhost:3000/api-docs');
});
```

### Validación automática

```javascript
const OpenApiValidator = require('express-openapi-validator');

app.use(
  OpenApiValidator.middleware({
    apiSpec: './swagger.yaml',
    validateRequests: true,
    validateResponses: true
  })
);
```

## Herramientas adicionales

- **Swagger Editor:** editor.swagger.io (online)
- **Swagger UI:** Interfaz visual para documentación
- **Swagger Codegen:** Generación de código cliente/servidor
- **Postman:** Importa archivos OpenAPI para testing
- **Stoplight Studio:** Editor visual avanzado
- **Redoc:** Generador de documentación estática

## Recursos útiles

- **Especificación oficial:** https://swagger.io/specification/
- **Editor online:** https://editor.swagger.io
- **Ejemplos:** https://github.com/OAI/OpenAPI-Specification/tree/main/examples
- **Generador de código:** https://openapi-generator.tech

---

**Fecha:** 07-2021  
**Referencia:** [Tutorial en YouTube](https://www.youtube.com)