# Crear un CRUD completo en Laravel 8

Guía completa para desarrollar un sistema CRUD (Create, Read, Update, Delete) en Laravel 8 con autenticación, carga de archivos, validación de formularios y Bootstrap para el frontend.

## Introducción

Un **CRUD** es la base de cualquier aplicación web. Este tutorial cubre la creación de un sistema completo de gestión de empleados con todas las funcionalidades necesarias.

**Características implementadas:**

```
✅ Crear, leer, actualizar y eliminar registros
✅ Sistema de autenticación (login/registro)
✅ Carga y gestión de imágenes
✅ Validación de formularios
✅ Paginación de resultados
✅ Mensajes flash
✅ Protección de rutas con middleware
✅ Bootstrap para UI responsiva
```

**Stack tecnológico:**

```
- Laravel 8.x
- PHP 8.0+
- MySQL 5.7+
- Bootstrap 4/5
- Blade Templates
```

## Requisitos previos

### Software necesario

```bash
# Verificar versiones instaladas
php -v        # PHP 8.0 o superior
composer -V   # Composer 2.x
mysql --version  # MySQL 5.7+
```

### Instalación de XAMPP (opcional)

```
1. Descargar XAMPP desde apachefriends.org
2. Instalar con Apache y MySQL
3. Iniciar Apache y MySQL desde el panel de control
4. Verificar en: http://localhost
```

## Creación del proyecto

### 1. Crear proyecto Laravel

```bash
# Crear proyecto nuevo
composer create-project laravel/laravel sistema

# Navegar al directorio
cd sistema

# Iniciar servidor de desarrollo
php artisan serve

# Resultado: http://127.0.0.1:8000
```

### 2. Configurar base de datos

```bash
# Crear base de datos en MySQL
mysql -u root -p
```

```sql
CREATE DATABASE sistema_empleados CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
EXIT;
```

### 3. Configurar archivo .env

```env
# .env
APP_NAME="Sistema de Empleados"
APP_ENV=local
APP_KEY=base64:GENERADO_AUTOMATICAMENTE
APP_DEBUG=true
APP_URL=http://localhost:8000

LOG_CHANNEL=stack

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=sistema_empleados
DB_USERNAME=root
DB_PASSWORD=

BROADCAST_DRIVER=log
CACHE_DRIVER=file
FILESYSTEM_DRIVER=local
QUEUE_CONNECTION=sync
SESSION_DRIVER=file
SESSION_LIFETIME=120
```

### 4. Probar conexión

```bash
# Probar conexión a la base de datos
php artisan migrate

# Si funciona, se crearán las tablas por defecto
```

## Crear estructura MVC

### 1. Generar modelo, migración y controlador

```bash
# Comando artisan que genera todo de una vez
# -m: migración
# -c: controlador
# -r: métodos resource
php artisan make:model Empleado -mcr

# Resultado:
# Model created successfully: app/Models/Empleado.php
# Migration created successfully: database/migrations/xxxx_create_empleados_table.php
# Controller created successfully: app/Http/Controllers/EmpleadoController.php
```

### 2. Definir migración

```php
<?php
// database/migrations/xxxx_xx_xx_xxxxxx_create_empleados_table.php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateEmpleadosTable extends Migration
{
    /**
     * Ejecutar las migraciones.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('empleados', function (Blueprint $table) {
            $table->id();
            $table->string('nombre', 100);
            $table->string('apellidoPaterno', 100);
            $table->string('apellidoMaterno', 100);
            $table->string('correo', 150)->unique();
            $table->string('foto', 255)->nullable();
            $table->timestamps();
        });
    }

    /**
     * Revertir las migraciones.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('empleados');
    }
}
```

### 3. Ejecutar migración

```bash
# Ejecutar migraciones pendientes
php artisan migrate

# Resultado:
# Migrating: xxxx_xx_xx_xxxxxx_create_empleados_table
# Migrated:  xxxx_xx_xx_xxxxxx_create_empleados_table (50.23ms)
```

### 4. Configurar modelo

```php
<?php
// app/Models/Empleado.php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Empleado extends Model
{
    use HasFactory;

    /**
     * La tabla asociada con el modelo.
     *
     * @var string
     */
    protected $table = 'empleados';

    /**
     * Los atributos que se pueden asignar masivamente.
     *
     * @var array
     */
    protected $fillable = [
        'nombre',
        'apellidoPaterno',
        'apellidoMaterno',
        'correo',
        'foto'
    ];

    /**
     * Los atributos que deben ser casteados.
     *
     * @var array
     */
    protected $casts = [
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    /**
     * Obtener el nombre completo del empleado.
     *
     * @return string
     */
    public function getNombreCompletoAttribute()
    {
        return "{$this->nombre} {$this->apellidoPaterno} {$this->apellidoMaterno}";
    }

    /**
     * Obtener la URL de la foto.
     *
     * @return string
     */
    public function getFotoUrlAttribute()
    {
        if ($this->foto) {
            return asset('storage/' . $this->foto);
        }
        return asset('images/default-avatar.png');
    }
}
```

