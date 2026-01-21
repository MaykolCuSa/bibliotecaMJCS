# Model Context Protocol MCP

Aquí tienes un resumen detallado de los conceptos y aplicaciones prácticas explicadas:

### 1. ¿Qué es el MCP? [[00:00](http://www.youtube.com/watch?v=wnHczxwukYY&t=0)]

* **Definición:** Es un estándar que actúa como un "USB" para la IA. Así como un USB conecta periféricos a una computadora, el MCP conecta modelos de IA a APIs, bases de datos y sistemas de archivos de forma estandarizada [[06:38](http://www.youtube.com/watch?v=wnHczxwukYY&t=398)].
* **Origen:** Fue creado por **Anthropic** (Claude), pero ya ha sido adoptado como estándar por la comunidad y otras empresas como **OpenAI** [[11:43](http://www.youtube.com/watch?v=wnHczxwukYY&t=703)].
* **Lenguajes soportados:** El SDK oficial está disponible en **TypeScript, Python, Java, Kotlin y C#** [[07:16](http://www.youtube.com/watch?v=wnHczxwukYY&t=436)].

### 2. Casos de Uso y Demostraciones [[12:17](http://www.youtube.com/watch?v=wnHczxwukYY&t=737)]

* **File System (Sistema de archivos):** Permite a la IA leer, mover, borrar o crear archivos en tu ordenador (con permisos específicos). El autor muestra cómo pedirle a Claude que organice archivos en su escritorio o cree un guion en formato Markdown directamente en una carpeta local [[12:56](http://www.youtube.com/watch?v=wnHczxwukYY&t=776), [19:18](http://www.youtube.com/watch?v=wnHczxwukYY&t=1158)].
* **Bases de Datos (PostgreSQL):** La IA puede conectarse a una base de datos (local o remota), listar tablas y realizar consultas SQL para extraer información, tratándola luego con lenguaje natural [[21:13](http://www.youtube.com/watch?v=wnHczxwukYY&t=1273)].
* **GitHub:** Integración profunda para buscar repositorios, listar *issues* y, lo más impresionante, **crear Pull Requests automáticas**. El autor demuestra cómo pedirle a la IA que actualice una dependencia (Astro) y genere toda la PR con su descripción técnica [[29:40](http://www.youtube.com/watch?v=wnHczxwukYY&t=1780), [36:41](http://www.youtube.com/watch?v=wnHczxwukYY&t=2201)].

### 3. Creación de un MCP desde cero [[42:23](http://www.youtube.com/watch?v=wnHczxwukYY&t=2543)]

* El autor desarrolla un servidor MCP sencillo en **TypeScript** para consultar el clima.
* **Componentes técnicos:**
* **Servidor:** Maneja la comunicación con el cliente [[44:06](http://www.youtube.com/watch?v=wnHczxwukYY&t=2646)].
* **Herramientas (Tools):** Acciones que la IA puede ejecutar (ej. `fetchWeather`). Se definen con un nombre, descripción y parámetros (usando **Zod** para validación) [[45:15](http://www.youtube.com/watch?v=wnHczxwukYY&t=2715)].
* **Transporte (STDIO):** Utiliza la entrada/salida estándar para la comunicación local entre la IA y el código [[49:25](http://www.youtube.com/watch?v=wnHczxwukYY&t=2965)].


* **Inteligencia:** No hace falta tratar los datos de la API; se le pasa el JSON completo a la IA y ella se encarga de entenderlo y explicárselo al usuario [[01:00:40](http://www.youtube.com/watch?v=wnHczxwukYY&t=3640)].

### 4. Herramientas de Desarrollo y Clientes [[54:27](http://www.youtube.com/watch?v=wnHczxwukYY&t=3267)]

* **MCP Inspector:** Una herramienta para depurar y probar tus propios servidores MCP antes de integrarlos en un chat [[54:35](http://www.youtube.com/watch?v=wnHczxwukYY&t=3275)].
* **Visual Studio Code:** Se muestra cómo integrar MCPs en VS Code activando el modo "agente" de GitHub Copilot, lo que permite a la IA navegar por páginas web (usando Playwright) o modificar código basándose en información externa [[01:04:26](http://www.youtube.com/watch?v=wnHczxwukYY&t=3866), [01:09:22](http://www.youtube.com/watch?v=wnHczxwukYY&t=4162)].

**Conclusión:** El MCP es el futuro de los agentes de IA autónomos. Permite que la IA deje de ser solo un chat estático y se convierta en una herramienta capaz de ejecutar acciones reales en el mundo exterior, manteniendo la privacidad y siguiendo estándares abiertos [[09:22](http://www.youtube.com/watch?v=wnHczxwukYY&t=562), [01:14:37](http://www.youtube.com/watch?v=wnHczxwukYY&t=4477)].