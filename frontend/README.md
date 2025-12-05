# Plural Health - Frontend

A modern, React application for managing clinic appointments, patient records, and billing. Built with React, TypeScript, Tailwind CSS, and TanStack Query.

## Features

- **Appointment Management**: View, create, and track patient appointments
- **Invoice Creation**: Generate itemized invoices with automatic calculations
- **Wallet Payments**: Process payments through patient digital wallets
- **Advanced Search**: Search patients by name, code, or phone number
- **Clinic Filtering**: Filter appointments by clinic and date
- **Real-time Updates**: Automatic data synchronization with TanStack Query
- **Modern UI**: Beautiful, design with Tailwind CSS
- **Accessible**: WCAG compliant components

## Tech Stack

- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool & dev server
- **Tailwind CSS** - Utility-first CSS framework
- **TanStack Query** - Data fetching & caching
- **Axios** - HTTP client
- **Zustand** - State management (if needed)
- **date-fns** - Date manipulation
- **Lucide React** - Icon library

## Prerequisites

- Node.js 20+ and npm
- Backend API running (see backend README)

## Quick Start

### 1. Install Dependencies

```bash
cd frontend
npm install
```

### 2. Configure API Endpoint

Edit `src/api/client.ts` to point to your backend:

```typescript
const api = axios.create({
  baseURL: 'http://localhost:5000/api', // Update if needed
});
```

### 3. Run Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## Project Structure

```
frontend/
├── src/
│   ├── api/                    # API client configuration
│   │   └── client.ts           # Axios instance
│   │
│   ├── components/             # Reusable components
│   │   ├── ui/                 # Base UI components
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Modal.tsx
│   │   │   └── StatusBadge.tsx
│   │   ├── layout/             # Layout components
│   │   │   ├── Header.tsx
│   │   │   └── Layout.tsx
│   │   └── modals/             # Feature modals
│   │       ├── CreateAppointmentModal.tsx
│   │       ├── CreateInvoiceModal.tsx
│   │       └── PayInvoiceModal.tsx
│   │
│   ├── hooks/                  # Custom React hooks
│   │   └── useApi.ts           # TanStack Query hooks
│   │
│   ├── lib/                    # Utility functions
│   │   └── utils.ts            # Helper functions
│   │
│   ├── pages/                  # Page components
│   │   └── RecordsPage.tsx     # Main appointments page
│   │
│   ├── types/                  # TypeScript types
│   │   └── index.ts            # Shared type definitions
│   │
│   ├── App.tsx                 # Root component
│   ├── main.tsx                # Application entry point
│   └── index.css               # Global styles
│
├── public/                     # Static assets
├── index.html                  # HTML template
├── tailwind.config.js          # Tailwind configuration
├── vite.config.ts              # Vite configuration
└── package.json                # Dependencies
```

## Design System

### Colors

```javascript
// Primary Colors
primary: '#2E2B5F'        // Deep blue/purple
primary-light: '#4B4880'
primary-dark: '#1A1836'

// Status Colors
Processing: Yellow (#FEF3C7 / #D97706)
Not Arrived: Red (#FEE2E2 / #DC2626)
Awaiting Vitals: Indigo (#E0E7FF / #4F46E5)
Awaiting Doctor: Blue (#DBEAFE / #2563EB)
Admitted to Ward: Orange (#FFEDD5 / #EA580C)
Transferred to A&E: Purple (#F3E8FF / #9333EA)
Seen Doctor: Green (#D1FAE5 / #059669)
```

### Typography

- **Font Family**: Inter (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700

## Key Components

### UI Components

**Button**
```tsx
<Button variant="primary" size="md" onClick={handleClick}>
  Click me
</Button>
```

**Input**
```tsx
<Input
  label="Patient Name"
  type="text"
  value={name}
  onChange={(e) => setName(e.target.value)}
  error={errors.name}
/>
```

**Modal**
```tsx
<Modal isOpen={isOpen} onClose={onClose} title="Create Appointment" size="lg">
  {/* Modal content */}
</Modal>
```

### API Hooks

```tsx
// Fetch appointments
const { data: appointments, isLoading } = useAppointments(date, clinic);

// Create appointment
const createAppointment = useCreateAppointment();
await createAppointment.mutateAsync(appointmentData);

// Update status
const updateStatus = useUpdateAppointmentStatus();
await updateStatus.mutateAsync({ id, status });
```

## Available Scripts

```bash
# Development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

## Docker Deployment

### Build Docker Image

```bash
docker build -t pluralhealth-frontend .
```

### Run Container

```bash
docker run -p 3000:80 pluralhealth-frontend
```

### Docker Compose

From project root:
```bash
docker-compose up frontend
```

## Configuration

### Environment Variables

Create `.env` file:

```env
VITE_API_URL=http://localhost:5000/api
```

Update `src/api/client.ts`:

```typescript
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
});
```

### Tailwind Configuration

Customize `tailwind.config.js` for:
- Custom colors
- Typography
- Spacing
- Breakpoints

## Features Walkthrough

### 1. View Appointments

- **Records Landing Screen** displays all appointments
- Filter by clinic and date
- Search by patient name, code, or phone
- Pagination with 20 items per page
- Real-time status updates

### 2. Create Appointment

1. Click "Create appointment" button
2. Search and select patient
3. Choose clinic and appointment type
4. Select date and time
5. Submit to create

### 3. Create Invoice

1. Click menu (3 dot) on appointment row
2. Select "Create invoice"
3. Add service items with costs
4. Apply discount if needed
5. Review total and submit

### 4. Pay Invoice

1. After creating invoice, payment modal appears
2. Review amount and patient details
3. Confirm payment (deducted from wallet)
4. Success confirmation

### 5. Update Status

1. Click menu (3 dot) on appointment row
2. Select "Move to Awaiting Vitals"
3. Status updates automatically


## Performance Optimization

- **Code Splitting**: Automatic with Vite
- **Lazy Loading**: React.lazy for routes
- **Image Optimization**: WebP format
- **Caching**: TanStack Query automatic caching
- **Bundle Size**: Tree-shaking with Vite


## ♿ Accessibility

- Semantic HTML elements
- ARIA labels and roles
- Keyboard navigation support
- Focus management
- Screen reader friendly

## Security Best Practices

- Input validation
- XSS protection
- CSRF tokens (if needed)
- Secure API communication
- Environment variable usage

## 🐛 Common Issues

### API Connection Failed

```bash
# Check backend is running
curl http://localhost:5000/api/patients

# Update API URL in src/api/client.ts
```

### Build Errors

```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Tailwind Not Working

```bash
# Ensure PostCSS and Tailwind are installed
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

## Additional Resources

- [React Documentation](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [TanStack Query](https://tanstack.com/query)
- [Vite Guide](https://vitejs.dev/guide/)

## License

This project is part of the Plural Health system.

