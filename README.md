# FinTrack 💰

> A complete platform for personal finance management and financial education

FinTrack is a modern web application for expense tracking, wallet management, financial analysis and financial education. Built on a microservices architecture, it offers a complete experience for managing and learning about personal finances.

![Status](https://img.shields.io/badge/status-in%20development-yellow)
![License](https://img.shields.io/badge/license-MIT-blue)

## 📋 Table of Contents

- [Features](#-features)
- [Architecture](#️-architecture)
- [Technologies](#️-technologies)
- [Project Structure](#-project-structure)
- [Prerequisites](#-prerequisites)
- [Installation](#-installation)
- [Running the Project](#-running-the-project)
- [Documentation](#-documentation)
- [CI/CD and Deployment](#-cicd-and-deployment)
- [Roadmap](#️-roadmap)
- [Contributing](#-contributing)
- [License](#-license)

## ✨ Features

### Financial Management
- 📊 **Expense Tracking**: Detailed records of income and expenses with categorization
- 💳 **Wallet Management**: Multiple wallets with different types and currencies
- 📈 **Analytics Dashboard**: Income, expense and balance KPIs compared with the previous period
- 🏷️ **Categorization**: Organize transactions into customizable categories

### Financial Education
- 🎓 **Online Courses**: Course catalog with categories, levels and instructors
- 📚 **Modules and Lessons**: Hierarchical structure for educational content, with video upload to S3 and delivery through CloudFront signed URLs
- ✅ **Progress Tracking**: Track completion of courses and lessons
- 🎯 **Learning Plans** *(planned)*: The data model exists; endpoints and UI are not implemented yet

### Infrastructure
- 🔐 **Authentication**: Keycloak (OpenID Connect) with `keycloak-js` on the frontend
- 🔒 **Role-Based Authorization**: `user`, `manager` and `admin` roles, enforced on the backend with `[Authorize]` and on the frontend with Refine's access control provider
- ☁️ **AWS**: API Gateway with JWT authorizer, RDS, S3 + CloudFront, Route53 + ACM
- 🐳 **Containerized**: Dockerfiles for every service and Docker Compose files for running the stack

## 🏗️ Architecture

FinTrack uses a microservices architecture with the following components:

```
┌─────────────────┐
│   Frontend      │  React + Refine + TypeScript
│   (fintrackui)  │
└────────┬────────┘
         │  Bearer token (Keycloak)
         ▼
┌─────────────────┐
│  API Gateway    │  AWS API Gateway + JWT Authorizer
└────────┬────────┘
         │  X-User-Id / X-User-Roles headers
    ┌────┴────┬─────────────┬─────────────┐
    ▼         ▼             ▼             ▼
┌─────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐
│Expenses │ │Education │ │Analytics │ │ Identity │
│ Service │ │ Service  │ │ Service  │ │ Keycloak │
└────┬────┘ └────┬─────┘ └────┬─────┘ └────┬─────┘
     │           │             │             │
     └───────────┴─────────────┴─────────────┘
                         │
                         ▼
              ┌──────────────────┐
              │   PostgreSQL     │
              │   (RDS/ECS)      │
              └──────────────────┘
```

The services do not validate JWTs themselves. Authentication happens at the API Gateway, which forwards the user's identity in the `X-User-Id` and `X-User-Roles` headers; each service turns these headers into a `ClaimsPrincipal` in `ApiGatewayUserContextMiddleware`. Endpoints marked `[AllowAnonymous]` (such as `/health`) skip this check.

### Backend Projects (`fintrackdotnet`)

- **FinTrack.Expenses**: Expenses, wallets and expense categories (REST API)
- **FinTrack.Education**: Courses, course categories, modules, lessons and progress (REST API)
- **FinTrack.Analytics**: Dashboard summary and KPIs (REST API, queries PostgreSQL directly with Dapper)
- **FinTrack.Database**: Data access layer: `FintrackDbContext`, EF Core configurations, migrations and repositories
- **FinTrack.Model**: Shared entities, enums and DTOs
- **FinTrack.Infrastructure**: Shared services, such as S3 storage and CloudFront signed URLs

### Open Finance Mock (`openfinancedotnet`)

- **OpenFinance.API**: A mock Open Finance API (financial organizations, customers and accounts) with in-memory data, used to develop the future Open Finance integration
- **OpenFinance.Model**: Entities, DTOs and AutoMapper profiles for the mock API

## 🛠️ Technologies

### Frontend
- **React 19** - UI library
- **TypeScript** - Static typing
- **Refine 5** - Framework for B2B/admin applications
- **Ant Design 5** and **@ant-design/plots** - UI components and charts
- **keycloak-js** - Authentication
- **Vite 6** - Build tool
- **React Router 7** - Routing

### Backend
- **.NET 8** - Application framework
- **ASP.NET Core** - Web API
- **Entity Framework Core 9** (Npgsql) - ORM for Expenses and Education
- **Dapper** - SQL queries in Analytics
- **AutoMapper** - DTO mapping
- **PostgreSQL** - Database
- **Swashbuckle (Swagger/OpenAPI)** - API documentation
- **AWS SDK** - S3 and CloudFront

### Infrastructure
- **Docker** and **Docker Compose** - Containerization and local orchestration
- **Keycloak 26** - Identity management
- **GitHub Actions** - Build and push of Docker images
- **AWS ECS/EKS** - Production orchestration
- **AWS RDS** - Managed database
- **AWS API Gateway** - API gateway with JWT authorizer
- **AWS S3 + CloudFront** - Course video storage and delivery
- **AWS Route53 + ACM** - DNS and SSL certificates

## 📁 Project Structure

```
fintrack/
├── .github/
│   ├── workflows/build-and-deploy.yml   # CI: build and push Docker images
│   └── docs/                            # Pipeline and deployment guides
├── assets/                              # Static assets (logo)
├── docs/
│   └── cloud-resources.drawio           # AWS architecture diagram
├── dockerfiles/                         # Dockerfiles used by CI (build context = repo root)
├── scripts/                             # deploy.sh, rollback.sh, setup-ec2.sh
├── docker-compose-full.yml              # Full stack: Postgres, services, OpenFinance, Keycloak
├── docker-compose-prod.yml              # Production stack (pulls images from a registry)
├── resources/fintrack-projects/
│   ├── fintrackdotnet/                  # .NET backend (FinTrack.sln)
│   │   ├── FinTrack.Expenses/           # Expenses microservice
│   │   ├── FinTrack.Education/          # Education microservice
│   │   ├── FinTrack.Analytics/          # Analytics microservice
│   │   ├── FinTrack.Database/           # DbContext, migrations, repositories
│   │   ├── FinTrack.Model/              # Entities, enums and DTOs
│   │   └── FinTrack.Infrastructure/     # Shared services (S3/CloudFront)
│   ├── openfinancedotnet/               # Mock Open Finance API (openfinancedotnet.sln)
│   ├── fintrackui/                      # React frontend
│   │   └── src/
│   │       ├── components/              # React components
│   │       ├── pages/                   # Dashboard, expenses, wallets, courses...
│   │       ├── providers/               # Auth, access control and REST data providers
│   │       └── routes/                  # Resources and route configuration
│   └── fintrackidentity/                # Keycloak docker-compose
├── LICENSE
└── README.md
```

## 📦 Prerequisites

- **.NET SDK 8** - [Download](https://dotnet.microsoft.com/download)
- **dotnet-ef** (to apply migrations) - `dotnet tool install --global dotnet-ef`
- **Node.js 18+** and npm - [Download](https://nodejs.org/)
- **Docker** and **Docker Compose** - [Download](https://www.docker.com/get-started)
- **Git** - [Download](https://git-scm.com/)

## 🚀 Installation

### 1. Clone the repository

```bash
git clone https://github.com/<your-user>/fintrack.git
cd fintrack
```

### 2. Start the database

Start PostgreSQL from the full compose file (it listens on port **5432**):

```bash
docker compose -f docker-compose-full.yml up -d postgres
```

### 3. Configure the connection string

All services read the `FintrackDb` connection string. The value in `FinTrack.Expenses/appsettings.Development.json` points to port **5433**; if you use the Postgres container above, change it to **5432** or override it with an environment variable:

```bash
export ConnectionStrings__FintrackDb="Host=localhost;Port=5432;Database=fintrackDb;Username=fintrack;Password=fintrack"
```

The Education and Analytics services need the same connection string. Education also needs the `AWS:Storage` section (`BucketName`, `CloudFrontDomain`, `CloudFrontKeyPairId`, `CloudFrontPrivateKeyPath`) for video uploads.

### 4. Apply the migrations

Migrations live in `FinTrack.Database` and are not applied automatically on startup:

```bash
cd resources/fintrack-projects/fintrackdotnet
dotnet ef database update --project FinTrack.Database --startup-project FinTrack.Expenses
```

## 💻 Running the Project

### Backend (Microservices)

All three services are configured to use port **5166** in their `launchSettings.json`, so pass a different URL to each one when running them together:

```bash
cd resources/fintrack-projects/fintrackdotnet

dotnet run --project FinTrack.Expenses  --urls http://localhost:5001
dotnet run --project FinTrack.Education --urls http://localhost:5002
dotnet run --project FinTrack.Analytics --urls http://localhost:5003
```

Every request must include the `X-User-Id` header (and `X-User-Roles` for role-protected endpoints), which the API Gateway normally adds. When calling a service directly, send these headers yourself.

### Full stack with Docker Compose

`docker-compose-full.yml` runs Postgres, the Expenses and Education services, the OpenFinance mock API and Keycloak, using images published to Docker Hub:

```bash
docker compose -f docker-compose-full.yml up -d
```

| Service           | Port |
|-------------------|------|
| PostgreSQL        | 5432 |
| Expenses          | 8001 |
| Education         | 8002 |
| OpenFinance API   | 8003 |
| Keycloak          | 8080 |
| Keycloak Postgres | 5433 |

The images are pulled from `${DOCKER_REGISTRY}/${DOCKER_USERNAME}`; set these variables to use your own. The Analytics service is not included in the compose files yet.

### Frontend

```bash
cd resources/fintrack-projects/fintrackui
npm install
npm run dev
```

The frontend will be available at `http://localhost:5173`.

The API URL and Keycloak settings are currently hardcoded and point to the deployed AWS environment:
- API URL: `src/App.tsx` (`dataProvider(...)`)
- Keycloak URL, realm (`FinTrack Auth`) and client (`frontend-client`): `src/providers/auth-provider/utils/keycloak.ts`

Change these values to run against a local backend or Keycloak.

### Keycloak (Authentication)

To run only Keycloak:

```bash
cd resources/fintrack-projects/fintrackidentity
docker compose up -d
```

Open the Keycloak console at `http://localhost:8080` (default credentials `admin` / `admin`).

## 📚 Documentation

### API Documentation

Each service exposes Swagger UI at `/swagger` when running in the Development environment (for example `http://localhost:5001/swagger` with the commands above), and a health check at `/health`.

### Main Entities

- **Expense**: A financial transaction (expenses are stored as negative amounts)
- **ExpenseCategory**: Transaction category, with an operation type (income or expense)
- **Wallet**: Wallet/bank account with a type and currency
- **Course**, **CourseCategory**, **CourseTag**: Financial education course and its classification
- **CourseModule** and **CourseLesson**: Course content
- **CourseProgress** and **CourseLessonProgress**: User's progress in courses and lessons
- **CourseLearningPlan**: Learning plan (model only)

## 🔁 CI/CD and Deployment

- `.github/workflows/build-and-deploy.yml` builds Docker images for `fintrack-expenses`, `fintrack-education` and `openfinance-api` on pushes and pull requests, and pushes them to Docker Hub only from `main` and `develop`.
- `scripts/` contains helper scripts to set up an EC2 host, deploy with `docker-compose-prod.yml`, and roll back.
- See `.github/docs/` for the pipeline and deployment guides.

## 🗺️ Roadmap

### ✅ Phase 1 - Local Environment
- [x] Create initial repository structure
- [x] Configure docker-compose.yml
- [ ] Create central .env file

### 🔄 Phase 2 - Authentication
- [x] Add Keycloak to docker-compose.yml
- [x] Create the Keycloak realm
- [x] Create `frontend-client` and `gateway-client` clients
- [x] Create basic roles (user, manager, admin)
- [ ] Add Google Identity Provider
- [ ] Email integration (AWS SES)

### 🔄 Phase 3 - Backend
- [x] Create microservice template
- [x] Access control with [Authorize]
- [x] Create a Dockerfile for each service
- [x] Create migrations and seeds
- [x] Connect microservices to the database
- [x] Add Swagger and health checks
- [ ] Add Serilog
- [x] Feature: main dashboard (Analytics service)
- [ ] Feature: user management
- [ ] Feature: learning plans
- [ ] Feature: data/report export
- [ ] Feature: Open Finance integration (mock API started)
- [ ] Feature: investments integration + dashboard

### 🔄 Phase 4 - Frontend
- [x] Create Refine app
- [x] Configure Keycloak provider
- [x] Implement login/logout
- [x] Test backend integration
- [x] Create dashboard
- [ ] Move API and Keycloak URLs to environment variables
- [ ] Implement preferences screen

### ✅ Phase 5 - AWS Infrastructure
- [x] Provision VPC and subnets
- [x] Create RDS Postgres
- [x] Create ECS/EKS cluster
- [x] Create public API Gateway
- [x] Deploy Keycloak on ECS
- [x] Configure HTTPS domain (Route53 + ACM)
- [ ] Draw diagrams

### 🔄 Phase 6 - CI/CD
- [x] Configure GitHub Actions
- [x] Create build and push workflow (Docker Hub)
- [ ] Push images to ECR
- [ ] Configure automatic deployment to ECS

### 📋 Phase 7 - Observability
- [ ] Add centralized logging
- [x] Add health endpoints
- [ ] Add monitoring
- [ ] Implement tracing with OpenTelemetry
- [ ] Review CORS and token expiration

### 📋 Phase 8 - Go-Live
- [x] Register domain
- [x] Configure ACM + Route53
- [ ] Update Keycloak with public URLs
- [ ] Test the full flow
- [ ] Run smoke tests and collect initial metrics

### 📋 Phase 9 - LangChain Integration
- [ ] Implement Q&A
- [ ] Implement actions via REST API (MCP?)

## 🤝 Contributing

Contributions are welcome! Please:

1. Fork the project
2. Create a branch for your feature (`git checkout -b feature/MyFeature`)
3. Commit your changes (`git commit -m 'Add MyFeature'`)
4. Push to the branch (`git push origin feature/MyFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

## 👥 Author

Built with 💚 by the FinTrack team

---

⭐ If you found this project useful, consider giving it a star!
