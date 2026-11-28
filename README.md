\# OpsPilot – DevOps Command Center



OpsPilot is a DevOps dashboard and infrastructure automation project developed to demonstrate containerization, Kubernetes orchestration, Infrastructure as Code, CI/CD automation, monitoring, logging, and security scanning.



\## 1. Project Overview



OpsPilot provides a centralized dashboard interface for viewing project information, deployment activity, monitoring summaries, and incidents.



The project combines a React frontend, Node.js backend, Docker containers, Kubernetes deployments, Terraform infrastructure configuration, and a monitoring stack.



\## 2. Technology Stack



| Category | Technologies |

|---|---|

| Frontend | React, Vite, Tailwind CSS |

| Backend | Node.js, Express.js |

| Containerization | Docker, Docker Compose |

| Orchestration | Kubernetes, Minikube |

| Infrastructure as Code | Terraform |

| Package Management | Helm |

| Monitoring | Prometheus, Grafana |

| Logging | Loki, Promtail |

| CI/CD | GitHub Actions |

| Security Scanning | Trivy, npm audit |

| Version Control | Git, GitHub |



\## 3. Project Structure



```text

capstone-assignment/

├── .github/

│   └── workflows/

│       └── ci-cd.yml

├── backend/

│   ├── server.js

│   ├── package.json

│   └── Dockerfile

├── frontend/

│   ├── src/

│   ├── package.json

│   └── Dockerfile

├── infrastructure/

│   ├── main.tf

│   └── .terraform.lock.hcl

├── k8s/

│   ├── backend.yaml

│   ├── frontend.yaml

│   └── ingress.yaml

├── report/

├── docker-compose.yml

├── .gitignore

└── README.md

```



\## 4. Application Features



\- Dashboard overview with project and deployment summaries.

\- Project management interface.

\- Deployment activity interface.

\- Monitoring dashboard.

\- Incident management interface with incident creation.

\- Notifications and search functionality.

\- Responsive dark-themed user interface.

\- Backend REST API with health checks and incident endpoints.



\*\*Note:\*\* Dashboard statistics and several interface sections currently use sample/demo data. The incident API stores data in memory and does not use persistent database storage.



\## 5. Backend API



The backend uses Express.js and exposes the following endpoints:



| Method | Endpoint | Description |

|---|---|---|

| GET | `/api/health` | Backend health check |

| GET | `/api/stats` | Dashboard statistics |

| GET | `/api/projects` | Project information |

| GET | `/api/incidents` | Retrieve incidents |

| POST | `/api/incidents` | Create an incident |



The backend runs on port `5000` inside its container.



\## 6. Run the Application Locally



\### Backend



```bash

cd backend

npm install

npm start

```



Backend URL: `http://localhost:5000`



\### Frontend



```bash

cd frontend

npm install

npm run dev

```



Use the local development URL displayed by Vite.



\## 7. Docker and Docker Compose



Separate Dockerfiles are provided for the frontend and backend.



Build and start the complete application from the project root:



```bash

docker compose up -d --build

```



Check running containers:



```bash

docker compose ps

```



Access the frontend:



`http://localhost:8080`



Backend health endpoint:



`http://localhost:5001/api/health`



Stop the containers:



```bash

docker compose down

```



\## 8. Kubernetes Deployment



The project uses Minikube for local Kubernetes orchestration.



Start Minikube:



```bash

minikube start --driver=docker

```



Create the application namespace:



```bash

kubectl create namespace opspilot

```



Apply the backend and frontend configurations:



```bash

kubectl apply -f k8s/backend.yaml

kubectl apply -f k8s/frontend.yaml

```



Apply the Ingress configuration:



```bash

kubectl apply -f k8s/ingress.yaml

```



Check application resources:



```bash

kubectl get all -n opspilot

```



Check pods:



```bash

kubectl get pods -n opspilot

```



The frontend and backend deployments are configured with two replicas each. CPU and memory requests and limits are defined for the application containers.



\### Kubernetes Capabilities Demonstrated



\- Deployments and Services.

\- Namespace isolation.

\- Multiple application replicas.

\- Resource requests and limits.

\- Horizontal Pod Autoscaler (HPA).

\- Ingress routing.

