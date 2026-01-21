# Guía completa para convertirse en DevOps Engineer: fundamentos, herramientas y certificaciones

Ruta de aprendizaje estructurada para desarrolladores que desean transitar hacia DevOps, cubriendo desde fundamentos de Linux y contenedores hasta infraestructura como código, CI/CD, observabilidad y certificaciones profesionales en AWS, Azure y Kubernetes.

## Introducción

El perfil de DevOps requiere unir conocimientos de desarrollo con la administración de sistemas y operaciones. Esta guía te llevará desde lo básico hasta las certificaciones clave para convertirte en DevOps Engineer profesional.

---

## 1. Fundamentos sólidos (lo que ya tienes + lo que falta)

Como desarrollador, ya dominas Git y código. Ahora necesitas dominar el entorno donde vive ese código.

### Linux (imperativo)

El 90% de la nube corre en Linux. Es fundamental dominar este sistema operativo.

**Qué estudiar:**
- Comandos de terminal (bash)
- Permisos y gestión de usuarios
- Gestión de procesos (systemd)
- Redes básicas (DNS, puertos, firewall)

**Meta:** Sentirte cómodo usando la terminal sin interfaz gráfica.

```bash
# Comandos esenciales de Linux para DevOps
# Gestión de procesos
ps aux | grep proceso
top
htop
systemctl status servicio

# Permisos
chmod 755 archivo.sh
chown usuario:grupo archivo
ls -la

# Redes
netstat -tulpn
ss -tulpn
curl -I https://ejemplo.com
ping 8.8.8.8
traceroute ejemplo.com

# Logs
tail -f /var/log/syslog
journalctl -u servicio -f

# Gestión de usuarios
useradd usuario
usermod -aG grupo usuario
passwd usuario
```

### Scripting

**Qué estudiar:**
- **Bash** para scripts rápidos en servidores
- **Python** (o Go) para automatizaciones más complejas

```bash
#!/bin/bash
# Script básico de respaldo automatizado

FECHA=$(date +%Y%m%d_%H%M%S)
ORIGEN="/var/www/html"
DESTINO="/backups/web_$FECHA.tar.gz"

echo "Iniciando respaldo..."
tar -czf $DESTINO $ORIGEN
echo "Respaldo completado: $DESTINO"
```

```python
# Script Python para automatización
import subprocess
import datetime

def backup_database():
    """Realiza respaldo de base de datos MySQL"""
    fecha = datetime.datetime.now().strftime("%Y%m%d_%H%M%S")
    comando = f"mysqldump -u root -p database > backup_{fecha}.sql"
    subprocess.run(comando, shell=True)
    print(f"Respaldo completado: backup_{fecha}.sql")

if __name__ == "__main__":
    backup_database()
```

---

## 2. Contenedores y orquestación (el corazón moderno)

### Docker

Dominar Docker es esencial para cualquier DevOps Engineer moderno.

**Qué estudiar:**
- Crear Dockerfiles optimizados (multi-stage builds)
- docker-compose para entornos locales
- Networking entre contenedores
- Gestión de volúmenes

```dockerfile
# Dockerfile multi-stage para aplicación Java
FROM maven:3.8-openjdk-17 AS build
WORKDIR /app
COPY pom.xml .
COPY src ./src
RUN mvn clean package -DskipTests

FROM openjdk:17-jdk-slim
WORKDIR /app
COPY --from=build /app/target/*.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
```

```yaml
# docker-compose.yml para stack completo
version: '3.8'
services:
  web:
    build: .
    ports:
      - "8080:8080"
    environment:
      - DB_HOST=db
      - DB_PORT=5432
    depends_on:
      - db
    
  db:
    image: postgres:15
    environment:
      POSTGRES_DB: myapp
      POSTGRES_USER: user
      POSTGRES_PASSWORD: password
    volumes:
      - postgres_data:/var/lib/postgresql/data

volumes:
  postgres_data:
```

### Kubernetes (K8s)

Es el estándar de la industria para orquestación de contenedores.

**Qué estudiar:**
- Arquitectura (Nodos, Pods, Control Plane)
- Deployments y ReplicaSets
- Services (ClusterIP, NodePort, LoadBalancer)
- Ingress para routing HTTP/HTTPS
- Helm (gestor de paquetes para K8s)

```yaml
# deployment.yaml - Despliegue básico en Kubernetes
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
        - containerPort: 8080
        resources:
          requests:
            memory: "128Mi"
            cpu: "100m"
          limits:
            memory: "256Mi"
            cpu: "200m"
---
apiVersion: v1
kind: Service
metadata:
  name: mi-app-service
spec:
  selector:
    app: mi-app
  ports:
    - protocol: TCP
      port: 80
      targetPort: 8080
  type: LoadBalancer
```

```bash
# Comandos esenciales de kubectl
kubectl get pods
kubectl get deployments
kubectl get services
kubectl describe pod nombre-pod
kubectl logs nombre-pod
kubectl exec -it nombre-pod -- /bin/bash
kubectl apply -f deployment.yaml
kubectl scale deployment mi-app --replicas=5
kubectl rollout status deployment/mi-app
kubectl rollout undo deployment/mi-app
```

