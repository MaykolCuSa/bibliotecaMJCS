# Instala los modelos Open Source de OpenAI en tu PC y Visual Studio Code

El video explica cómo instalar y ejecutar localmente el nuevo modelo de inteligencia artificial de código abierto de OpenAI (GPT-Oss), utilizando la herramienta **Ollama**, y cómo integrarlo directamente en Visual Studio Code para programar sin coste.

### Pasos Principales

1. **Instalar Ollama [[00:36](http://www.youtube.com/watch?v=IJx_G3IjamE&t=36)]**:
* Descarga e instala la aplicación **Ollama** desde su web oficial (disponible para macOS, Linux y Windows).
* Una vez instalada, asegúrate de que el icono aparece en la barra de tareas, lo que indica que está ejecutándose.


2. **Descargar y Ejecutar el Modelo [[01:07](http://www.youtube.com/watch?v=IJx_G3IjamE&t=67)]**:
* **Opción Gráfica:** Abre la interfaz de Ollama, busca el modelo `gpt-oss-20b` (el mediano, recomendado para la mayoría) y empieza a chatear. Si no lo tienes, se descargará automáticamente.
* **Opción Terminal:** Ejecuta el comando `ollama run gpt-oss-20b` en tu terminal.
* **Requisitos:** Se recomienda tener al menos **24 GB de memoria** (RAM o VRAM unificada en Mac) para que funcione fluido, aunque dicen que con 16 GB puede arrancar [[01:31](http://www.youtube.com/watch?v=IJx_G3IjamE&t=91)].


3. **Integración en Visual Studio Code [[02:53](http://www.youtube.com/watch?v=IJx_G3IjamE&t=173)]**:
* Si usas la extensión de **GitHub Copilot** (o similar que permita cambiar modelos), puedes configurarla para usar tu modelo local en lugar de pagar.
* Ve a la selección de modelos en VS Code, elige "Manage Models" y selecciona **Ollama** como proveedor.
* Elige `gpt-oss-20b` de la lista. Ahora podrás pedirle código o refactorizaciones directamente en el editor.



### Consejos Adicionales

* **Contexto y Rendimiento:** El modelo local puede tardar un poco más en responder dentro de VS Code porque analiza el contexto de tus archivos [[03:56](http://www.youtube.com/watch?v=IJx_G3IjamE&t=236)].
* **Configuración:** Si necesitas procesar archivos muy grandes, puedes aumentar la "longitud del contexto" (Context Length) en las preferencias de Ollama, aunque consumirá más memoria [[04:56](http://www.youtube.com/watch?v=IJx_G3IjamE&t=296)].
* **Uso de GPU:** Asegúrate de que Ollama tiene acceso a tu tarjeta gráfica para evitar que vaya excesivamente lento.