\- Pod self-healing.

\- Rolling updates and rollback.



\### Access the Application



The frontend is exposed through a Kubernetes NodePort service and through the configured Ingress hostname:



`http://opspilot.local`



Local Minikube tunnel and host configuration may be required.



\## 9. Infrastructure as Code – Terraform



Terraform manages Kubernetes infrastructure resources.



The configuration is located in:



`infrastructure/main.tf`



It provisions a Kubernetes ResourceQuota in the `opspilot` namespace.



The quota defines limits for:



\- CPU requests and limits.

\- Memory requests and limits.

\- Maximum pod count.



Initialize Terraform:



```bash

terraform -chdir=infrastructure init

```



Preview infrastructure changes:



```bash

terraform -chdir=infrastructure plan

```



Apply infrastructure changes:



```bash

terraform -chdir=infrastructure apply

```



Review the created quota:



```bash

kubectl get resourcequota -n opspilot

```



Terraform state is maintained locally and is excluded from Git.



\## 10. Monitoring and Logging



The monitoring stack is installed using Helm.



\### Prometheus



Prometheus collects monitoring metrics from the Kubernetes environment.



\### Grafana



Grafana provides dashboards for visualizing monitoring data.



A dashboard named \*\*OpsPilot Kubernetes Monitoring\*\* was created using the Prometheus `up` query.



Grafana is accessed locally through port forwarding:



```bash

kubectl port-forward svc/grafana 3000:80 -n monitoring

```



Open:



`http://localhost:3000`



Development environment credentials:



\- Username: `admin`

\- Password: `opspilot123`



\### Loki and Promtail



Loki is used for log aggregation, while Promtail collects and forwards container logs.



Logs can be explored in Grafana using:



```logql

{namespace="opspilot"}

```



The Loki log query was verified through Grafana Explore. The installed legacy Loki chart may report a datasource health-check compatibility warning even though log queries work.



\## 11. CI/CD and Security



The GitHub Actions workflow is located at:



`.github/workflows/ci-cd.yml`



The workflow runs on pushes to the `main` and `dev` branches and pull requests targeting `main`.



Pipeline stages include:



1\. Repository checkout.

2\. Node.js setup.

3\. Backend dependency installation.

4\. npm dependency security audit.

5\. Backend Docker image build.

6\. Frontend Docker image build.

7\. Backend image scanning with Trivy.

8\. Frontend image scanning with Trivy.



The pipeline verifies builds and performs security scanning. It does not currently publish images to a registry or automatically deploy them to Kubernetes.



\## 12. Git Workflow



The project uses Git for source control and GitHub for repository hosting.



Development branch:



`dev`



Push changes:



```bash

git add .

git commit -m "Describe your changes"

git push origin dev

```



The GitHub repository is available at:



https://github.com/Shubxzeus/capstone-assignment



\## 13. Testing and Validation



The following capabilities were tested during project development:



\- Frontend and backend Docker image builds.

\- Docker Compose application startup.

\- Backend health endpoint.

\- Kubernetes pod and deployment health.

\- Kubernetes service access.

\- HPA metrics availability.

\- Ingress routing.

\- Pod self-healing after pod deletion.

\- Terraform plan and apply.

\- Prometheus data source connection.

\- Grafana dashboard visualization.

\- Loki log querying.

\- GitHub Actions build and security scanning.

\- Kubernetes rolling update and rollback.



\## 14. Future Improvements



Potential improvements include:



\- PostgreSQL integration for persistent application data.

\- Connecting frontend dashboard components to live backend APIs.

\- Real-time deployment and infrastructure metrics.

\- Automated Docker image publishing.

\- Full automated Kubernetes deployment through CI/CD.

\- Improved alerting and incident notifications.

\- Role-based authentication and authorization.

\- Enhanced infrastructure visualization.

\- Production-ready secrets management.



\## 15. Conclusion



OpsPilot demonstrates the integration of application development and DevOps practices in a single project.



It brings together Docker, Kubernetes, Terraform, Helm, Prometheus, Grafana, Loki, GitHub Actions, and Trivy to demonstrate a practical DevOps workflow in a local development environment.



The project provides a foundation for further development into a more complete DevOps management and monitoring platform.



