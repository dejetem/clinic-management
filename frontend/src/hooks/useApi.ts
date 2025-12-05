import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../api/client';
import {
    type Patient,
    type CreatePatientDto,
    type Appointment,
    type CreateAppointmentDto,
    type Invoice,
    type CreateInvoiceDto,
    type PaginatedResult,
    AppointmentStatus
} from '../types';

// Patients
export const usePatients = (search?: string) => {
    return useQuery({
        queryKey: ['patients', search],
        queryFn: async () => {
            const { data } = await api.get<Patient[]>(`/patients${search ? `?search=${search}` : ''}`);
            return data;
        }
    });
};

export const useCreatePatient = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async (newPatient: CreatePatientDto) => {
            const { data } = await api.post<Patient>('/patients', newPatient);
            return data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['patients'] });
        }
    });
};

// Appointments
export const useAppointments = (
    date?: Date,
    clinic?: string,
    pageNumber: number = 1,
    pageSize: number = 20,
    sortOrder: string = 'asc',
    searchQuery: string = ''
) => {
    return useQuery({
        queryKey: ['appointments', date, clinic, pageNumber, pageSize, sortOrder, searchQuery],
        queryFn: async () => {
            const params = new URLSearchParams();
            if (date) params.append('date', date.toISOString());
            if (clinic) params.append('clinic', clinic);
            params.append('pageNumber', pageNumber.toString());
            params.append('pageSize', pageSize.toString());
            params.append('sortOrder', sortOrder);
            if (searchQuery) params.append('searchQuery', searchQuery);

            const { data } = await api.get<PaginatedResult<Appointment>>(`/appointments?${params.toString()}`);
            return data;
        }
    });
};

export const useCreateAppointment = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async (newAppointment: CreateAppointmentDto) => {
            const { data } = await api.post<Appointment>('/appointments', newAppointment);
            return data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['appointments'] });
        }
    });
};

export const useUpdateAppointmentStatus = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async ({ id, status }: { id: string; status: AppointmentStatus }) => {
            await api.patch(`/appointments/${id}/status`, status);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['appointments'] });
        }
    });
};

// Invoices
export const useCreateInvoice = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async (newInvoice: CreateInvoiceDto) => {
            const { data } = await api.post<Invoice>('/invoices', newInvoice);
            return data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['appointments'] });
        }
    });
};

export const useUpdateInvoice = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async ({ id, data }: { id: string; data: CreateInvoiceDto }) => {
            const response = await api.put<Invoice>(`/invoices/${id}`, data);
            return response.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['appointments'] });
            queryClient.invalidateQueries({ queryKey: ['invoice'] });
        }
    });
};

export const usePayInvoice = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async (id: string) => {
            await api.post(`/invoices/${id}/pay`);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['patients'] }); // Update wallet balance
            queryClient.invalidateQueries({ queryKey: ['appointments'] }); // Refresh appointments
            queryClient.invalidateQueries({ queryKey: ['invoice'] });
        }
    });
};

export const useInvoiceByAppointment = (appointmentId: string) => {
    return useQuery({
        queryKey: ['invoice', appointmentId],
        queryFn: async () => {
            try {
                const { data } = await api.get<Invoice>(`/invoices/appointment/${appointmentId}`);
                return data;
            } catch (error: any) {
                if (error.response?.status === 404) return null;
                throw error;
            }
        },
        enabled: !!appointmentId
    });
};
