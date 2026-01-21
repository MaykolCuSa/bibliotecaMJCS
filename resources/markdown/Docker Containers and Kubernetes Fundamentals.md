# Fundamentos de contenedores Docker y orquestación con Kubernetes

Curso completo que te lleva desde cero hasta un nivel sólido en contenedores y orquestación, cubriendo Docker, Docker Compose, arquitectura de Kubernetes, servicios, redes, almacenamiento, configuración, observabilidad y escalado automático. Incluye ejemplos prácticos y herramientas locales para practicar sin necesidad de cuenta en la nube.

## Introducción

Este curso está diseñado para desarrolladores y DevOps Engineers que buscan dominar los fundamentos de la infraestructura moderna basada en contenedores y orquestación con Kubernetes.

---

## 1. Conceptos fundamentales

### Microservicios

Arquitectura que divide una aplicación monolítica en servicios pequeños, acoplados de forma laxa, que se comunican vía API (HTTP/gRPC). Cada servicio es independiente, puede ser desarrollado y desplegado por separado, y puede usar diferentes tecnologías.

**Beneficios:**
- Escalabilidad independiente de cada servicio
- Equipos autónomos por servicio
- Despliegues independientes sin afectar todo el sistema
- Resiliencia mejorada (si un servicio falla, los demás continúan)

### Cloud native

Forma de construir sistemas aprovechando la infraestructura de la nube, contenedores, mallas de servicio (service mesh) y microservicios. Los principios cloud native incluyen:

- **Contenedores**: Empaquetar aplicaciones de forma consistente
- **Orquestación**: Kubernetes para gestionar contenedores
- **Microservicios**: Arquitectura descentralizada
- **API**: Comunicación entre servicios
- **Inmutabilidad**: Infraestructura como código

### Contenedores

Unidades de despliegue que incluyen el código, tiempo de ejecución, bibliotecas y herramientas necesarias para funcionar. Son más ligeros y rápidos que las máquinas virtuales (VM) porque comparten el núcleo del sistema operativo host.

**Diferencias con VM:**

| Aspecto | Contenedor | Máquina Virtual |
|---------|-----------|----------------|
| Arranque | Segundos | Minutos |
| Tamaño | MB | GB |
| Aislamiento | Proceso | Sistema completo |
| Recursos | Comparte kernel | Kernel dedicado |
| Portabilidad | Alta | Media |

---

## 2. Docker: La plataforma de contenedores

### Docker Desktop

Herramienta recomendada para instalar Docker y un clúster de Kubernetes de un solo nodo en Windows o Mac. Incluye Docker Engine, Docker CLI y Kubernetes integrado.

```bash
# Verificar instalación de Docker
docker --version
docker version

# Verificar que Docker está corriendo
docker ps

# Información del sistema
docker info
```

### Dockerfile

Archivo de texto que contiene las instrucciones para construir una imagen de contenedor.

**Instrucciones principales:**

```dockerfile
# Imagen base
FROM node:18-alpine

# Establecer directorio de trabajo
WORKDIR /app

# Copiar archivos de dependencias
COPY package*.json ./

# Instalar dependencias
RUN npm install --production

# Copiar código fuente
COPY . .

# Exponer puerto
EXPOSE 3000

# Comando para ejecutar la aplicación
CMD ["node", "server.js"]
```

**Mejores prácticas:**

```dockerfile
# Multi-stage build para reducir tamaño final
FROM node:18 AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM node:18-alpine
WORKDIR /app
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
EXPOSE 3000
CMD ["node", "dist/server.js"]
```

**Comandos básicos de Docker:**

```bash
# Construir imagen
docker build -t mi-app:1.0 .

# Listar imágenes
docker images

# Ejecutar contenedor
docker run -d -p 3000:3000 --name mi-contenedor mi-app:1.0

# Listar contenedores en ejecución
docker ps

# Listar todos los contenedores (incluidos detenidos)
docker ps -a

# Ver logs
docker logs mi-contenedor
docker logs -f mi-contenedor  # Seguir logs en tiempo real

# Ejecutar comando dentro del contenedor
docker exec -it mi-contenedor /bin/sh

# Detener contenedor
docker stop mi-contenedor

# Eliminar contenedor
docker rm mi-contenedor

# Eliminar imagen
docker rmi mi-app:1.0

# Limpiar recursos no utilizados
docker system prune -a
```

### Docker Compose

Herramienta para definir y ejecutar aplicaciones multi-contenedor mediante un archivo YAML. Permite levantar todo un entorno con un solo comando.

