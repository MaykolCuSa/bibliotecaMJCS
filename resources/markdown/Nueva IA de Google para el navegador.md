# Nueva IA de Google para el navegador

Este video presenta las nuevas APIs de JavaScript que llegan con **Google Chrome 138**, las cuales integran el modelo de inteligencia artificial **Gemini Nano** directamente en el navegador. Esto permite ejecutar tareas de IA de forma **local, gratuita y totalmente privada** (sin enviar datos a la nube).

### Características Principales

* **Modelo Integrado:** Usa Gemini Nano, que viene dentro de Chrome, por lo que funciona offline y sin costes de API.
* **Privacidad:** Al ejecutarse en el dispositivo del usuario, los datos no salen del ordenador.

### Las 3 APIs Mostradas

1. **Detector de Idioma (`languageDetector`) [[01:01](http://www.youtube.com/watch?v=LnRI0i7ZW9s&t=61)]:**
* Permite identificar en qué idioma está escrito un texto.
* Devuelve una lista de posibles idiomas con un porcentaje de confianza (ej. 97% Español).
* Código clave: `await languageDetector.detect(texto)`.


2. **Resumidor (`summarizer`) [[03:26](http://www.youtube.com/watch?v=LnRI0i7ZW9s&t=206)]:**
* Genera resúmenes de textos largos (como artículos).
* Es configurable: puedes pedir diferentes tipos (`teaser`, `headline`, `key-points`), longitudes (`short`, `medium`) y formatos.
* Ejemplo mostrado: Extraer los puntos clave o un titular de un artículo.


3. **Traductor (`translator`) [[05:50](http://www.youtube.com/watch?v=LnRI0i7ZW9s&t=350)]:**
* Traduce texto de un idioma a otro en tiempo real sin llamar a APIs externas.
* Se crea una instancia definiendo el idioma de origen y destino (ej. de 'es' a 'en').
* Es la API que Midu destaca como la más interesante por su utilidad inmediata.



### Requisitos y Disponibilidad [[08:16](http://www.youtube.com/watch?v=LnRI0i7ZW9s&t=496)]

* **Versión:** Requiere Chrome 138 o superior.
* **Geografía:** Puede estar limitado inicialmente a ciertos países (funciona en España, pero podría variar en Latinoamérica).
* **Estrategia de Desarrollo:** Midu recomienda usar un "fallback": verificar si la API existe en el navegador (`if 'translator' in window`); si está, usarla (ahorras dinero y ganas privacidad), y si no, llamar a una API externa (como OpenAI) como respaldo.