## Configurar rutas

### Archivo de rutas web.php

```php
<?php
// routes/web.php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\EmpleadoController;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
*/

// Ruta principal
Route::get('/', function () {
    return view('welcome');
});

// Rutas de autenticación (se configurarán después)
Auth::routes();

// Ruta del home después del login
Route::get('/home', [App\Http\Controllers\HomeController::class, 'index'])
    ->name('home');

// Rutas del CRUD de Empleados (protegidas con autenticación)
Route::resource('empleado', EmpleadoController::class)
    ->middleware('auth');

/*
Route::resource genera automáticamente estas rutas:

GET    /empleado              - index()   - Listar todos
GET    /empleado/create       - create()  - Formulario de creación
POST   /empleado              - store()   - Guardar nuevo
GET    /empleado/{id}         - show()    - Mostrar uno
GET    /empleado/{id}/edit    - edit()    - Formulario de edición
PUT    /empleado/{id}         - update()  - Actualizar
DELETE /empleado/{id}         - destroy() - Eliminar
*/
```

### Ver rutas disponibles

```bash
# Listar todas las rutas registradas
php artisan route:list

# Filtrar rutas de empleado
php artisan route:list --path=empleado
```

## Controlador completo

```php
<?php
// app/Http/Controllers/EmpleadoController.php

namespace App\Http\Controllers;

use App\Models\Empleado;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class EmpleadoController extends Controller
{
    /**
     * Mostrar lista de empleados.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
    {
        // Obtener todos los empleados con paginación
        $empleados = Empleado::orderBy('created_at', 'desc')->paginate(10);
        
        return view('empleado.index', compact('empleados'));
    }

    /**
     * Mostrar formulario de creación.
     *
     * @return \Illuminate\Http\Response
     */
    public function create()
    {
        return view('empleado.create');
    }

    /**
     * Guardar nuevo empleado.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\Response
     */
    public function store(Request $request)
    {
        // Validar datos del formulario
        $validated = $request->validate([
            'nombre' => 'required|string|max:100',
            'apellidoPaterno' => 'required|string|max:100',
            'apellidoMaterno' => 'required|string|max:100',
            'correo' => 'required|email|max:150|unique:empleados,correo',
            'foto' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048'
        ], [
            'nombre.required' => 'El nombre es obligatorio',
            'apellidoPaterno.required' => 'El apellido paterno es obligatorio',
            'apellidoMaterno.required' => 'El apellido materno es obligatorio',
            'correo.required' => 'El correo es obligatorio',
            'correo.email' => 'El correo debe ser válido',
            'correo.unique' => 'Este correo ya está registrado',
            'foto.image' => 'El archivo debe ser una imagen',
            'foto.mimes' => 'La imagen debe ser jpg, jpeg, png o gif',
            'foto.max' => 'La imagen no debe pesar más de 2MB'
        ]);

        // Procesar la foto si existe
        $rutaFoto = null;
        if ($request->hasFile('foto')) {
            $rutaFoto = $request->file('foto')->store('uploads', 'public');
        }

        // Crear el empleado
        Empleado::create([
            'nombre' => $validated['nombre'],
            'apellidoPaterno' => $validated['apellidoPaterno'],
            'apellidoMaterno' => $validated['apellidoMaterno'],
            'correo' => $validated['correo'],
            'foto' => $rutaFoto
        ]);

        // Mensaje flash y redirección
        return redirect()->route('empleado.index')
            ->with('success', 'Empleado creado exitosamente');
    }

    /**
     * Mostrar un empleado específico.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function show($id)
    {
        $empleado = Empleado::findOrFail($id);
        return view('empleado.show', compact('empleado'));
    }

    /**
     * Mostrar formulario de edición.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function edit($id)
    {
        $empleado = Empleado::findOrFail($id);
        return view('empleado.edit', compact('empleado'));
    }

    /**
     * Actualizar empleado.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function update(Request $request, $id)
    {
        $empleado = Empleado::findOrFail($id);

        // Validar datos (correo único excepto para este empleado)
        $validated = $request->validate([
            'nombre' => 'required|string|max:100',
            'apellidoPaterno' => 'required|string|max:100',
            'apellidoMaterno' => 'required|string|max:100',
            'correo' => 'required|email|max:150|unique:empleados,correo,' . $id,
            'foto' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048'
        ]);

        // Actualizar datos básicos
        $empleado->nombre = $validated['nombre'];
        $empleado->apellidoPaterno = $validated['apellidoPaterno'];
        $empleado->apellidoMaterno = $validated['apellidoMaterno'];
        $empleado->correo = $validated['correo'];

        // Si hay nueva foto
        if ($request->hasFile('foto')) {
            // Eliminar foto anterior si existe
            if ($empleado->foto) {
                Storage::disk('public')->delete($empleado->foto);
            }

            // Guardar nueva foto
            $empleado->foto = $request->file('foto')->store('uploads', 'public');
        }

        $empleado->save();

        return redirect()->route('empleado.index')
            ->with('success', 'Empleado actualizado exitosamente');
    }

    /**
     * Eliminar empleado.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function destroy($id)
    {
        $empleado = Empleado::findOrFail($id);

        // Eliminar foto si existe
        if ($empleado->foto) {
            Storage::disk('public')->delete($empleado->foto);
        }

        // Eliminar registro
        $empleado->delete();

        return redirect()->route('empleado.index')
            ->with('success', 'Empleado eliminado exitosamente');
    }
}
```

