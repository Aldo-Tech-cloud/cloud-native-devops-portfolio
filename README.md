# Cloud Native DevOps Portfolio

Project portofolio DevOps/Cloud Engineer yang menunjukkan alur kerja modern dari development sampai deployment.

## Yang Ditunjukkan

- REST API sederhana dengan health check.
- Containerization memakai Docker.
- Local orchestration memakai Docker Compose.
- CI pipeline memakai GitHub Actions.
- Kubernetes manifests untuk deployment.
- Terraform skeleton untuk AWS infrastructure.
- Monitoring lokal memakai Prometheus dan Grafana.

## Architecture

```mermaid
flowchart LR
    Dev[Developer] --> GitHub[GitHub Repository]
    GitHub --> CI[GitHub Actions CI]
    CI --> Image[Docker Image]
    Image --> K8s[Kubernetes Deployment]
    K8s --> App[Task API]
    App --> Metrics[Prometheus Metrics]
    Metrics --> Grafana[Grafana Dashboard]
    Terraform[Terraform] --> AWS[AWS Infrastructure]
```

## Local Run

```powershell
docker compose up --build
```

App:

- API: `http://localhost:3000`
- Health check: `http://localhost:3000/health`
- Metrics: `http://localhost:3000/metrics`
- Prometheus: `http://localhost:9090`
- Grafana: `http://localhost:3001`

Grafana default login:

- Username: `admin`
- Password: `admin`

## API Endpoints

```http
GET /health
GET /tasks
POST /tasks
GET /metrics
```

Example:

```powershell
Invoke-RestMethod -Method Post http://localhost:3000/tasks -ContentType "application/json" -Body '{"title":"Belajar Docker"}'
Invoke-RestMethod http://localhost:3000/tasks
```

## Portfolio Roadmap

### Level 1: Local DevOps

- Run API locally.
- Build Docker image.
- Run stack with Docker Compose.
- Add README screenshots.

### Level 2: CI/CD

- Push repository to GitHub.
- Enable GitHub Actions.
- Add Docker image build.
- Add test badge to README.

### Level 3: Kubernetes

- Deploy app to local Kubernetes with Docker Desktop, Minikube, or Kind.
- Expose service.
- Show rolling update.

### Level 4: Cloud

- Use Terraform to provision AWS resources.
- Push Docker image to a registry.
- Deploy to EKS, ECS, or a simpler VM-based setup.

### Level 5: Production Readiness

- Add structured logging.
- Add alerts.
- Add secrets management.
- Add staging and production environments.
