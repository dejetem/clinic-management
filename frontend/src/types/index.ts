export const Gender = {
    Male: 0,
    Female: 1,
    Other: 2
} as const;

export type Gender = typeof Gender[keyof typeof Gender];

export const AppointmentStatus = {
    Processing: 0,
    NotArrived: 1,
    AwaitingVitals: 2,
    AwaitingDoctor: 3,
    AdmittedToWard: 4,
    TransferredToAE: 5,
    SeenDoctor: 6,
    Cancelled: 7,
    Completed: 8
} as const;

export type AppointmentStatus = typeof AppointmentStatus[keyof typeof AppointmentStatus];

export const InvoiceStatus = {
    Draft: 0,
    Issued: 1,
    Paid: 2,
    Cancelled: 3
} as const;

export type InvoiceStatus = typeof InvoiceStatus[keyof typeof InvoiceStatus];

export interface Patient {
    id: string;
    firstName: string;
    lastName: string;
    patientCode: string;
    phoneNumber: string;
    dateOfBirth: string;
    gender: Gender;
    photoUrl?: string;
    walletBalance: number;
    currency: string;
}

export interface CreatePatientDto {
    firstName: string;
    lastName: string;
    middleName?: string;
    dateOfBirth: string;
    gender: Gender;
    phoneNumber: string;
    photoUrl?: string;
}

export interface Appointment {
    id: string;
    patientId: string;
    patientName: string;
    patientCode: string;
    clinic: string;
    type: string;
    date: string;
    status: AppointmentStatus;
    gender: Gender;
    dateOfBirth: string;
    walletBalance: number;
    currency: string;
}

export interface CreateAppointmentDto {
    patientId: string;
    clinic: string;
    type: string;
    date: string;
}

export interface PaginatedResult<T> {
    items: T[];
    totalCount: number;
    pageNumber: number;
    pageSize: number;
}

export interface InvoiceItem {
    serviceName: string;
    cost: number;
}

export interface Invoice {
    id: string;
    patientId: string;
    appointmentId: string;
    patientName: string;
    totalAmount: number;
    discount: number;
    status: InvoiceStatus;
    items: InvoiceItem[];
}

export interface CreateInvoiceDto {
    appointmentId: string;
    items: InvoiceItem[];
    discount: number;
}