## Vistas Blade

### Layout principal

```blade
{{-- resources/views/layouts/app.blade.php --}}
<!doctype html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    
    <!-- CSRF Token -->
    <meta name="csrf-token" content="{{ csrf_token() }}">
    
    <title>{{ config('app.name', 'Laravel') }}</title>
    
    <!-- Fonts -->
    <link rel="dns-prefetch" href="//fonts.gstatic.com">
    <link href="https://fonts.googleapis.com/css?family=Nunito" rel="stylesheet">
    
    <!-- Styles -->
    <link href="{{ asset('css/app.css') }}" rel="stylesheet">
    
    <!-- Bootstrap Icons -->
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.10.0/font/bootstrap-icons.css">
    
    @yield('styles')
</head>
<body>
    <div id="app">
        <nav class="navbar navbar-expand-md navbar-light bg-white shadow-sm">
            <div class="container">
                <a class="navbar-brand" href="{{ url('/') }}">
                    {{ config('app.name', 'Laravel') }}
                </a>
                <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent">
                    <span class="navbar-toggler-icon"></span>
                </button>

                <div class="collapse navbar-collapse" id="navbarSupportedContent">
                    <!-- Left Side Of Navbar -->
                    <ul class="navbar-nav me-auto">
                        @auth
                            <li class="nav-item">
                                <a class="nav-link" href="{{ route('empleado.index') }}">
                                    <i class="bi bi-people-fill"></i> Empleados
                                </a>
                            </li>
                        @endauth
                    </ul>

                    <!-- Right Side Of Navbar -->
                    <ul class="navbar-nav ms-auto">
                        @guest
                            @if (Route::has('login'))
                                <li class="nav-item">
                                    <a class="nav-link" href="{{ route('login') }}">Iniciar Sesión</a>
                                </li>
                            @endif

                            @if (Route::has('register'))
                                <li class="nav-item">
                                    <a class="nav-link" href="{{ route('register') }}">Registrarse</a>
                                </li>
                            @endif
                        @else
                            <li class="nav-item dropdown">
                                <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown">
                                    {{ Auth::user()->name }}
                                </a>

                                <div class="dropdown-menu dropdown-menu-end">
                                    <a class="dropdown-item" href="{{ route('logout') }}"
                                       onclick="event.preventDefault(); document.getElementById('logout-form').submit();">
                                        Cerrar Sesión
                                    </a>

                                    <form id="logout-form" action="{{ route('logout') }}" method="POST" class="d-none">
                                        @csrf
                                    </form>
                                </div>
                            </li>
                        @endguest
                    </ul>
                </div>
            </div>
        </nav>

        <main class="py-4">
            {{-- Mensajes Flash --}}
            @if(session('success'))
                <div class="container">
                    <div class="alert alert-success alert-dismissible fade show" role="alert">
                        <i class="bi bi-check-circle-fill"></i> {{ session('success') }}
                        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
                    </div>
                </div>
            @endif

            @if(session('error'))
                <div class="container">
                    <div class="alert alert-danger alert-dismissible fade show" role="alert">
                        <i class="bi bi-exclamation-triangle-fill"></i> {{ session('error') }}
                        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
                    </div>
                </div>
            @endif

            @yield('content')
        </main>
    </div>
    
    <!-- Scripts -->
    <script src="{{ asset('js/app.js') }}"></script>
    @yield('scripts')
</body>
</html>
```

