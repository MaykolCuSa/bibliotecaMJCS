# GET en Angular

El objetivo del tutorial es enseñar cómo realizar peticiones HTTP de tipo GET para obtener datos de un servidor (en este caso, simulado con `angular-in-memory-web-api` configurado en la lección anterior).

### Pasos Principales

1. **Importación del Módulo HTTP [[00:27](http://www.youtube.com/watch?v=yIhxl-9YVsc&t=27)]**:
* En `app.module.ts`, se importa `HttpClientModule` desde `@angular/common/http` y se añade al array de `imports`. Esto habilita el uso de peticiones HTTP en la aplicación.


2. **Generación de Componente y Servicio [[01:34](http://www.youtube.com/watch?v=yIhxl-9YVsc&t=94)]**:
* Se crea un componente llamado `list` (`ng g c components/list`) para mostrar los datos.
* Se crea un servicio llamado `data` (`ng g s components/list/data`) dentro de la misma carpeta del componente para manejar la lógica de datos.


3. **Creación de la Interfaz (Modelo) [[02:55](http://www.youtube.com/watch?v=yIhxl-9YVsc&t=175)]**:
* Se define una interfaz `City` en `src/app/models/city.interface.ts` con los campos `id` y `name` (ambos strings) para tipar los datos que se recibirán.


4. **Implementación del Servicio (`DataService`) [[04:02](http://www.youtube.com/watch?v=yIhxl-9YVsc&t=242)]**:
* Se inyecta `HttpClient` en el constructor.
* Se define la URL de la API simulada (`api/cities`).
* Se crea el método `getAllCities()` que utiliza `this.http.get<City[]>(url)` para retornar un `Observable` con un array de ciudades [[06:34](http://www.youtube.com/watch?v=yIhxl-9YVsc&t=394)].


5. **Consumo del Servicio en el Componente (`ListComponent`) [[09:29](http://www.youtube.com/watch?v=yIhxl-9YVsc&t=569)]**:
* Se inyecta el `DataService` en el constructor del componente.
* En `ngOnInit` (al iniciar), se llama al método del servicio y se usa `.subscribe()` para recibir los datos [[11:50](http://www.youtube.com/watch?v=yIhxl-9YVsc&t=710)].
* Los datos recibidos se asignan a una propiedad local `cities`.


6. **Visualización en HTML [[13:57](http://www.youtube.com/watch?v=yIhxl-9YVsc&t=837)]**:
* Se utiliza la directiva `*ngFor` en el template HTML para iterar sobre el array de ciudades y mostrar el nombre de cada una (`{{ city.name }}`) en una lista [[14:51](http://www.youtube.com/watch?v=yIhxl-9YVsc&t=891)].



El resultado final es una lista de ciudades (Madrid, Lisboa, London, Paris, Barcelona) mostrada en la página, obtenida mediante una petición GET.