```yaml
# docker-compose.yml
version: '3.8'

services:
  # Aplicación web
  web:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - DB_HOST=db
      - DB_PORT=5432
    depends_on:
      - db
      - redis
    volumes:
      - ./logs:/app/logs
    restart: unless-stopped
  
  # Base de datos PostgreSQL
  db:
    image: postgres:15-alpine
    environment:
      POSTGRES_DB: myapp
      POSTGRES_USER: admin
      POSTGRES_PASSWORD: secret123
    volumes:
      - postgres_data:/var/lib/postgresql/data
    ports:
      - "5432:5432"
  
  # Cache Redis
  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"
    volumes:
      - redis_data:/data

volumes:
  postgres_data:
  redis_data:
```

**Comandos de Docker Compose:**

```bash
# Levantar todos los servicios
docker compose up

# Levantar en segundo plano
docker compose up -d

# Ver logs de todos los servicios
docker compose logs

# Ver logs de un servicio específico
docker compose logs web

# Detener servicios
docker compose down

# Detener y eliminar volúmenes
docker compose down -v

# Reconstruir imágenes
docker compose build

# Escalar servicios
docker compose up -d --scale web=3
```

### Persistencia de datos

Los contenedores son efímeros por diseño. Para guardar datos permanentemente, se deben usar volúmenes.

```bash
# Crear volumen
docker volume create mi-volumen

# Listar volúmenes
docker volume ls

# Inspeccionar volumen
docker volume inspect mi-volumen

# Usar volumen en contenedor
docker run -v mi-volumen:/app/data mi-app:1.0

# Montar directorio del host (bind mount)
docker run -v $(pwd)/data:/app/data mi-app:1.0

# Eliminar volumen
docker volume rm mi-volumen
```

---

## 3. Kubernetes (K8s): El orquestador

Kubernetes gestiona el ciclo de vida, el escalado, la distribución de carga y el monitoreo de los contenedores a escala.

### Arquitectura de Kubernetes

#### Control Plane (Master)

Gestiona el estado del clúster. Componentes principales:

- **API Server**: Punto de entrada para todas las operaciones (kubectl se comunica con él)
- **etcd**: Base de datos distribuida que almacena el estado del clúster
- **Scheduler**: Decide en qué nodo correrá cada Pod
- **Controller Manager**: Ejecuta controladores que mantienen el estado deseado

#### Worker Nodes

Donde corren las aplicaciones. Componentes:

- **kubelet**: Agente que asegura que los contenedores estén corriendo
- **kube-proxy**: Gestiona las reglas de red para comunicación entre Pods
- **Container Runtime**: Docker, containerd o CRI-O

```
┌─────────────────────────────────────────────────┐
│              Control Plane                      │
│  ┌──────────┐  ┌──────┐  ┌───────────┐        │
│  │API Server│  │ etcd │  │ Scheduler │        │
│  └──────────┘  └──────┘  └───────────┘        │
│  ┌────────────────────┐                        │
│  │Controller Manager  │                        │
│  └────────────────────┘                        │
└─────────────────────────────────────────────────┘
                    │
        ┌───────────┴───────────┐
        ▼                       ▼
┌───────────────┐       ┌───────────────┐
│  Worker Node  │       │  Worker Node  │
│  ┌─────────┐  │       │  ┌─────────┐  │
│  │ kubelet │  │       │  │ kubelet │  │
│  └─────────┘  │       │  └─────────┘  │
│  ┌──────────┐ │       │  ┌──────────┐ │
│  │   Pods   │ │       │  │   Pods   │ │
│  └──────────┘ │       │  └──────────┘ │
└───────────────┘       └───────────────┘
```

### Objetos principales de Kubernetes

#### Pod

La unidad mínima en Kubernetes. Puede contener uno o más contenedores que comparten red y almacenamiento.

```yaml
# pod.yaml
apiVersion: v1
kind: Pod
metadata:
  name: mi-pod
  labels:
    app: web
spec:
  containers:
  - name: nginx
    image: nginx:1.25
    ports:
    - containerPort: 80
    resources:
      requests:
        memory: "64Mi"
        cpu: "250m"
      limits:
        memory: "128Mi"
        cpu: "500m"
```

#### Deployment

Gestiona réplicas de Pods, permitiendo actualizaciones (Rolling Updates) y rollbacks sin tiempo de inactividad.