### Vista index (lista de empleados)

```blade
{{-- resources/views/empleado/index.blade.php --}}
@extends('layouts.app')

@section('content')
<div class="container">
    <div class="row justify-content-center">
        <div class="col-md-12">
            <div class="card">
                <div class="card-header d-flex justify-content-between align-items-center">
                    <h4 class="mb-0"><i class="bi bi-people-fill"></i> Lista de Empleados</h4>
                    <a href="{{ route('empleado.create') }}" class="btn btn-primary">
                        <i class="bi bi-plus-circle"></i> Nuevo Empleado
                    </a>
                </div>

                <div class="card-body">
                    @if($empleados->count() > 0)
                        <div class="table-responsive">
                            <table class="table table-hover table-striped">
                                <thead class="table-dark">
                                    <tr>
                                        <th>#</th>
                                        <th>Foto</th>
                                        <th>Nombre Completo</th>
                                        <th>Correo</th>
                                        <th>Fecha de Registro</th>
                                        <th>Acciones</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    @foreach($empleados as $empleado)
                                        <tr>
                                            <td>{{ $empleado->id }}</td>
                                            <td>
                                                <img src="{{ $empleado->foto_url }}" 
                                                     alt="Foto de {{ $empleado->nombre }}" 
                                                     class="rounded-circle"
                                                     width="50" 
                                                     height="50"
                                                     style="object-fit: cover;">
                                            </td>
                                            <td>{{ $empleado->nombre_completo }}</td>
                                            <td>{{ $empleado->correo }}</td>
                                            <td>{{ $empleado->created_at->format('d/m/Y') }}</td>
                                            <td>
                                                <div class="btn-group" role="group">
                                                    <a href="{{ route('empleado.show', $empleado->id) }}" 
                                                       class="btn btn-info btn-sm"
                                                       title="Ver detalles">
                                                        <i class="bi bi-eye-fill"></i>
                                                    </a>
                                                    
                                                    <a href="{{ route('empleado.edit', $empleado->id) }}" 
                                                       class="btn btn-warning btn-sm"
                                                       title="Editar">
                                                        <i class="bi bi-pencil-fill"></i>
                                                    </a>
                                                    
                                                    <form action="{{ route('empleado.destroy', $empleado->id) }}" 
                                                          method="POST" 
                                                          class="d-inline"
                                                          onsubmit="return confirm('¿Estás seguro de eliminar este empleado?');">
                                                        @csrf
                                                        @method('DELETE')
                                                        <button type="submit" 
                                                                class="btn btn-danger btn-sm"
                                                                title="Eliminar">
                                                            <i class="bi bi-trash-fill"></i>
                                                        </button>
                                                    </form>
                                                </div>
                                            </td>
                                        </tr>
                                    @endforeach
                                </tbody>
                            </table>
                        </div>

                        {{-- Paginación --}}
                        <div class="d-flex justify-content-center mt-3">
                            {{ $empleados->links() }}
                        </div>
                    @else
                        <div class="alert alert-info text-center">
                            <i class="bi bi-info-circle"></i> No hay empleados registrados.
                            <a href="{{ route('empleado.create') }}">Crear el primero</a>
                        </div>
                    @endif
                </div>
            </div>
        </div>
    </div>
</div>
@endsection
```

### Vista create (formulario de creación)

```blade
{{-- resources/views/empleado/create.blade.php --}}
@extends('layouts.app')

@section('content')
<div class="container">
    <div class="row justify-content-center">
        <div class="col-md-8">
            <div class="card">
                <div class="card-header">
                    <h4 class="mb-0"><i class="bi bi-person-plus-fill"></i> Nuevo Empleado</h4>
                </div>

                <div class="card-body">
                    <form action="{{ route('empleado.store') }}" 
                          method="POST" 
                          enctype="multipart/form-data">
                        @csrf
                        @include('empleado.form')

                        <div class="d-flex justify-content-between">
                            <a href="{{ route('empleado.index') }}" class="btn btn-secondary">
                                <i class="bi bi-arrow-left"></i> Cancelar
                            </a>
                            <button type="submit" class="btn btn-success">
                                <i class="bi bi-save"></i> Guardar Empleado
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    </div>
</div>
@endsection
```

### Vista edit (formulario de edición)

