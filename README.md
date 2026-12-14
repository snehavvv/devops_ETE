# DevOps End Trimester Examination (MCA523-5) — Solutions

Repository containing complete implementations for all tasks in `ETE_MCA523-5_DevOps_C2.pdf`.

## Structure
- **Q1.a)** `Q1_Kubernetes/1a_deployment_service/` — Cats vs Dogs Node.js app, Dockerfile, Kubernetes Deployment (2 replicas, resource requests/limits), and NodePort Service.
- **Q1.b)** `Q1_Kubernetes/1b_jobs_configs_helm/` — Kubernetes Job, CronJob, ConfigMap, Secret (placeholder values), Deployment with injected config/secret, and Helm chart (`helm/cats-vs-dogs/`).
- **Q2.a)** `.github/workflows/q2a-cats-vs-dogs-cicd.yml` & `Q2_CICD_Monitoring/2a_cicd/Jenkinsfile` — Automated CI/CD pipeline (build, test, Docker push, Kubernetes rollout).
- **Q2.b)** `Q2_CICD_Monitoring/2b_monitoring/` — Prometheus (`prometheus.yml`), Alertmanager (`alertmanager.yml`, `alert-rules.yml`), Grafana dashboard (`grafana-dashboard.json`), and local monitoring stack (`docker-compose.monitoring.yml`).
- **Q3)** `Q3_NodeJS_Docker_Compose/` & `.github/workflows/q3-nodejs-ci.yml` — Node.js + MongoDB web app, Dockerfile, Docker Compose with networking & persistent volume, and GitHub Actions CI workflow.
- **Solution Document:** `ETE_MCA523-5_DevOps_Solution_Guide.pdf` — Question-wise code, execution commands, and required screenshots checklist.