```yaml
# deployment.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: mi-app
spec:
  replicas: 3
  selector:
    matchLabels:
      app: mi-app
  template:
    metadata:
      labels:
        app: mi-app
    spec:
      containers:
      - name: mi-app
        image: mi-app:1.0
        ports:
        - containerPort: 3000
        env:
        - name: NODE_ENV
          value: "production"
        livenessProbe:
          httpGet:
            path: /health
            port: 3000
          initialDelaySeconds: 30
          periodSeconds: 10
        readinessProbe:
          httpGet:
            path: /ready
            port: 3000
          initialDelaySeconds: 5
          periodSeconds: 5
```

#### Namespace

Permite agrupar recursos lógicamente para aislar entornos (desarrollo, testing, producción).

```bash
# Crear namespace
kubectl create namespace desarrollo

# Listar namespaces
kubectl get namespaces

# Trabajar en un namespace específico
kubectl get pods -n desarrollo

# Cambiar namespace por defecto
kubectl config set-context --current --namespace=desarrollo
```

**Comandos básicos de kubectl:**

```bash
# Aplicar configuración desde archivo
kubectl apply -f deployment.yaml

# Obtener recursos
kubectl get pods
kubectl get deployments
kubectl get services
kubectl get all

# Describir recurso (información detallada)
kubectl describe pod mi-pod

# Ver logs
kubectl logs mi-pod
kubectl logs -f mi-pod  # Seguir logs

# Ejecutar comando en Pod
kubectl exec -it mi-pod -- /bin/bash

# Escalar deployment
kubectl scale deployment mi-app --replicas=5

# Actualizar imagen
kubectl set image deployment/mi-app mi-app=mi-app:2.0

# Ver historial de rollout
kubectl rollout history deployment/mi-app

# Hacer rollback
kubectl rollout undo deployment/mi-app

# Eliminar recursos
kubectl delete pod mi-pod
kubectl delete -f deployment.yaml
```

---

## 4. Servicios y redes en Kubernetes

Como los Pods tienen IPs efímeras, se usan servicios para exponerlos de forma estable con una IP fija o nombre DNS.

### Tipos de servicios

#### ClusterIP (por defecto)

Acceso solo interno al clúster. Útil para comunicación entre microservicios.

```yaml
apiVersion: v1
kind: Service
metadata:
  name: mi-app-service
spec:
  type: ClusterIP
  selector:
    app: mi-app
  ports:
  - protocol: TCP
    port: 80
    targetPort: 3000
```

#### NodePort

Expone el servicio en un puerto específico de cada nodo (rango 30000-32767).

```yaml
apiVersion: v1
kind: Service
metadata:
  name: mi-app-nodeport
spec:
  type: NodePort
  selector:
    app: mi-app
  ports:
  - protocol: TCP
    port: 80
    targetPort: 3000
    nodePort: 30080
```

#### LoadBalancer

Crea un balanceador de carga externo (en proveedores de nube como AWS, GCP, Azure).

```yaml
apiVersion: v1
kind: Service
metadata:
  name: mi-app-lb
spec:
  type: LoadBalancer
  selector:
    app: mi-app
  ports:
  - protocol: TCP
    port: 80
    targetPort: 3000
```

### Ingress

Balanceador más inteligente que opera en la capa 7 (HTTP/HTTPS), permitiendo reglas de ruteo complejas basadas en host o path.

```yaml
apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: mi-ingress
  annotations:
    nginx.ingress.kubernetes.io/rewrite-target: /
spec:
  rules:
  - host: miapp.ejemplo.com
    http:
      paths:
      - path: /api
        pathType: Prefix
        backend:
          service:
            name: api-service
            port:
              number: 80
      - path: /web
        pathType: Prefix
        backend:
          service:
            name: web-service
            port:
              number: 80
  tls:
  - hosts:
    - miapp.ejemplo.com
    secretName: tls-secret
```

---

## 5. Almacenamiento y configuración

### Persistencia con volúmenes

#### PersistentVolume (PV) y PersistentVolumeClaim (PVC)

```yaml
# persistent-volume.yaml
apiVersion: v1
kind: PersistentVolume
metadata:
  name: mi-pv
spec:
  capacity:
    storage: 5Gi
  accessModes:
    - ReadWriteOnce
  hostPath:
    path: /data/pv
---
# persistent-volume-claim.yaml
apiVersion: v1
kind: PersistentVolumeClaim
metadata:
  name: mi-pvc
spec:
  accessModes:
    - ReadWriteOnce
  resources:
    requests:
      storage: 5Gi
```

#### StorageClass (aprovisionamiento dinámico)

```yaml
apiVersion: storage.k8s.io/v1
kind: StorageClass
metadata:
  name: fast-storage
provisioner: kubernetes.io/aws-ebs
parameters:
  type: gp2
  fsType: ext4
```

**Usar PVC en un Pod:**