```blade
{{-- resources/views/empleado/edit.blade.php --}}
@extends('layouts.app')

@section('content')
<div class="container">
    <div class="row justify-content-center">
        <div class="col-md-8">
            <div class="card">
                <div class="card-header">
                    <h4 class="mb-0"><i class="bi bi-pencil-square"></i> Editar Empleado</h4>
                </div>

                <div class="card-body">
                    <form action="{{ route('empleado.update', $empleado->id) }}" 
                          method="POST" 
                          enctype="multipart/form-data">
                        @csrf
                        @method('PUT')
                        @include('empleado.form')

                        <div class="d-flex justify-content-between">
                            <a href="{{ route('empleado.index') }}" class="btn btn-secondary">
                                <i class="bi bi-arrow-left"></i> Cancelar
                            </a>
                            <button type="submit" class="btn btn-primary">
                                <i class="bi bi-save"></i> Actualizar Empleado
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    </div>
</div>
@endsection
```

### Formulario compartido (form.blade.php)

```blade
{{-- resources/views/empleado/form.blade.php --}}

<div class="row mb-3">
    <div class="col-md-6">
        <label for="nombre" class="form-label">Nombre <span class="text-danger">*</span></label>
        <input type="text" 
               class="form-control @error('nombre') is-invalid @enderror" 
               id="nombre" 
               name="nombre" 
               value="{{ old('nombre', $empleado->nombre ?? '') }}"
               placeholder="Ej: Juan"
               required>
        @error('nombre')
            <div class="invalid-feedback">{{ $message }}</div>
        @enderror
    </div>

    <div class="col-md-6">
        <label for="apellidoPaterno" class="form-label">Apellido Paterno <span class="text-danger">*</span></label>
        <input type="text" 
               class="form-control @error('apellidoPaterno') is-invalid @enderror" 
               id="apellidoPaterno" 
               name="apellidoPaterno" 
               value="{{ old('apellidoPaterno', $empleado->apellidoPaterno ?? '') }}"
               placeholder="Ej: Pérez"
               required>
        @error('apellidoPaterno')
            <div class="invalid-feedback">{{ $message }}</div>
        @enderror
    </div>
</div>

<div class="row mb-3">
    <div class="col-md-6">
        <label for="apellidoMaterno" class="form-label">Apellido Materno <span class="text-danger">*</span></label>
        <input type="text" 
               class="form-control @error('apellidoMaterno') is-invalid @enderror" 
               id="apellidoMaterno" 
               name="apellidoMaterno" 
               value="{{ old('apellidoMaterno', $empleado->apellidoMaterno ?? '') }}"
               placeholder="Ej: García"
               required>
        @error('apellidoMaterno')
            <div class="invalid-feedback">{{ $message }}</div>
        @enderror
    </div>

    <div class="col-md-6">
        <label for="correo" class="form-label">Correo Electrónico <span class="text-danger">*</span></label>
        <input type="email" 
               class="form-control @error('correo') is-invalid @enderror" 
               id="correo" 
               name="correo" 
               value="{{ old('correo', $empleado->correo ?? '') }}"
               placeholder="ejemplo@correo.com"
               required>
        @error('correo')
            <div class="invalid-feedback">{{ $message }}</div>
        @enderror
    </div>
</div>

<div class="mb-3">
    <label for="foto" class="form-label">Foto del Empleado</label>
    
    @if(isset($empleado) && $empleado->foto)
        <div class="mb-2">
            <img src="{{ $empleado->foto_url }}" 
                 alt="Foto actual" 
                 class="img-thumbnail"
                 width="150">
            <p class="text-muted small mt-1">Foto actual</p>
        </div>
    @endif
    
    <input type="file" 
           class="form-control @error('foto') is-invalid @enderror" 
           id="foto" 
           name="foto"
           accept="image/jpeg,image/png,image/jpg,image/gif"
           onchange="previewImage(this)">
    
    <small class="form-text text-muted">
        Formatos permitidos: JPG, JPEG, PNG, GIF. Tamaño máximo: 2MB
    </small>
    
    @error('foto')
        <div class="invalid-feedback">{{ $message }}</div>
    @enderror
    
    {{-- Preview de la imagen seleccionada --}}
    <div id="preview" class="mt-2" style="display: none;">
        <img id="preview-image" class="img-thumbnail" width="150">
        <p class="text-muted small mt-1">Vista previa</p>
    </div>
</div>

<hr class="my-4">

@push('scripts')
<script>
function previewImage(input) {
    const preview = document.getElementById('preview');
    const previewImage = document.getElementById('preview-image');
    
    if (input.files && input.files[0]) {
        const reader = new FileReader();
        
        reader.onload = function(e) {
            previewImage.src = e.target.result;
            preview.style.display = 'block';
        }
        
        reader.readAsDataURL(input.files[0]);
    } else {
        preview.style.display = 'none';
    }
}
</script>
@endpush
```

### Vista show (detalles del empleado)