---

## 3. Nube pública (elige una para empezar)

No intentes aprenderlas todas a la vez. Elige una y especialízate (luego es fácil cambiar).

### Opciones principales:

**AWS (Amazon Web Services):** La líder del mercado con mayor cuota y más ofertas laborales.

**Azure (Microsoft):** Muy fuerte en empresas que usan stack Microsoft (C#, .NET, Active Directory).

**GCP (Google Cloud):** Fuerte en Data Engineering, ML y Kubernetes (GKE es el mejor Kubernetes gestionado).

**Recomendación:** Para perfil generalista, AWS es la opción más estándar. Si trabajas con empresas corporativas, Azure es ideal.

```bash
# AWS CLI - Comandos básicos
aws s3 ls
aws s3 cp archivo.txt s3://mi-bucket/
aws ec2 describe-instances
aws lambda list-functions
aws cloudformation deploy --template-file template.yaml --stack-name mi-stack

# Azure CLI
az login
az group create --name miGrupo --location eastus
az vm list
az storage account list
az webapp list

# Google Cloud CLI
gcloud auth login
gcloud projects list
gcloud compute instances list
gcloud container clusters list
```

---

## 4. CI/CD (integración y despliegue continuo)

Automatiza todo el flujo desde el código hasta producción.

**Herramientas principales:**
- **GitHub Actions** - Ideal si ya usas GitHub
- **Jenkins** - Muy usado en banca y sistemas legacy
- **GitLab CI** - Potente alternativa con DevOps integrado

**Conceptos clave:**
- Pipelines de integración continua
- Tests automáticos
- Linters y análisis estático de código
- Análisis de seguridad (SonarQube, Snyk)
- Despliegue automático a producción

```yaml
# .github/workflows/ci-cd.yml
name: CI/CD Pipeline

on:
  push:
    branches: [ main, develop ]
  pull_request:
    branches: [ main ]

jobs:
  build:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v3
    
    - name: Set up JDK 17
      uses: actions/setup-java@v3
      with:
        java-version: '17'
        distribution: 'temurin'
    
    - name: Build with Maven
      run: mvn clean install
    
    - name: Run tests
      run: mvn test
    
    - name: Build Docker image
      run: docker build -t mi-app:${{ github.sha }} .
    
    - name: Push to registry
      run: |
        echo ${{ secrets.DOCKER_PASSWORD }} | docker login -u ${{ secrets.DOCKER_USERNAME }} --password-stdin
        docker push mi-app:${{ github.sha }}
    
    - name: Deploy to Kubernetes
      run: |
        kubectl set image deployment/mi-app mi-app=mi-app:${{ github.sha }}
```

```groovy
// Jenkinsfile - Pipeline declarativo
pipeline {
    agent any
    
    stages {
        stage('Build') {
            steps {
                sh 'mvn clean package'
            }
        }
        
        stage('Test') {
            steps {
                sh 'mvn test'
            }
        }
        
        stage('Docker Build') {
            steps {
                sh 'docker build -t mi-app:${BUILD_NUMBER} .'
            }
        }
        
        stage('Deploy') {
            steps {
                sh 'kubectl apply -f k8s/'
            }
        }
    }
    
    post {
        always {
            junit 'target/surefire-reports/*.xml'
        }
    }
}
```

---

## 5. Infraestructura como código (IaC)

Deja de configurar servidores manualmente y hazlo mediante código versionado.

### Terraform

El estándar de oro. Funciona con AWS, Azure, Google Cloud y más de 1000 providers.

**Qué estudiar:**
- Crear recursos (EC2, VPC, S3, etc.)
- Gestión de estado (state)
- Módulos reutilizables
- Workspaces para múltiples entornos

```hcl
# main.tf - Ejemplo de infraestructura en AWS
terraform {
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }
}

provider "aws" {
  region = "us-east-1"
}

# VPC
resource "aws_vpc" "main" {
  cidr_block = "10.0.0.0/16"
  
  tags = {
    Name = "vpc-principal"
  }
}

# Subnet pública
resource "aws_subnet" "public" {
  vpc_id            = aws_vpc.main.id
  cidr_block        = "10.0.1.0/24"
  availability_zone = "us-east-1a"
  
  tags = {
    Name = "subnet-publica"
  }
}

# EC2 Instance
resource "aws_instance" "web" {
  ami           = "ami-0c55b159cbfafe1f0"
  instance_type = "t2.micro"
  subnet_id     = aws_subnet.public.id
  
  tags = {
    Name = "servidor-web"
  }
}

# Output
output "instance_ip" {
  value = aws_instance.web.public_ip
}
```

```bash
# Comandos básicos de Terraform
terraform init          # Inicializar proyecto
terraform plan          # Ver cambios a aplicar
terraform apply         # Aplicar cambios
terraform destroy       # Destruir infraestructura
terraform state list    # Listar recursos
terraform output        # Ver outputs
```

### Ansible

Para gestión de configuraciones (instalar software dentro de los servidores).

```yaml
# playbook.yml - Configurar servidor web
---
- name: Configurar servidor web
  hosts: webservers
  become: yes
  
  tasks:
    - name: Instalar Nginx
      apt:
        name: nginx
        state: present
        update_cache: yes
    
    - name: Copiar configuración
      copy:
        src: nginx.conf
        dest: /etc/nginx/nginx.conf
      notify: Reiniciar Nginx
    
    - name: Asegurar que Nginx está corriendo
      service:
        name: nginx
        state: started
        enabled: yes
  
  handlers:
    - name: Reiniciar Nginx
      service:
        name: nginx
        state: restarted
```

---

## 6. Observabilidad (monitoring & logging)

Saber qué está pasando cuando las cosas fallan (y antes de que fallen).

### Prometheus & Grafana

Para métricas de sistema y aplicación (CPU, RAM, latencia, requests).

```yaml
# prometheus.yml - Configuración básica
global:
  scrape_interval: 15s

scrape_configs:
  - job_name: 'mi-aplicacion'
    static_configs:
      - targets: ['localhost:8080']
```

### ELK Stack (Elasticsearch, Logstash, Kibana)

Para centralización y análisis de logs.

```yaml
# logstash.conf - Pipeline de logs
input {
  file {
    path => "/var/log/app/*.log"
    start_position => "beginning"
  }
}

filter {
  grok {
    match => { "message" => "%{TIMESTAMP_ISO8601:timestamp} %{LOGLEVEL:level} %{GREEDYDATA:message}" }
  }
}

output {
  elasticsearch {
    hosts => ["localhost:9200"]
    index => "app-logs-%{+YYYY.MM.dd}"
  }
}
```

### Alternativas modernas:

- **Datadog** - SaaS completo de observabilidad
- **New Relic** - APM (Application Performance Monitoring)
- **Loki + Promtail** - Stack de logs de Grafana (más ligero que ELK)

---

## Ruta de certificaciones recomendada

Si quieres un papel oficial que valide tus conocimientos, este es el orden lógico:

### Nivel 1: Fundamentos (opcional si tienes experiencia)

**Linux+ (CompTIA)** - Si necesitas reforzar Linux desde cero.

### Nivel 2: Proveedor de nube (elige uno)

**Si vas por AWS:**
- **AWS Certified Solutions Architect – Associate (SAA-C03)** - La certificación más valorada para empezar. Te enseña cómo diseñar arquitecturas en la nube.

**Si vas por Azure:**
- **Microsoft Certified: Azure Administrator Associate (AZ-104)** - Gestión de recursos en Azure.

**Si vas por Google Cloud:**
- **Google Cloud Associate Cloud Engineer** - Fundamentos de GCP.

### Nivel 3: Herramientas específicas (muy valoradas)

**CKA (Certified Kubernetes Administrator)** - Es un examen práctico y muy respetado en la industria. Si tienes el CKA, las ofertas laborales aumentan significativamente.

**HashiCorp Certified: Terraform Associate** - Para demostrar que dominas infraestructura como código.

### Nivel 4: Experto DevOps

**AWS Certified DevOps Engineer – Professional** - El nivel "jefe final" en AWS.

**Microsoft Certified: DevOps Engineer Expert (AZ-400)** - Para expertos en Azure DevOps.

---

## Resumen del plan de estudio

| Tema | Tecnología principal | Certificación meta |
|------|---------------------|-------------------|
| **Linux** | Bash, Terminal | Linux+ (Opcional) |
| **Cloud** | **AWS** (Recomendado) o Azure | **AWS Solutions Architect Associate** |
| **Contenedores** | Docker, **Kubernetes** | **CKA** (Kubernetes Admin) |
| **IaC** | **Terraform** | Terraform Associate |
| **CI/CD** | GitHub Actions, Jenkins | (Incluido en certs de Cloud) |
| **Observabilidad** | Prometheus, Grafana, ELK | (Conocimiento práctico) |

---

## ¿Por dónde empezar hoy?

Dado que ya programas, la ruta recomendada es:

1. **Asegúrate de dominar Docker** a fondo (Dockerfiles, compose, networking)
2. **Elige una nube** - AWS es la recomendación general por demanda laboral
3. **Prepara la certificación AWS Solutions Architect Associate** - Estudiar para ella te enseñará los conceptos de redes, seguridad y computación que complementan tu perfil de desarrollo
4. **Practica con proyectos reales** - Despliega tus propias aplicaciones usando CI/CD y monitoreo

**Recursos recomendados:**
- **A Cloud Guru** / **Linux Academy** - Cursos especializados en cloud
- **Kodekloud** - Excelente para Kubernetes y DevOps hands-on
- **Terraform Tutorials** - Documentación oficial de HashiCorp
- **AWS Free Tier** - Práctica gratuita en AWS
- **Kubernetes The Hard Way** - Para entender K8s desde dentro

---

**Fecha:** 01-2025
**Referencia:** Guía completa para convertirse en DevOps Engineer: fundamentos, herramientas y certificaciones