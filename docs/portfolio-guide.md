# Portfolio Guide

Gunakan file ini sebagai panduan untuk menjelaskan project saat interview, melamar remote job, atau menawarkan jasa freelance.

## Elevator Pitch

Saya membuat Cloud Native DevOps Portfolio, yaitu REST API sederhana yang dikemas dengan Docker, diuji lewat CI, disiapkan untuk Kubernetes, dipantau memakai Prometheus dan Grafana, serta memiliki contoh infrastructure as code memakai Terraform untuk AWS.

## Skill Yang Ditunjukkan

- Membuat aplikasi yang siap dioperasikan.
- Menulis Dockerfile multi-stage.
- Menjalankan service lokal dengan Docker Compose.
- Membuat CI pipeline di GitHub Actions.
- Menulis Kubernetes deployment, service, liveness probe, dan readiness probe.
- Membuat fondasi cloud network dengan Terraform.
- Mengekspos metrics untuk observability.

## Cara Demo

1. Jalankan stack lokal:

   ```powershell
   docker compose up --build
   ```

2. Buka health check:

   ```powershell
   Invoke-RestMethod http://localhost:3000/health
   ```

3. Buat task:

   ```powershell
   Invoke-RestMethod -Method Post http://localhost:3000/tasks -ContentType "application/json" -Body '{"title":"Demo portfolio"}'
   ```

4. Buka Prometheus di `http://localhost:9090`.
5. Buka Grafana di `http://localhost:3001`.

## Cerita Interview

Saya sengaja mulai dari aplikasi kecil agar fokusnya bukan kompleksitas aplikasinya, melainkan lifecycle DevOps-nya. Project ini memperlihatkan bagaimana sebuah service dikemas, dites, dijalankan, dipantau, dan disiapkan untuk cloud deployment.

## Next Improvements

- Tambahkan database PostgreSQL.
- Tambahkan migration.
- Tambahkan Docker image push ke GitHub Container Registry.
- Tambahkan deployment ke AWS ECS.
- Tambahkan Terraform module.
- Tambahkan alerting rule di Prometheus.
- Tambahkan dashboard Grafana provisioning.