```blade
{{-- resources/views/empleado/show.blade.php --}}
@extends('layouts.app')

@section('content')
<div class="container">
    <div class="row justify-content-center">
        <div class="col-md-8">
            <div class="card">
                <div class="card-header d-flex justify-content-between align-items-center">
                    <h4 class="mb-0"><i class="bi bi-person-badge"></i> Detalles del Empleado</h4>
                    <a href="{{ route('empleado.index') }}" class="btn btn-secondary btn-sm">
                        <i class="bi bi-arrow-left"></i> Volver
                    </a>
                </div>

                <div class="card-body">
                    <div class="row">
                        <div class="col-md-4 text-center">
                            <img src="{{ $empleado->foto_url }}" 
                                 alt="Foto de {{ $empleado->nombre }}" 
                                 class="img-fluid rounded-circle shadow"
                                 style="max-width: 200px;">
                        </div>
                        
                        <div class="col-md-8">
                            <h3>{{ $empleado->nombre_completo }}</h3>
                            
                            <hr>
                            
                            <div class="mb-3">
                                <strong><i class="bi bi-person"></i> Nombre:</strong>
                                <p>{{ $empleado->nombre }}</p>
                            </div>
                            
                            <div class="mb-3">
                                <strong><i class="bi bi-person"></i> Apellido Paterno:</strong>
                                <p>{{ $empleado->apellidoPaterno }}</p>
                            </div>
                            
                            <div class="mb-3">
                                <strong><i class="bi bi-person"></i> Apellido Materno:</strong>
                                <p>{{ $empleado->apellidoMaterno }}</p>
                            </div>
                            
                            <div class="mb-3">
                                <strong><i class="bi bi-envelope"></i> Correo:</strong>
                                <p><a href="mailto:{{ $empleado->correo }}">{{ $empleado->correo }}</a></p>
                            </div>
                            
                            <div class="mb-3">
                                <strong><i class="bi bi-calendar"></i> Fecha de Registro:</strong>
                                <p>{{ $empleado->created_at->format('d/m/Y H:i') }}</p>
                            </div>
                            
                            <div class="mb-3">
                                <strong><i class="bi bi-calendar-check"></i> Última Actualización:</strong>
                                <p>{{ $empleado->updated_at->format('d/m/Y H:i') }}</p>
                            </div>
                        </div>
                    </div>
                    
                    <hr>
                    
                    <div class="d-flex justify-content-between">
                        <a href="{{ route('empleado.index') }}" class="btn btn-secondary">
                            <i class="bi bi-arrow-left"></i> Volver a la Lista
                        </a>
                        
                        <div>
                            <a href="{{ route('empleado.edit', $empleado->id) }}" class="btn btn-warning">
                                <i class="bi bi-pencil-fill"></i> Editar
                            </a>
                            
                            <form action="{{ route('empleado.destroy', $empleado->id) }}" 
                                  method="POST" 
                                  class="d-inline"
                                  onsubmit="return confirm('¿Estás seguro de eliminar este empleado?');">
                                @csrf
                                @method('DELETE')
                                <button type="submit" class="btn btn-danger">
                                    <i class="bi bi-trash-fill"></i> Eliminar
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>
@endsection
```

## Configurar almacenamiento de archivos

### 1. Crear enlace simbólico

```bash
# Crear enlace entre storage/app/public y public/storage
php artisan storage:link

# Resultado:
# The [public/storage] link has been connected to [storage/app/public]
```

### 2. Configurar filesystem

```php
<?php
// config/filesystems.php

'disks' => [
    'public' => [
        'driver' => 'local',
        'root' => storage_path('app/public'),
        'url' => env('APP_URL').'/storage',
        'visibility' => 'public',
    ],
],
```

## Implementar autenticación

### 1. Instalar Laravel UI

```bash
# Instalar paquete laravel/ui
composer require laravel/ui

# Generar scaffolding de autenticación con Bootstrap
php artisan ui bootstrap --auth

# Compilar assets
npm install && npm run dev
```

### 2. Ejecutar migraciones de usuarios

```bash
# Las migraciones de users ya vienen incluidas
php artisan migrate
```

### 3. Proteger rutas

Ya configuramos el middleware en las rutas:

```php
Route::resource('empleado', EmpleadoController::class)
    ->middleware('auth');
```

### 4. Redireccionar después del login

```php
<?php
// app/Providers/RouteServiceProvider.php

public const HOME = '/empleado';
```

## Validación avanzada

### Request personalizado

```bash
# Crear Form Request
php artisan make:request EmpleadoRequest
```

