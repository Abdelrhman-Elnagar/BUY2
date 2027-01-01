# BUY2 – Workforce Management System

BUY2 is an internal **Human Resource Management System (HRMS)** designed to help organizations manage employees, daily operations, attendance, tasks, shifts, requests, and workforce performance through a centralized platform.

The system supports multiple work sites within a single company, providing role-based access and centralized management of workforce operations.

## Project Overview

BUY2 aims to streamline workforce management by bringing essential employee and administrative operations into one platform.

### Key Features

- **Employee Management:** Manage employee profiles, departments, job positions, and organizational structure.
- **Task Management:** Create, assign, track, and organize tasks and lists.
- **Attendance Management:** Track clock-in, clock-out, breaks, and working hours.
- **Shift Management:** Manage work shifts and employee schedules.
- **Requests & Approvals:** Handle leave, overtime, remote work, advance, and expense requests.
- **Payroll Management:** Manage payroll-related information, records, and reports.
- **Rewards & Recognition:** Manage employee points, rewards, recognitions, and transactions.
- **Notifications:** Keep employees informed about important updates and activities.
- **Reports & Analytics:** Provide insights into attendance, performance, and financial data.
- **Business Settings:** Configure sites, attendance policies, leave policies, payroll profiles, and permissions.

## User Roles

The system is designed around four primary access levels:

| Role | Responsibilities |
|---|---|
| Employee | Manage personal tasks, attendance, shifts, and requests. |
| Manager | Manage team activities, monitor performance, and review requests. |
| Admin / HR | Manage employees, business operations, settings, and reports. |
| Super Admin | Manage platform-level configurations and administration. |

Access is controlled through Role-Based Access Control (RBAC) and data-scope restrictions.

## System Architecture

BUY2 follows a **Modular Monolith Architecture**, keeping the backend in a single deployable application while organizing business capabilities into independent modules.

The project follows a Monorepo structure:

```text
BUY2/
├── frontend/
├── backend/
├── docs/
├── infrastructure/
├── .gitignore
└── README.md
```

### Frontend Architecture

The frontend follows a Feature-Based Architecture, organizing code around business features and shared resources.

### Backend Architecture

The backend follows Modular Monolith principles with Clean Architecture to separate business logic, application use cases, infrastructure, and presentation concerns.

## Technology Stack

### Frontend

| Technology | Purpose |
|---|---|
| Next.js | React Framework |
| TypeScript | Static Typing |
| Tailwind CSS | Styling |
| shadcn/ui | UI Components |
| TanStack Query | Server State Management |
| Zustand | Client State Management |
| React Hook Form | Form Management |
| Zod | Schema Validation |
| TanStack Table | Data Tables |
| Lucide React | Icons |

### Backend

| Technology | Purpose |
|---|---|
| ASP.NET Core Web API | Backend Framework |
| C# | Programming Language |
| Entity Framework Core | ORM |
| PostgreSQL | Relational Database |
| ASP.NET Core Identity | Identity Management |
| JWT | API Authentication |
| FluentValidation | Request Validation |
| SignalR | Real-time Communication |
| Hangfire | Background Jobs |
| Serilog | Structured Logging |

### Development & Infrastructure

| Technology | Purpose |
|---|---|
| Git & GitHub | Version Control |
| Docker | Containerization |
| Docker Compose | Local Environment |
| GitHub Actions | CI/CD |
| Redis | Caching |
| S3-Compatible Storage | File Storage |
| Swagger / OpenAPI | API Documentation |
| Playwright | End-to-End Testing |
| xUnit | Backend Testing |
| Vitest | Frontend Testing |

*The technology stack represents the current architectural decisions and proposed tools. Some optional services may be introduced when required.*

## Database Design

BUY2 uses PostgreSQL as its primary relational database.

The database is designed around the following core entities and domains:

- Organization & Sites
- Users & Employees
- Departments & Jobs
- Roles & Permissions
- Tasks & Lists
- Attendance & Shifts
- Requests & Approvals
- Payroll
- Rewards & Transactions
- Notifications
- Documents & Audit Logs

The system follows a single-company model with multiple work sites.

## API Design

The backend exposes RESTful APIs using JSON.

- API Base Path: `/api/v1`
- Authentication: Token-Based Authentication
- Authorization: RBAC + Data Scope
- API Documentation: Swagger / OpenAPI
- Date Format: ISO 8601

## Development Roadmap

The implementation is planned in the following stages:

1. Project Foundation & Authentication
2. Organization & Employee Management
3. Attendance & Shift Management
4. Tasks & Lists
5. Requests & Approval Workflows
6. Rewards & Recognition
7. Payroll & Reports
8. Supporting Modules
9. Testing & Deployment

## Project Scope

BUY2 is being developed incrementally, starting with the frontend application using mock data. The backend and database will be implemented in a later phase.

### Current Development Scope

- Build the user interface using Next.js and TypeScript.
- Implement reusable components and feature-based architecture.
- Develop application pages and user interactions.
- Use mock data to simulate API responses and business scenarios.
- Organize services and data access to support future backend integration.

### Future Development Scope

- Build the backend using ASP.NET Core Web API and C#.
- Implement PostgreSQL database and Entity Framework Core.
- Develop RESTful APIs based on the planned API contracts.
- Implement authentication, authorization, and business logic.
- Replace mock data services with real API integrations.


## Project Status

**Current Status:** Frontend Development – Mock Data Phase

The project is currently focused on frontend development. All data is simulated using mock data, with the frontend architecture designed to support future integration with the ASP.NET Core backend.

Backend development, database implementation, and API integration are planned for subsequent phases.

## Project Status

Current Status: Frontend Development – Mock Data Phase

The project is currently focused on frontend development. All data is simulated using mock data, with the frontend architecture designed to support future integration with the ASP.NET Core backend.

Backend development, database implementation, and API integration are planned for subsequent phases.