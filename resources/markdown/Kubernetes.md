# Kubernetes

A continuación, presento un resumen estructurado de los conceptos y herramientas clave tratados en el tutorial:

### 1. Introducción y Conceptos Básicos

* **Docker vs. Kubernetes [[01:56](http://www.youtube.com/watch?v=DCoBcpOA7W4&t=116)]:** Mientras que Docker permite empaquetar y correr contenedores, Kubernetes (K8s) es el **orquestador** que gestiona cientos o miles de ellos a escala.
* **Filosofía "Pets vs. Cattle" [[03:43](http://www.youtube.com/watch?v=DCoBcpOA7W4&t=223)]:** En K8s, las instancias son tratadas como "ganado" (descartables) y no como "mascotas" (únicas y con nombre). Si una instancia falla, K8s simplemente crea una nueva para reemplazarla.
* **Enfoque Declarativo [[05:29](http://www.youtube.com/watch?v=DCoBcpOA7W4&t=329)]:** No le dices a K8s *cómo* hacer las cosas, sino el *estado deseado* (ej: "quiero 3 réplicas de mi app") mediante manifiestos YAML, y el orquestador se encarga de mantenerlo.

### 2. Arquitectura de Kubernetes [[07:38](http://www.youtube.com/watch?v=DCoBcpOA7W4&t=458)]

* **Control Plane (Master):** El cerebro del cluster. Incluye la API de K8s, el `scheduler` (decide dónde poner los pods) y `etcd` (la base de datos con el estado del cluster).
* **Worker Nodes:** Las máquinas que ejecutan tus apps. Corren el agente `kubelet` y `kube-proxy` para la red.
* **Cloud Controller Manager [[08:58](http://www.youtube.com/watch?v=DCoBcpOA7W4&t=538)]:** Permite que K8s se conecte con nubes (AWS, DigitalOcean, etc.) para crear balanceadores de carga o discos virtuales automáticamente.

### 3. Instalación y Herramientas [[10:06](http://www.youtube.com/watch?v=DCoBcpOA7W4&t=606)]

* **kubectl:** La herramienta de línea de comandos para interactuar con el cluster.
* **MiniKube / Docker Desktop:** Opciones para correr un cluster localmente para practicar [[12:04](http://www.youtube.com/watch?v=DCoBcpOA7W4&t=724)].
* **Lens:** Una interfaz gráfica excelente para gestionar clusters visualmente [[18:06](http://www.youtube.com/watch?v=DCoBcpOA7W4&t=1086)].

### 4. Objetos y Recursos de Kubernetes

* **Namespaces [[18:53](http://www.youtube.com/watch?v=DCoBcpOA7W4&t=1133)]:** Divisiones lógicas dentro de un cluster para organizar recursos.
* **Pods [[19:57](http://www.youtube.com/watch?v=DCoBcpOA7W4&t=1197)]:** La unidad mínima. Puede contener uno o varios contenedores que comparten la misma IP.
* **Deployments [[40:26](http://www.youtube.com/watch?v=DCoBcpOA7W4&t=2426)]:** Un "template" para crear pods. Es lo que usamos para desplegar aplicaciones de forma profesional, asegurando que siempre haya el número de réplicas deseado.
* **DaemonSets [[43:07](http://www.youtube.com/watch?v=DCoBcpOA7W4&t=2587)]:** Aseguran que un pod específico corra en *todos* los nodos (ideal para monitoreo o logs).
* **StatefulSets [[46:22](http://www.youtube.com/watch?v=DCoBcpOA7W4&t=2782)]:** Para aplicaciones que necesitan persistencia de datos (bases de datos). Asocian pods con volúmenes de almacenamiento persistente.

### 5. Networking y Servicios [[55:36](http://www.youtube.com/watch?v=DCoBcpOA7W4&t=3336)]

K8s usa **Services** para dar una IP estable a los pods (que son efímeros):

* **ClusterIP:** IP interna para comunicación entre servicios dentro del cluster.
* **NodePort:** Expone el servicio en un puerto de cada nodo (público).
* **LoadBalancer [[01:06:23](http://www.youtube.com/watch?v=DCoBcpOA7W4&t=3983)]:** Crea un balanceador de carga real en el proveedor de la nube.
* **Ingress [[01:09:35](http://www.youtube.com/watch?v=DCoBcpOA7W4&t=4175)]:** Un controlador (como Nginx) que permite ruteo avanzado basado en rutas (ej: `/v1`, `/v2`) o nombres de dominio.

### 6. Configuración y Secretos

* **ConfigMaps [[01:17:43](http://www.youtube.com/watch?v=DCoBcpOA7W4&t=4663)]:** Para guardar archivos de configuración o variables de entorno que no sean sensibles.
* **Secrets [[01:20:46](http://www.youtube.com/watch?v=DCoBcpOA7W4&t=4846)]:** Para guardar contraseñas o tokens (codificados en base64).
* **Customization (kustomize) [[01:24:28](http://www.youtube.com/watch?v=DCoBcpOA7W4&t=5068)]:** Una herramienta embebida en `kubectl` para gestionar variaciones de manifiestos sin duplicar código.

El video finaliza recomendando seguir practicando y explorando herramientas como **Helm** (el manejador de paquetes de K8s) para profundizar en el ecosistema.