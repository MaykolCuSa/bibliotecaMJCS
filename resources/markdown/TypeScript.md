# TypeScript

Aquí tienes un resumen estructurado de los puntos clave tratados en la sesión:

### 1. ¿Por qué TypeScript? [[01:09](http://www.youtube.com/watch?v=Xzf6qXSTlME&t=69)]

* **JavaScript es de tipado dinámico:** El motor de JS optimiza funciones basándose en "snapshots" de los datos que recibe. Si el tipo cambia (ej. de número a string), JS debe borrar esa optimización y volver a empezar, lo que afecta el rendimiento.
* **TypeScript es de tipado estricto:** Proporciona control total antes de la ejecución, evitando errores comunes y mejorando la **seguridad, mantenibilidad y capacidad de refactorización** del código [[06:46](http://www.youtube.com/watch?v=Xzf6qXSTlME&t=406)].

### 2. Conceptos Fundamentales

* **Transpilación [[25:01](http://www.youtube.com/watch?v=Xzf6qXSTlME&t=1501)]:** TS no es entendido por los navegadores; se debe "transpilar" a JavaScript. Esto permite usar características modernas de ECMAScript incluso en navegadores antiguos [[28:52](http://www.youtube.com/watch?v=Xzf6qXSTlME&t=1732)].
* **Inferencia de Tipos [[30:50](http://www.youtube.com/watch?v=Xzf6qXSTlME&t=1850)]:** TS es lo suficientemente inteligente para saber el tipo de una variable sin declararlo explícitamente, pero a veces falla en estructuras complejas o dinámicas y necesita ayuda del desarrollador [[33:54](http://www.youtube.com/watch?v=Xzf6qXSTlME&t=2034)].
* **Shape (Forma) [[18:53](http://www.youtube.com/watch?v=Xzf6qXSTlME&t=1133)]:** TS se basa en el tipado estructural. Si dos objetos tienen la misma "forma" (mismas propiedades y tipos), TS los considera compatibles aunque provengan de clases o interfaces diferentes.

### 3. Tipos y Estructuras de Datos

* **Interfaces vs. Types [[49:36](http://www.youtube.com/watch?v=Xzf6qXSTlME&t=2976)]:** La regla general es usar interfaces siempre que sea posible. Los `types` se reservan para casos más complejos como alias, uniones o intersecciones que las interfaces no pueden manejar.
* **Enums y Diccionarios [[40:20](http://www.youtube.com/watch?v=Xzf6qXSTlME&t=2420)]:** Se explica cómo usar Enums para definir colecciones de constantes y cómo los diccionarios ayudan a centralizar valores que pueden cambiar en el futuro (ej. nombres de documentos por país).
* **Union e Intersection Types [[51:21](http://www.youtube.com/watch?v=Xzf6qXSTlME&t=3081)]:**
* **Unión (`|`):** Es uno u otro. Solo permite acceder a las propiedades que ambos tipos comparten.
* **Intersección (`&`):** Combina tipos, requiriendo que el objeto tenga las propiedades de ambos.



### 4. Técnicas Avanzadas

* **Unknown vs. Any [[59:17](http://www.youtube.com/watch?v=Xzf6qXSTlME&t=3557)]:** `any` desactiva el tipado. `unknown` es más seguro porque obliga al desarrollador a realizar una comprobación de tipo o un casteo antes de poder usar la variable [[01:01:46](http://www.youtube.com/watch?v=Xzf6qXSTlME&t=3706)].
* **As Const [[01:08:56](http://www.youtube.com/watch?v=Xzf6qXSTlME&t=4136)]:** Convierte un objeto o arreglo en un tipo de "solo lectura" con valores literales, evitando que TS generalice el tipo (ej. de `string` a un valor específico como `"rojo"`).
* **Genéricos (Generics) [[01:13:15](http://www.youtube.com/watch?v=Xzf6qXSTlME&t=4395)]:** Permiten crear componentes o funciones reutilizables que funcionan con diversos tipos sin perder la seguridad del tipado.
* **Functional Overloading (Sobrecarga de funciones) [[01:22:09](http://www.youtube.com/watch?v=Xzf6qXSTlME&t=4929)]:** Técnica para definir múltiples firmas de una función, permitiendo que el tipo de retorno dependa estrictamente del tipo de los argumentos de entrada.
* **Tipos Dependientes y KeyOf [[01:32:27](http://www.youtube.com/watch?v=Xzf6qXSTlME&t=5547)]:** Uso de operadores avanzados para que un tipo dependa de las propiedades de otro, creando una lógica de tipado dinámica y extremadamente potente [[01:38:28](http://www.youtube.com/watch?v=Xzf6qXSTlME&t=5908)].

La clase concluye demostrando cómo "mezclar" Enums y extraer sus valores como tipos, un truco de alto nivel para situaciones de arquitectura de software complejas [[01:44:48](http://www.youtube.com/watch?v=Xzf6qXSTlME&t=6288)].