# Diferencias entre HTTP PUT y PATCH al desarrollar una API REST

Guía práctica sobre cuándo usar PUT vs PATCH para actualizar recursos en APIs RESTful, con ejemplos de código y mejores prácticas.

## HTTP PUT: Reemplazo total del recurso

### Concepto

PUT toma los datos del cuerpo de la petición y los asigna completamente al recurso especificado en la URL, reemplazando toda la información existente.

### Funcionamiento

Se espera que envíes la representación completa del recurso. Es equivalente a decir: "Aquí tienes la nueva versión completa de este usuario; reemplaza toda la información anterior por esta".

### Ejemplo práctico

**Recurso actual en la base de datos:**

```json
{
  "id": 123,
  "nombre": "Juan Pérez",
  "email": "juan@example.com",
  "telefono": "555-1234",
  "foto": "https://example.com/foto.jpg",
  "fechaRegistro": "2023-01-15"
}
```

**Petición PUT para cambiar solo el email:**

```http
PUT /api/usuarios/123
Content-Type: application/json

{
  "id": 123,
  "nombre": "Juan Pérez",
  "email": "nuevo@example.com",
  "telefono": "555-1234",
  "foto": "https://example.com/foto.jpg",
  "fechaRegistro": "2023-01-15"
}
```

**Resultado:** Debes enviar TODOS los campos, incluso los que no cambiaron.

### Ventajas

- Idempotente: ejecutar la misma petición múltiples veces produce el mismo resultado
- Semántica clara: reemplazo completo del recurso
- Previene inconsistencias por actualizaciones parciales

### Desventajas

- Ineficiente para cambios pequeños
- Requiere conocer todos los campos del recurso
- Mayor uso de ancho de banda
- Puede sobrescribir cambios concurrentes no deseados

### Implementación en Node.js/Express

```javascript
app.put('/api/usuarios/:id', async (req, res) => {
  const { id } = req.params;
  const nuevoUsuario = req.body;
  
  // Validar que TODOS los campos requeridos están presentes
  if (!nuevoUsuario.nombre || !nuevoUsuario.email || !nuevoUsuario.telefono) {
    return res.status(400).json({ 
      error: 'PUT requiere todos los campos del recurso' 
    });
  }
  
  // Reemplazar completamente el recurso
  const resultado = await Usuario.findByIdAndUpdate(
    id, 
    nuevoUsuario, 
    { 
      overwrite: true, // Reemplazar todo el documento
      new: true 
    }
  );
  
  res.json(resultado);
});
```

---

## HTTP PATCH: Modificación parcial del recurso

### Concepto

PATCH envía solo los cambios específicos que deseas aplicar a un recurso existente, sin necesidad de enviar la representación completa.

### Funcionamiento

Solo envías los campos que deseas modificar. El servidor recibe esos campos, actualiza únicamente esos valores en la base de datos y mantiene el resto del recurso intacto.

### Ejemplo práctico

**Recurso actual en la base de datos:**

```json
{
  "id": 123,
  "nombre": "Juan Pérez",
  "email": "juan@example.com",
  "telefono": "555-1234",
  "foto": "https://example.com/foto.jpg",
  "fechaRegistro": "2023-01-15"
}
```

**Petición PATCH para cambiar solo el email:**

```http
PATCH /api/usuarios/123
Content-Type: application/json

{
  "email": "nuevo@example.com"
}
```

**Resultado en la base de datos:**

```json
{
  "id": 123,
  "nombre": "Juan Pérez",
  "email": "nuevo@example.com",
  "telefono": "555-1234",
  "foto": "https://example.com/foto.jpg",
  "fechaRegistro": "2023-01-15"
}
```

Solo cambió el email, el resto permaneció igual.

### Ventajas

- Eficiente: solo envías lo que cambia
- Menor uso de ancho de banda
- Ideal para APIs móviles con conexiones lentas
- Más seguro: no arriesgas sobrescribir campos no intencionados

### Desventajas

- Más complejo de implementar correctamente
- Puede no ser idempotente dependiendo de la implementación
- Requiere validación cuidadosa de campos parciales

### Implementación en Node.js/Express

```javascript
app.patch('/api/usuarios/:id', async (req, res) => {
  const { id } = req.params;
  const actualizaciones = req.body;
  
  // Validar que solo se actualicen campos permitidos
  const camposPermitidos = ['nombre', 'email', 'telefono', 'foto'];
  const camposActualizar = Object.keys(actualizaciones);
  
  const esActualizacionValida = camposActualizar.every(
    campo => camposPermitidos.includes(campo)
  );
  
  if (!esActualizacionValida) {
    return res.status(400).json({ 
      error: 'Campos inválidos en la actualización' 
    });
  }
  
  // Actualizar solo los campos enviados
  const resultado = await Usuario.findByIdAndUpdate(
    id, 
    { $set: actualizaciones }, // Solo actualiza los campos enviados
    { 
      new: true,
      runValidators: true 
    }
  );
  
  res.json(resultado);
});
```

