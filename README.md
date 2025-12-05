# Plural Health

A comprehensive clinic management system for handling patient appointments, medical records, invoicing, and wallet-based payments. Built with modern technologies and industry-standard practices.

## Overview

Plural Health is a full-stack application designed for front desk staff to efficiently manage:
- Patient registration and records
- Appointment scheduling and tracking
- Invoice generation with itemized services
- Digital wallet-based payment processing
- Real-time status updates and notifications

## Architecture

### Backend (ASP.NET Core)
- **Clean Architecture** with clear separation of concerns
- **Domain Layer**: Business entities and rules
- **Application Layer**: Use cases and business logic
- **Infrastructure Layer**: Data access and external services
- **API Layer**: RESTful endpoints

### Frontend (React + TypeScript)
- **Component-based architecture**
- **TanStack Query** for server state management
- **Tailwind CSS** for styling
- **Type-safe** with TypeScript

### Database
- **PostgreSQL** for reliable data storage
- **Entity Framework Core** for ORM
- **Code-first migrations**

## Quick Start

### Prerequisites
- Docker & Docker Compose
- Node.js 20+ (for local frontend development)
- .NET 8.0 SDK (for local backend development)

### Run with Docker Compose

```bash
# Clone the repository
git clone <repository-url>
cd pluralhealth

# Start all services
docker-compose up --build
```

This will start:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **Swagger UI**: http://localhost:5000/swagger
- **PostgreSQL**: localhost:5432
- **pgAdmin**: http://localhost:5050

### Default Credentials

**pgAdmin**
- Email: admin@pluralhealth.com
- Password: password

**PostgreSQL**
- Username: postgres
- Password: password
- Database: pluralhealth


## Features

### Records Landing Screen
- View all appointments with filtering and search
- Filter by clinic and date (default: today)
- Search by patient name, code, or phone
- Pagination with 20 items per page
- Display patient info, appointment time, status, and wallet balance
- Sort by appointment time (ascending by default)

### Appointment Management
- Create new appointments with patient selection
- Choose clinic and appointment type
- Schedule date and time
- Track appointment status through workflow
- Update status via menu actions

### Invoice Creation
- Create itemized invoices for medical services
- Add multiple service items
- Apply discounts automatically
- Calculate totals in real-time
- Link to patient appointments

### Wallet-based Payments
- Process payments through patient digital wallets
- Deduct invoice amounts from wallet balance
- Real-time balance updates
- Payment confirmation and receipts

### Search & Filter
- Text search across patient records
- Filter by time window and clinic
- Real-time search results
- Efficient pagination

## UI/UX Features

- **Modern Design**: Clean, professional interface
- **Status Indicators**: Color-coded appointment statuses
- **Modal Workflows**: Intuitive multi-step processes
- **Real-time Updates**: Automatic data synchronization
- **Error Handling**: User-friendly error messages
- **Loading States**: Clear feedback during operations

## Security & Best Practices

- **Clean Code Architecture**: Maintainable and testable
- **Type Safety**: TypeScript throughout frontend
- **Input Validation**: Server and client-side validation
- **Error Logging**: Comprehensive logging system
- **CORS Configuration**: Secure cross-origin requests
- **Environment Variables**: Secure configuration management

## API Endpoints

### Patients
- `GET /api/patients` - List all patients
- `GET /api/patients/{id}` - Get patient details
- `POST /api/patients` - Create new patient

### Appointments
- `GET /api/appointments` - List appointments (with filters)
- `POST /api/appointments` - Create appointment
- `PATCH /api/appointments/{id}/status` - Update status

### Invoices
- `POST /api/invoices` - Create invoice
- `POST /api/invoices/{id}/pay` - Process payment

## 🛠️ Development

### Backend Development

```bash
cd backend
dotnet restore
dotnet run --project src/PluralHealth.API
```

See [backend/README.md](backend/README.md) for detailed instructions.

### Frontend Development

```bash
cd frontend
npm install
npm run dev
```

See [frontend/README.md](frontend/README.md) for detailed instructions.

## Testing

### Backend Tests
```bash
cd backend
dotnet test
```

### Frontend Tests
```bash
cd frontend
npm test
```

## Deployment

### Production Build

```bash
# Build backend
cd backend
dotnet publish -c Release

# Build frontend
cd frontend
npm run build
```

### Docker Production

```bash
docker-compose -f docker-compose.prod.yml up --build
```

## Configuration

### Environment Variables

**Backend** (`backend/src/PluralHealth.API/appsettings.json`):
```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Host=db;Database=pluralhealth;Username=postgres;Password=password"
  }
}
```

**Frontend** (`.env`):
```env
VITE_API_URL=http://localhost:5000/api
```

## Performance

- **Optimized Queries**: Efficient database queries
- **Caching**: TanStack Query automatic caching
- **Lazy Loading**: Code splitting for faster loads
- **Pagination**: Efficient data loading
- **Indexing**: Database indexes for common queries

## Troubleshooting

### Database Connection Issues
```bash
# Check PostgreSQL is running
docker ps | grep postgres

# View logs
docker-compose logs db
```

### API Not Responding
```bash
# Check backend logs
docker-compose logs backend

# Verify API is running
curl http://localhost:5000/api/patients
```

### Frontend Build Errors
```bash
# Clear cache and rebuild
cd frontend
rm -rf node_modules dist
npm install
npm run build
```

## Documentation

- [Backend README](backend/README.md) - Detailed backend documentation
- [Frontend README](frontend/README.md) - Detailed frontend documentation
- [API Documentation](http://localhost:5000/swagger) - Interactive API docs

## Contributing

1. Follow Clean Architecture principles
2. Write tests for new features
3. Follow TypeScript/C# best practices
4. Update documentation
5. Create pull requests for review



##  Acknowledgments

- ASP.NET Core team for excellent framework
- React team for powerful UI library
- Tailwind CSS for utility-first CSS
- TanStack for amazing data fetching library
- PostgreSQL for reliable database