```yaml
apiVersion: v1
kind: Pod
metadata:
  name: pod-con-volumen
spec:
  containers:
  - name: app
    image: mi-app:1.0
    volumeMounts:
    - name: datos
      mountPath: /app/data
  volumes:
  - name: datos
    persistentVolumeClaim:
      claimName: mi-pvc
```

### ConfigMaps y Secrets

Permiten desacoplar la configuración del código.

#### ConfigMap

Para configuraciones generales no sensibles.

```yaml
# configmap.yaml
apiVersion: v1
kind: ConfigMap
metadata:
  name: app-config
data:
  DATABASE_HOST: "postgres.default.svc.cluster.local"
  DATABASE_PORT: "5432"
  LOG_LEVEL: "info"
  app.properties: |
    server.port=8080
    server.name=Mi Aplicación
```

**Usar ConfigMap:**

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: mi-app
spec:
  template:
    spec:
      containers:
      - name: app
        image: mi-app:1.0
        # Como variables de entorno
        envFrom:
        - configMapRef:
            name: app-config
        # Como volumen
        volumeMounts:
        - name: config
          mountPath: /app/config
      volumes:
      - name: config
        configMap:
          name: app-config
```

#### Secret

Para datos sensibles (contraseñas, tokens, certificados). Se codifican en base64.

```bash
# Crear secret desde línea de comandos
kubectl create secret generic db-secret \
  --from-literal=username=admin \
  --from-literal=password=secret123
```

```yaml
# secret.yaml
apiVersion: v1
kind: Secret
metadata:
  name: db-secret
type: Opaque
data:
  username: YWRtaW4=        # admin en base64
  password: c2VjcmV0MTIz    # secret123 en base64
```

**Usar Secret:**

```yaml
spec:
  containers:
  - name: app
    image: mi-app:1.0
    env:
    - name: DB_USERNAME
      valueFrom:
        secretKeyRef:
          name: db-secret
          key: username
    - name: DB_PASSWORD
      valueFrom:
        secretKeyRef:
          name: db-secret
          key: password
```

---

## 6. Observabilidad y escalado

### Probes (sondas de salud)

Herramientas para que Kubernetes sepa el estado de tus aplicaciones.

**Liveness Probe**: Verifica si el contenedor sigue vivo. Si falla, Kubernetes reinicia el contenedor.

**Readiness Probe**: Verifica si el contenedor está listo para recibir tráfico. Si falla, se elimina del balanceo de carga.

**Startup Probe**: Para aplicaciones con inicio lento. Deshabilita las otras probes hasta que la aplicación arranque.

```yaml
spec:
  containers:
  - name: app
    image: mi-app:1.0
    # Verifica si está vivo
    livenessProbe:
      httpGet:
        path: /health
        port: 3000
      initialDelaySeconds: 30
      periodSeconds: 10
      timeoutSeconds: 5
      failureThreshold: 3
    
    # Verifica si está listo para recibir tráfico
    readinessProbe:
      httpGet:
        path: /ready
        port: 3000
      initialDelaySeconds: 5
      periodSeconds: 5
      timeoutSeconds: 3
      successThreshold: 1
    
    # Para aplicaciones con inicio lento
    startupProbe:
      httpGet:
        path: /startup
        port: 3000
      initialDelaySeconds: 0
      periodSeconds: 10
      failureThreshold: 30
```

### HPA (Horizontal Pod Autoscaler)

Escala automáticamente el número de Pods basándose en métricas como CPU, memoria o métricas personalizadas.

```yaml
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: mi-app-hpa
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: mi-app
  minReplicas: 2
  maxReplicas: 10
  metrics:
  - type: Resource
    resource:
      name: cpu
      target:
        type: Utilization
        averageUtilization: 70
  - type: Resource
    resource:
      name: memory
      target:
        type: Utilization
        averageUtilization: 80
```

```bash
# Ver estado del HPA
kubectl get hpa

# Describir HPA
kubectl describe hpa mi-app-hpa

# Simular carga para ver autoscaling
kubectl run -i --tty load-generator --rm --image=busybox --restart=Never -- /bin/sh -c "while sleep 0.01; do wget -q -O- http://mi-app-service; done"
```

### Recursos y límites

Es crucial definir requests (recursos garantizados) y limits (máximo permitido).

```yaml
resources:
  requests:
    memory: "256Mi"
    cpu: "250m"      # 250 milicores = 0.25 CPU
  limits:
    memory: "512Mi"
    cpu: "500m"
```

---

## Herramientas útiles recomendadas

### K9s

Un panel de control en la terminal muy rápido y potente para gestionar clústeres de Kubernetes.

```bash
# Instalación en macOS
brew install k9s