```php
<?php
// app/Http/Requests/EmpleadoRequest.php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class EmpleadoRequest extends FormRequest
{
    /**
     * Determinar si el usuario está autorizado para esta petición.
     *
     * @return bool
     */
    public function authorize()
    {
        return true;
    }

    /**
     * Reglas de validación.
     *
     * @return array
     */
    public function rules()
    {
        $rules = [
            'nombre' => 'required|string|max:100|min:2',
            'apellidoPaterno' => 'required|string|max:100|min:2',
            'apellidoMaterno' => 'required|string|max:100|min:2',
            'correo' => 'required|email|max:150',
            'foto' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048'
        ];

        // Si es actualización, permitir el mismo correo
        if ($this->isMethod('put') || $this->isMethod('patch')) {
            $rules['correo'] .= ',correo,' . $this->route('empleado');
        } else {
            $rules['correo'] .= '|unique:empleados,correo';
        }

        return $rules;
    }

    /**
     * Mensajes personalizados.
     *
     * @return array
     */
    public function messages()
    {
        return [
            'nombre.required' => 'El nombre es obligatorio',
            'nombre.min' => 'El nombre debe tener al menos 2 caracteres',
            'apellidoPaterno.required' => 'El apellido paterno es obligatorio',
            'apellidoMaterno.required' => 'El apellido materno es obligatorio',
            'correo.required' => 'El correo es obligatorio',
            'correo.email' => 'El correo debe ser una dirección válida',
            'correo.unique' => 'Este correo ya está registrado',
            'foto.image' => 'El archivo debe ser una imagen',
            'foto.mimes' => 'La imagen debe ser: jpeg, png, jpg o gif',
            'foto.max' => 'La imagen no debe pesar más de 2MB'
        ];
    }
}
```

### Usar en el controlador

```php
// En EmpleadoController.php
use App\Http\Requests\EmpleadoRequest;

public function store(EmpleadoRequest $request)
{
    $validated = $request->validated();
    // ... resto del código
}
```

## Paginación personalizada

### Bootstrap 5

```bash
# Publicar vistas de paginación
php artisan vendor:publish --tag=laravel-pagination
```

```php
// app/Providers/AppServiceProvider.php
use Illuminate\Pagination\Paginator;

public function boot()
{
    Paginator::useBootstrap();
}
```

### Personalizar cantidad de resultados

```php
// En el controlador
$empleados = Empleado::orderBy('created_at', 'desc')->paginate(15);

// Con query string preservado
$empleados = Empleado::orderBy('created_at', 'desc')
    ->paginate(15)
    ->appends(request()->query());
```

## Búsqueda y filtros

```php
// En EmpleadoController::index()
public function index(Request $request)
{
    $query = Empleado::query();
    
    // Búsqueda por nombre o correo
    if ($request->has('search') && $request->search != '') {
        $search = $request->search;
        $query->where(function($q) use ($search) {
            $q->where('nombre', 'like', "%{$search}%")
              ->orWhere('apellidoPaterno', 'like', "%{$search}%")
              ->orWhere('apellidoMaterno', 'like', "%{$search}%")
              ->orWhere('correo', 'like', "%{$search}%");
        });
    }
    
    $empleados = $query->orderBy('created_at', 'desc')->paginate(10);
    
    return view('empleado.index', compact('empleados'));
}
```

```blade
{{-- En index.blade.php, antes de la tabla --}}
<div class="card-body">
    <form action="{{ route('empleado.index') }}" method="GET" class="mb-3">
        <div class="input-group">
            <input type="text" 
                   name="search" 
                   class="form-control" 
                   placeholder="Buscar empleado..."
                   value="{{ request('search') }}">
            <button type="submit" class="btn btn-primary">
                <i class="bi bi-search"></i> Buscar
            </button>
            @if(request('search'))
                <a href="{{ route('empleado.index') }}" class="btn btn-secondary">
                    <i class="bi bi-x"></i> Limpiar
                </a>
            @endif
        </div>
    </form>
    
    {{-- Tabla... --}}
</div>
```

## Mejores prácticas

### 1. Usar Form Requests para validación

```php
// ✅ Organizado y reutilizable
public function store(EmpleadoRequest $request)
{
    $validated = $request->validated();
}

// ❌ Validación directa en controlador
public function store(Request $request)
{
    $request->validate([...]); // Código repetitivo
}
```

### 2. Soft Deletes (eliminación suave)

```php
// En la migración
$table->softDeletes();

// En el modelo
use Illuminate\Database\Eloquent\SoftDeletes;

class Empleado extends Model
{
    use HasFactory, SoftDeletes;
}

// Incluir eliminados
$empleados = Empleado::withTrashed()->get();

// Solo eliminados
$empleados = Empleado::onlyTrashed()->get();

// Restaurar
$empleado->restore();

// Eliminar permanentemente
$empleado->forceDelete();
```