---

## Comparación directa

| Aspecto | PUT | PATCH |
|---------|-----|-------|
| **Propósito** | Reemplazar recurso completo | Modificar parcialmente |
| **Datos enviados** | Todos los campos | Solo campos a modificar |
| **Idempotencia** | Sí, garantizada | Depende de la implementación |
| **Ancho de banda** | Mayor | Menor |
| **Complejidad** | Menor | Mayor |
| **Uso recomendado** | Reemplazos completos | Actualizaciones pequeñas |

## Ejemplos con diferentes tecnologías

### Python/Flask

```python
from flask import Flask, request, jsonify

@app.route('/api/usuarios/<int:id>', methods=['PUT'])
def actualizar_usuario_completo(id):
    datos = request.get_json()
    
    # Validar campos requeridos
    campos_requeridos = ['nombre', 'email', 'telefono']
    if not all(campo in datos for campo in campos_requeridos):
        return jsonify({'error': 'PUT requiere todos los campos'}), 400
    
    # Reemplazar usuario completo
    usuario = Usuario.query.get(id)
    usuario.nombre = datos['nombre']
    usuario.email = datos['email']
    usuario.telefono = datos['telefono']
    # ... todos los demás campos
    
    db.session.commit()
    return jsonify(usuario.to_dict())

@app.route('/api/usuarios/<int:id>', methods=['PATCH'])
def actualizar_usuario_parcial(id):
    datos = request.get_json()
    usuario = Usuario.query.get(id)
    
    # Actualizar solo campos enviados
    for campo, valor in datos.items():
        if hasattr(usuario, campo):
            setattr(usuario, campo, valor)
    
    db.session.commit()
    return jsonify(usuario.to_dict())
```

### PHP/Laravel

```php
// PUT - Actualización completa
public function update(Request $request, $id)
{
    $request->validate([
        'nombre' => 'required',
        'email' => 'required|email',
        'telefono' => 'required',
    ]);
    
    $usuario = Usuario::findOrFail($id);
    $usuario->fill($request->all()); // Reemplaza todos los campos
    $usuario->save();
    
    return response()->json($usuario);
}

// PATCH - Actualización parcial
public function updateParcial(Request $request, $id)
{
    $usuario = Usuario::findOrFail($id);
    $usuario->update($request->only(['nombre', 'email', 'telefono']));
    
    return response()->json($usuario);
}
```

## Mejores prácticas

### 1. Usar PUT cuando

- Necesitas garantizar idempotencia
- El cliente tiene la representación completa del recurso
- Quieres evitar actualizaciones parciales inconsistentes
- Estás creando o reemplazando un recurso con un ID conocido

### 2. Usar PATCH cuando

- Solo necesitas modificar algunos campos
- Estás en un entorno con ancho de banda limitado (móvil)
- Quieres minimizar la transferencia de datos
- Los recursos tienen muchos campos y raramente se actualizan todos

### 3. Validación

```javascript
// Ejemplo de validación robusta para PATCH
app.patch('/api/usuarios/:id', async (req, res) => {
  const actualizaciones = req.body;
  
  // Validar campos específicos si están presentes
  if (actualizaciones.email && !validarEmail(actualizaciones.email)) {
    return res.status(400).json({ error: 'Email inválido' });
  }
  
  if (actualizaciones.telefono && !validarTelefono(actualizaciones.telefono)) {
    return res.status(400).json({ error: 'Teléfono inválido' });
  }
  
  // Continuar con la actualización...
});
```

### 4. Manejo de errores

```javascript
// Respuestas apropiadas según el método
app.put('/api/usuarios/:id', async (req, res) => {
  try {
    // 400 si faltan campos requeridos
    // 404 si el recurso no existe
    // 200 o 204 si la actualización fue exitosa
  } catch (error) {
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});
```

## Conclusión

Aunque en el mundo laboral a veces se usan indistintamente o no se valora estrictamente la diferencia, conocerla es fundamental para:

- Diseñar APIs eficientes y profesionales
- Alinearse con los estándares HTTP
- Optimizar el uso de recursos de red
- Proporcionar una mejor experiencia de desarrollo

**Regla práctica:**
- **PUT**: "Aquí está el recurso completo, reemplaza todo"
- **PATCH**: "Solo cambia estos campos específicos"

---

**Fecha:** 05-2022  
**Referencia:** [HTTP PUT y PATCH al desarrollar una API REST](http://www.youtube.com/watch?v=94khbVROnGw)