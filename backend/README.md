# Plural Health - Backend API

A robust ASP.NET Core Web API for managing clinic appointments, patient records, invoices, and wallet-based payments. Built using Clean Architecture principles with Entity Framework Core and PostgreSQL.

##  Architecture

This project follows **Clean Architecture** with clear separation of concerns:

```
backend/
├── src/
│   ├── PluralHealth.Domain/          # Enterprise business rules
│   │   ├── Entities/                 # Domain entities
│   │   ├── Enums/                    # Domain enumerations
│   │   └── Common/                   # Base classes
│   │
│   ├── PluralHealth.Application/     # Application business rules
│   │   ├── DTOs/                     # Data Transfer Objects
│   │   ├── Interfaces/               # Service & Repository interfaces
│   │   ├── Services/                 # Business logic implementation
│   │   └── Common/                   # Shared application logic
│   │
│   ├── PluralHealth.Infrastructure/  # External concerns
│   │   ├── Persistence/              # EF Core DbContext
│   │   └── Repositories/             # Repository implementations
│   │
│   └── PluralHealth.API/             # Presentation layer
│       ├── Controllers/              # API endpoints
│       └── Program.cs                # Application entry point
│
└── Dockerfile                        # Docker configuration
```

## Features

- **Patient Management**: Create and search patients with unique patient codes
- **Appointment Scheduling**: Create and manage appointments with status tracking
- **Invoice Generation**: Create itemized invoices with automatic discount calculations
- **Wallet-based Payments**: Process payments through patient digital wallets
- **Clean Architecture**: Maintainable, testable, and scalable codebase
- **Entity Framework Core**: Code-first database approach with PostgreSQL
- **Swagger Documentation**: Interactive API documentation
- **CORS Enabled**: Ready for frontend integration

## Prerequisites

- .NET 8.0 SDK or later
- PostgreSQL 16+ (or use Docker)
- Docker & Docker Compose (optional, for containerized deployment)

## Local Development Setup

### 1. Database Setup

**Option A: Using Docker**
```bash
docker run --name pluralhealth-db -e POSTGRES_PASSWORD=password -e POSTGRES_DB=pluralhealth -p 5432:5432 -d postgres:16-alpine
```

**Option B: Local PostgreSQL**
- Install PostgreSQL
- Create a database named `pluralhealth`
- Update connection string in `appsettings.json`

### 2. Update Connection String

Edit `src/PluralHealth.API/appsettings.json`:
```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Host=localhost;Database=pluralhealth;Username=postgres;Password=password"
  }
}
```

### 3. Run the Application

```bash
cd backend
dotnet restore
dotnet run --project src/PluralHealth.API
```

The API will be available at:
- HTTP: `http://localhost:5000`
- Swagger UI: `http://localhost:5000/swagger`

## Docker Deployment

### Build and Run with Docker Compose

From the project root:

```bash
docker-compose up --build
```

This will start:
- **Backend API** on port 5000
- **PostgreSQL** on port 5432
- **pgAdmin** on port 5050 (admin@pluralhealth.com / password)
- **Frontend** on port 3000

### Individual Docker Build

```bash
cd backend
docker build -t pluralhealth-backend .
docker run -p 5000:8080 -e ConnectionStrings__DefaultConnection="Host=host.docker.internal;Database=pluralhealth;Username=postgres;Password=password" pluralhealth-backend
```

## API Endpoints

### Patients
- `GET /api/patients` - Get all patients (supports search query)
- `GET /api/patients/{id}` - Get patient by ID
- `POST /api/patients` - Create new patient

### Appointments
- `GET /api/appointments` - Get appointments (filter by date, clinic)
- `POST /api/appointments` - Create new appointment
- `PATCH /api/appointments/{id}/status` - Update appointment status

### Invoices
- `POST /api/invoices` - Create invoice
- `POST /api/invoices/{id}/pay` - Pay invoice via wallet

## Database Schema

### Key Entities

**Patient**
- Id, FirstName, LastName, PatientCode
- DateOfBirth, Gender, PhoneNumber
- One-to-One: Wallet
- One-to-Many: Appointments, Invoices

**Appointment**
- Id, PatientId, Clinic, Type, Date, Status

**Invoice**
- Id, PatientId, TotalAmount, Discount, Status
- One-to-Many: InvoiceItems

**Wallet**
- Id, PatientId, Balance, Currency

## 🔧 Configuration

### Environment Variables

- `ConnectionStrings__DefaultConnection`: PostgreSQL connection string
- `ASPNETCORE_URLS`: Listening URLs (default: http://+:8080)

### Application Settings

Edit `appsettings.json` for:
- Logging levels
- Connection strings
- CORS policies

## Testing

```bash
# Run all tests
dotnet test

# Run with coverage
dotnet test /p:CollectCoverage=true
```

##  Dependencies

- **Microsoft.EntityFrameworkCore** (8.0.0)
- **Npgsql.EntityFrameworkCore.PostgreSQL** (8.0.0)
- **Swashbuckle.AspNetCore** (6.4.0)

## Security Notes

- CORS is currently set to `AllowAll` for development
- Update CORS policy for production deployment
- Implement authentication/authorization as needed
- Use environment variables for sensitive data

## Status Codes

- `200 OK` - Successful request
- `201 Created` - Resource created successfully
- `204 No Content` - Successful update/delete
- `400 Bad Request` - Invalid request data
- `404 Not Found` - Resource not found
- `500 Internal Server Error` - Server error

## Sample Requests

### Create Patient
```bash
curl -X POST http://localhost:5000/api/patients \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "dateOfBirth": "1990-01-01",
    "gender": 0,
    "phoneNumber": "+2348012345678"
  }'
```

### Create Appointment
```bash
curl -X POST http://localhost:5000/api/appointments \
  -H "Content-Type: application/json" \
  -d '{
    "patientId": "patient-guid-here",
    "clinic": "Neurology",
    "type": "Walk-in",
    "date": "2025-12-05T10:00:00"
  }'
```

## Development

### Code Structure Guidelines

- **Domain Layer**: Pure business logic, no dependencies
- **Application Layer**: Use cases and business rules
- **Infrastructure Layer**: External dependencies (DB, APIs)
- **API Layer**: HTTP concerns only

### Adding New Features

1. Define entities in `Domain/Entities`
2. Create DTOs in `Application/DTOs`
3. Implement services in `Application/Services`
4. Add repositories in `Infrastructure/Repositories`
5. Create controllers in `API/Controllers`

