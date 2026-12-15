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
- [Roadmap](#️-roadmap)
- [Contributing](#-contributing)
- [License](#-license)

## ✨ Features

### Financial Management
- 📊 **Expense Tracking**: Detailed spending records with categorization
- 💳 **Wallet Management**: Multiple wallets with different types and currencies
- 📈 **Analytics Dashboard**: Visualization of KPIs and financial metrics
- 🏷️ **Categorization**: Organize expenses into customizable categories

### Financial Education
- 🎓 **Online Courses**: A complete course system on personal finance
- 📚 **Modules and Lessons**: Hierarchical structure for educational content
- ✅ **Progress Tracking**: Track completion of courses and lessons
- 🎯 **Learning Plans**: Personalized study paths

### Infrastructure
- 🔐 **Secure Authentication**: Keycloak integration with social login (Google)
- 🔒 **Role-Based Authorization**: Permission system (user, manager, admin)
- ☁️ **Cloud-Ready**: Prepared for AWS deployment with ECS/EKS
- 🐳 **Containerized**: Docker and Docker Compose for local development

## 🏗️ Architecture

FinTrack uses a microservices architecture with the following components:

```
┌─────────────────┐
│   Frontend      │  React + Refine + TypeScript
│   (fintrackui)  │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  API Gateway    │  AWS API Gateway + JWT Authorizer
└────────┬────────┘
         │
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

### Backend Microservices

- **FinTrack.Expenses**: Management of expenses, wallets and categories
- **FinTrack.Education**: Course system and learning progress
- **FinTrack.Analytics**: Dashboard and financial KPI analysis
- **FinTrack.Database**: Data access layer (Entity Framework Core)
- **FinTrack.Model**: Shared entities and DTOs
- **FinTrack.Infrastructure**: Shared services and utilities

## 🛠️ Technologies

### Frontend
- **React 19** - UI library
- **TypeScript** - Static typing
- **Refine** - Framework for B2B/admin applications
- **Ant Design** - UI components
- **Keycloak.js** - Authentication
- **Vite** - Build tool
- **React Router** - Routing

### Backend
- **.NET 7+** - Application framework
- **ASP.NET Core** - Web API
- **Entity Framework Core** - ORM
- **PostgreSQL** - Database
- **Keycloak** - Identity management
- **Swagger/OpenAPI** - API documentation

### Infrastructure
- **Docker** - Containerization
- **Docker Compose** - Local orchestration
- **AWS ECS/EKS** - Production orchestration
- **AWS RDS** - Managed database
- **AWS API Gateway** - API gateway
- **AWS S3** - Object storage
- **AWS Route53 + ACM** - DNS and SSL certificates

## 📁 Project Structure

```
fintrack/
├── assets/                          # Static assets
│   └── logo-neon.png
├── docs/                            # Documentation
│   └── cloud-resources.drawio
├── resources/
│   ├── fintrack-projects/
│   │   ├── fintrackdotnet/          # .NET backend
│   │   │   ├── FinTrack.Expenses/   # Expenses microservice
│   │   │   ├── FinTrack.Education/  # Education microservice
│   │   │   ├── FinTrack.Analytics/  # Analytics microservice
│   │   │   ├── FinTrack.Database/   # Data layer
│   │   │   ├── FinTrack.Model/      # Entities and DTOs
│   │   │   ├── FinTrack.Infrastructure/ # Utilities
│   │   │   └── docker-compose/      # Docker Compose
│   │   ├── fintrackui/              # React frontend
│   │   │   ├── src/
│   │   │   │   ├── components/      # React components
│   │   │   │   ├── pages/           # Pages
│   │   │   │   ├── providers/       # Providers (auth, data)
│   │   │   │   └── routes/          # Route configuration
│   │   │   └── package.json
│   │   └── fintrackidentity/        # Keycloak configuration
│   │       └── docker-compose.yml
│   └── ...
├── LICENSE
└── README.md
```

## 📦 Prerequisites

Before you start, make sure you have installed:

- **.NET SDK 7+** - [Download](https://dotnet.microsoft.com/download)
- **Node.js 18+** and npm - [Download](https://nodejs.org/)
- **Docker** and **Docker Compose** - [Download](https://www.docker.com/get-started)
- **PostgreSQL 15+** (optional, Docker can be used instead)
- **Git** - [Download](https://git-scm.com/)

## 🚀 Installation

### 1. Clone the repository

```bash
git clone https://github.com/seu-usuario/fintrack.git
cd fintrack
```

### 2. Set up the database

Start PostgreSQL using Docker Compose:

```bash
cd resources/fintrack-projects/fintrackdotnet/docker-compose
docker-compose up -d postgres
```

### 3. Configure environment variables

Create `.env` files or set the required variables:

**Backend** (`FinTrack.*/appsettings.Development.json`):
```json
{
  "ConnectionStrings": {
    "FintrackDb": "Host=localhost;Port=5433;Database=fintrackDb;Username=fintrack;Password=fintrack"
  }
}
```

**Frontend**: Configure the API and Keycloak URLs as needed.

## 💻 Running the Project

### Backend (Microservices)

To run each microservice:

```bash
# Expenses Service
cd resources/fintrack-projects/fintrackdotnet/FinTrack.Expenses
dotnet run

# Education Service
cd resources/fintrack-projects/fintrackdotnet/FinTrack.Education
dotnet run

# Analytics Service
cd resources/fintrack-projects/fintrackdotnet/FinTrack.Analytics
dotnet run
```

Or run them all via Docker Compose (once configured).

### Frontend

```bash
cd resources/fintrack-projects/fintrackui
npm install
npm run dev
```

The frontend will be available at `http://localhost:5173` (Vite's default port).

### Keycloak (Authentication)

```bash
cd resources/fintrack-projects/fintrackidentity
docker-compose up -d
```

Open the Keycloak console at `http://localhost:8080`.

## 📚 Documentation

### API Documentation

Each microservice exposes Swagger documentation when running in Development mode:
- Expenses: `http://localhost:5001/swagger`
- Education: `http://localhost:5002/swagger`
- Analytics: `http://localhost:5003/swagger`

### Main Entities

- **Expense**: A financial expense
- **Wallet**: Wallet/bank account
- **ExpenseCategory**: Expense category
- **Course**: Financial education course
- **CourseModule**: Course module
- **CourseLesson**: Module lesson
- **CourseProgress**: User's progress in a course

## 🗺️ Roadmap

### ✅ Phase 1 - Local Environment
- [x] Create initial repository structure
- [x] Configure docker-compose.yml
- [ ] Create central .env file

### 🔄 Phase 2 - Authentication
- [x] Add Keycloak to docker-compose.yml
- [x] Create `fintrack` realm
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
- [ ] Add Serilog, Swagger and health checks
- [ ] Feature: user management
- [ ] Feature: main dashboard
- [ ] Feature: data/report export
- [ ] Feature: Open Finance integration (scraping job)
- [ ] Feature: investments integration + dashboard

### 🔄 Phase 4 - Frontend
- [x] Create Refine app
- [x] Configure Keycloak provider
- [x] Implement login/logout
- [x] Test backend integration
- [ ] Create dashboard
- [ ] Implement preferences screen

### ✅ Phase 5 - AWS Infrastructure
- [x] Provision VPC and subnets
- [x] Create RDS Postgres
- [x] Create ECS/EKS cluster
- [x] Create public API Gateway
- [x] Deploy Keycloak on ECS
- [x] Configure HTTPS domain (Route53 + ACM)
- [ ] Draw diagrams

### 📋 Phase 6 - CI/CD
- [ ] Configure GitHub Actions / GitLab CI
- [ ] Create build and push-to-ECR workflow
- [ ] Configure automatic deployment to ECS

### 📋 Phase 7 - Observability
- [ ] Add centralized logging
- [ ] Add health endpoints and monitoring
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
