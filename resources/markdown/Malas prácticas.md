# Malas prácticas

Aquí tienes el resumen de las 15 malas prácticas mencionadas:

### 1. Typos (Errores tipográficos) [[03:31](http://www.youtube.com/watch?v=GoAxsdg0Xbs&t=211)]

Nombres de variables o funciones mal escritos, demasiado genéricos (como `var a`) o que usan palabras reservadas del lenguaje. La solución es usar nombres descriptivos e inteligibles (ej: `name`).

### 2. Mala organización e indentación [[05:08](http://www.youtube.com/watch?v=GoAxsdg0Xbs&t=308)]

Código desordenado, con saltos de línea innecesarios o falta de tabulación. Un código bien indentado es mucho más legible. La mayoría de los editores modernos tienen funciones de auto-formateo.

### 3. Falta de modularización [[06:44](http://www.youtube.com/watch?v=GoAxsdg0Xbs&t=404)]

Funciones demasiado largas (más de 20 líneas) o archivos con miles de líneas de código. Se debe refactorizar y dividir el trabajo en funciones y archivos más pequeños y específicos.

### 4. Copiar y pegar sin entender [[07:31](http://www.youtube.com/watch?v=GoAxsdg0Xbs&t=451)]

Usar código de sitios como StackOverflow o GitHub sin estudiar qué hace exactamente. Esto puede introducir errores o comportamientos inesperados en tu aplicación.

### 5. Código duplicado [[08:32](http://www.youtube.com/watch?v=GoAxsdg0Xbs&t=512)]

Repetir el mismo bloque de lógica en varios puntos del proyecto. La solución es centralizar esa lógica en una función o clase única para facilitar el mantenimiento.

### 6. Funciones con demasiados parámetros [[09:24](http://www.youtube.com/watch?v=GoAxsdg0Xbs&t=564)]

Crear funciones que reciben 7 u 8 argumentos. Es mejor encapsular esos datos en una estructura u objeto (como una clase `User`) y pasar ese único objeto a la función [[10:34](http://www.youtube.com/watch?v=GoAxsdg0Xbs&t=634)].

### 7. Abuso de tipos primitivos [[11:21](http://www.youtube.com/watch?v=GoAxsdg0Xbs&t=681)]

No utilizar estructuras de datos propias y confiar solo en `String`, `Int` o `Boolean` para todo. Agrupar datos relacionados en estructuras o usar `Enums` (ej: para colores o tipos de pelo) mejora el contexto.

### 8. Abuso de `if` y `switch` [[12:17](http://www.youtube.com/watch?v=GoAxsdg0Xbs&t=737)]

Anidar demasiadas condiciones o crear bloques `else if` interminables. A veces es mejor realizar comprobaciones previas (guard clauses) o dividir la lógica.

### 9. Mal uso de modificadores de acceso [[13:04](http://www.youtube.com/watch?v=GoAxsdg0Xbs&t=784)]

Dejar todo como público por defecto. Se debe acotar el ámbito al máximo usando `private` siempre que sea posible para proteger la integridad de los datos.

### 10. Variables globales vs. locales [[15:07](http://www.youtube.com/watch?v=GoAxsdg0Xbs&t=907)]

Definir variables como globales (de clase) cuando solo se usan dentro de una función específica. Esto consume recursos innecesarios y ensucia el ámbito de la clase.

### 11. No comentar el código (o comentar lo obvio) [[15:52](http://www.youtube.com/watch?v=GoAxsdg0Xbs&t=952)]

No explicar bloques de lógica compleja o, por el contrario, poner comentarios innecesarios que explican lo que ya dice el nombre de la función. El objetivo es ayudar a tu "yo del futuro" y a tus compañeros.

### 12. Hardcoding y "números mágicos" [[16:54](http://www.youtube.com/watch?v=GoAxsdg0Xbs&t=1014)]

Escribir valores fijos en el código (como `if (age == -1)`) en lugar de usar constantes nombradas, `Enums` o permitir valores nulos (`null`) para representar la ausencia de datos.

### 13. Ignorar la seguridad (Contraseñas en plano) [[18:03](http://www.youtube.com/watch?v=GoAxsdg0Xbs&t=1083)]

Escribir contraseñas, tokens o claves API directamente en el código fuente. Se deben usar mecanismos de guardado seguro y variables de entorno.

### 14. No programar en inglés [[18:26](http://www.youtube.com/watch?v=GoAxsdg0Xbs&t=1106)]

Aunque se puede programar en cualquier idioma, el inglés es el estándar global. Usarlo hace que el código sea más uniforme con las palabras reservadas del lenguaje y más accesible para equipos internacionales.

### 15. No pensar en el futuro del programa [[19:42](http://www.youtube.com/watch?v=GoAxsdg0Xbs&t=1182)]

Empezar a picar código de inmediato sin analizar las necesidades de escalabilidad o mantenimiento a largo plazo.

**Conclusión:** Corregir estos "smells" (olores) de código no requiere conocimientos avanzados, sino disciplina y atención al detalle, lo que marca la diferencia entre un programador junior y uno senior.