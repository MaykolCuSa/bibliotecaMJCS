 Qué es Docker y Kubernetes
 
Este video explica la evolución del despliegue de software, desde el clásico problema de "en mi máquina funciona" hasta la orquestación moderna.

### Conceptos Principales

* **El Problema (Entornos Diferentes) [[00:35](http://www.youtube.com/watch?v=gjRoNFopFig&t=35)]:**
* El software suele fallar al pasar de la computadora del desarrollador a producción porque los entornos no son idénticos (diferentes versiones, librerías, configuraciones).
* Las **Máquinas Virtuales** solucionan esto, pero son muy pesadas porque virtualizan un sistema operativo completo y hardware [[03:43](http://www.youtube.com/watch?v=gjRoNFopFig&t=223)].


* **La Solución: Contenedores [[03:56](http://www.youtube.com/watch?v=gjRoNFopFig&t=236)]:**
* Son paquetes ligeros que contienen todo lo necesario para que la aplicación funcione (código, librerías, dependencias).
* A diferencia de las máquinas virtuales, los contenedores **comparten el núcleo (kernel)** del sistema operativo, por lo que son rápidos y consumen pocos recursos.
* Garantizan que lo que funciona en tu máquina funcionará igual en cualquier servidor.


* **Docker (Gestor de Contenedores) [[06:40](http://www.youtube.com/watch?v=gjRoNFopFig&t=400)]:**
* Es la herramienta estándar para crear y manejar contenedores.
* **Dockerfile:** Un archivo de texto con las instrucciones para construir la aplicación.
* **Imagen:** La plantilla o "clase" inmutable creada a partir del Dockerfile.
* **Contenedor:** La instancia en ejecución de esa imagen (el "objeto").
* Docker permite versionar la infraestructura y compartirla mediante **Docker Hub**.


* **Microservicios y la necesidad de Orquestación [[09:10](http://www.youtube.com/watch?v=gjRoNFopFig&t=550)]:**
* Las aplicaciones modernas se dividen en **microservicios** (pequeñas apps independientes que se comunican entre sí), cada una en su propio contenedor.
* Cuando tienes cientos de contenedores, gestionarlos manualmente es imposible.


* **Kubernetes (Orquestador) [[10:37](http://www.youtube.com/watch?v=gjRoNFopFig&t=637)]:**
* Es una herramienta (creada por Google) para **automatizar, escalar y gestionar** aplicaciones en contenedores.
* Funciona mediante **Clusters** que tienen:
* **Master Node:** El cerebro que controla y programa las tareas.
* **Worker Nodes:** Donde realmente corren las aplicaciones dentro de **Pods** (la unidad mínima de Kubernetes que aloja uno o más contenedores) [[13:03](http://www.youtube.com/watch?v=gjRoNFopFig&t=783)].


* Permite escalar horizontalmente (más pods) o verticalmente (más clusters) según la demanda.