# Instalación en Linux
curl -sS https://webinstall.dev/k9s | bash

# Ejecutar
k9s

# Comandos dentro de K9s:
# :pods     - Ver pods
# :svc      - Ver services
# :deploy   - Ver deployments
# /         - Buscar
# d         - Describir recurso
# l         - Ver logs
# e         - Editar recurso
# Ctrl+k    - Eliminar recurso
```

### Lens

Una IDE gráfica para gestionar clústeres de Kubernetes. Interfaz visual completa con gráficos, métricas y gestión de recursos.

### kubectl con plugins

```bash
# Instalar krew (gestor de plugins)
curl -fsSL https://krew.sigs.k8s.io/install | bash

# Plugins útiles
kubectl krew install ctx      # Cambiar contextos
kubectl krew install ns       # Cambiar namespaces
kubectl krew install tree     # Ver recursos en árbol
kubectl krew install stern    # Ver logs de múltiples pods
```

### Herramientas de desarrollo local

**Minikube**: Clúster local de Kubernetes para desarrollo

```bash
# Instalar Minikube
brew install minikube  # macOS
# o seguir instrucciones en https://minikube.sigs.k8s.io/

# Iniciar clúster
minikube start

# Ver dashboard
minikube dashboard

# Detener clúster
minikube stop
```

**Kind (Kubernetes in Docker)**: Clústeres de Kubernetes en contenedores Docker

```bash
# Instalar Kind
brew install kind  # macOS

# Crear clúster
kind create cluster

# Crear clúster con configuración
kind create cluster --config=kind-config.yaml
```

---

## Comandos de referencia rápida

```bash
# === KUBECTL BÁSICO ===
kubectl version                                    # Versión de kubectl y cluster
kubectl cluster-info                              # Información del cluster
kubectl get nodes                                 # Ver nodos

# === PODS ===
kubectl get pods                                  # Listar pods
kubectl get pods -o wide                         # Con más información
kubectl describe pod <nombre>                    # Detalles del pod
kubectl logs <pod>                               # Ver logs
kubectl logs -f <pod>                            # Seguir logs
kubectl exec -it <pod> -- /bin/bash             # Conectar al pod

# === DEPLOYMENTS ===
kubectl get deployments                          # Listar deployments
kubectl create deployment <nombre> --image=<img> # Crear deployment
kubectl scale deployment <nombre> --replicas=5   # Escalar
kubectl rollout status deployment <nombre>       # Estado del rollout
kubectl rollout undo deployment <nombre>         # Rollback

# === SERVICES ===
kubectl get services                             # Listar servicios
kubectl expose deployment <nombre> --port=80     # Exponer deployment

# === CONFIGURACIÓN ===
kubectl get configmaps                           # Listar ConfigMaps
kubectl get secrets                              # Listar Secrets
kubectl create configmap <nombre> --from-file=<archivo>
kubectl create secret generic <nombre> --from-literal=key=value

# === NAMESPACES ===
kubectl get namespaces                           # Listar namespaces
kubectl create namespace <nombre>                # Crear namespace
kubectl config set-context --current --namespace=<nombre>

# === DEBUG ===
kubectl top nodes                                # Uso de recursos por nodo
kubectl top pods                                 # Uso de recursos por pod
kubectl get events                               # Ver eventos
kubectl describe <tipo> <nombre>                 # Detalles de cualquier recurso
```

---

## Mejores prácticas

1. **Siempre define recursos (requests/limits)** para evitar que un Pod consuma todos los recursos del nodo
2. **Usa health checks (probes)** para que Kubernetes sepa el estado de tus aplicaciones
3. **No almacenes secretos en el código** - Usa Secrets de Kubernetes
4. **Usa namespaces** para separar entornos (dev, staging, prod)
5. **Implementa HPA** para autoescalado basado en demanda
6. **Versiona tus imágenes** - Nunca uses la etiqueta "latest" en producción
7. **Usa labels y selectors** consistentemente para organizar recursos
8. **Implementa logging centralizado** para facilitar debugging
9. **Configura límites de recursos** a nivel de namespace (ResourceQuotas)
10. **Mantén tus imágenes pequeñas** - Usa Alpine cuando sea posible

---

Este curso es ideal para ingenieros de software o perfiles DevOps que buscan dominar los cimientos de la infraestructura moderna basada en contenedores y Kubernetes.

---

**Fecha:** 06-2024
**Referencia:** [Fundamentos de contenedores Docker y orquestación con Kubernetes](https://www.youtube.com/watch?v=kTp5xUtcalw)