### 3. Accessors y Mutators

```php
// En el modelo Empleado
public function getNombreCompletoAttribute()
{
    return "{$this->nombre} {$this->apellidoPaterno} {$this->apellidoMaterno}";
}

// Usar en las vistas
{{ $empleado->nombre_completo }}
```

### 4. Optimizar consultas (eager loading)

```php
// ❌ N+1 problem
$empleados = Empleado::all();
foreach($empleados as $empleado) {
    echo $empleado->departamento->nombre; // Query por cada empleado
}

// ✅ Eager loading
$empleados = Empleado::with('departamento')->get();
foreach($empleados as $empleado) {
    echo $empleado->departamento->nombre; // Solo 2 queries totales
}
```

## Testing

### Test de creación de empleado

```php
<?php
// tests/Feature/EmpleadoTest.php

namespace Tests\Feature;

use Tests\TestCase;
use App\Models\User;
use App\Models\Empleado;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;

class EmpleadoTest extends TestCase
{
    use RefreshDatabase;

    /** @test */
    public function usuario_autenticado_puede_crear_empleado()
    {
        Storage::fake('public');
        
        $user = User::factory()->create();
        
        $response = $this->actingAs($user)->post(route('empleado.store'), [
            'nombre' => 'Juan',
            'apellidoPaterno' => 'Pérez',
            'apellidoMaterno' => 'García',
            'correo' => 'juan@example.com',
            'foto' => UploadedFile::fake()->image('foto.jpg')
        ]);
        
        $response->assertRedirect(route('empleado.index'));
        $this->assertDatabaseHas('empleados', [
            'nombre' => 'Juan',
            'correo' => 'juan@example.com'
        ]);
    }
    
    /** @test */
    public function usuario_no_autenticado_no_puede_crear_empleado()
    {
        $response = $this->post(route('empleado.store'), [
            'nombre' => 'Juan',
            'apellidoPaterno' => 'Pérez',
            'apellidoMaterno' => 'García',
            'correo' => 'juan@example.com'
        ]);
        
        $response->assertRedirect(route('login'));
    }
}
```

### Ejecutar tests

```bash
# Ejecutar todos los tests
php artisan test

# Ejecutar un test específico
php artisan test --filter=EmpleadoTest
```

## Comandos útiles

```bash
# Crear modelo, migración, controlador y seeder
php artisan make:model Empleado -mcrs

# Listar rutas
php artisan route:list

# Limpiar caché
php artisan cache:clear
php artisan config:clear
php artisan view:clear

# Revertir migraciones
php artisan migrate:rollback

# Revertir todo y migrar de nuevo
php artisan migrate:fresh

# Migrar y ejecutar seeders
php artisan migrate --seed

# Crear enlace simbólico de storage
php artisan storage:link

# Generar key de aplicación
php artisan key:generate

# Modo mantenimiento
php artisan down
php artisan up
```

## Troubleshooting

### Problema 1: Error "Class 'Storage' not found"

```php
// Solución: Agregar use en el controlador
use Illuminate\Support\Facades\Storage;
```

### Problema 2: Imágenes no se muestran

```bash
# Solución: Crear enlace simbólico
php artisan storage:link

# Verificar que existe: public/storage → storage/app/public
```

### Problema 3: Error de validación de imágenes

```php
// Solución: Verificar php.ini
upload_max_filesize = 10M
post_max_size = 10M

// Reiniciar Apache/PHP-FPM
```

### Problema 4: CSRF token mismatch

```blade
<!-- Solución: Asegurar que el formulario tiene @csrf -->
<form method="POST">
    @csrf
    <!-- campos -->
</form>
```

## Conclusión

Este sistema CRUD completo en Laravel 8 cubre:

**✅ Conceptos implementados:**
- Arquitectura MVC
- Eloquent ORM
- Blade templating
- Form validation
- File upload
- Authentication
- Middleware
- Routing
- Flash messages
- Pagination

**✅ Características del sistema:**
- CRUD completo de empleados
- Gestión de imágenes
- Sistema de autenticación
- Validación robusta
- UI responsiva con Bootstrap
- Mensajes flash informativos
- Paginación de resultados

**✅ Posibles mejoras:**
- Exportar a Excel/PDF
- Sistema de roles y permisos
- API REST
- Búsqueda avanzada con filtros
- Dashboard con estadísticas
- Carga masiva de empleados
- Notificaciones por email

---

**Fecha:** 09-2020  
**Referencia:** [Tutorial CRUD Laravel 8](https://www.youtube.com)