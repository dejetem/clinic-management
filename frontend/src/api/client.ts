import axios from 'axios';
import type { CreateInvoiceDto, Invoice } from '../types';

const api = axios.create({
    baseURL: 'http://localhost:5000/api', // Matches docker-compose backend port
    headers: {
        'Content-Type': 'application/json',
    },
});

// Define an 'invoices' object to group invoice-related API calls
export const invoices = {
    create: (data: CreateInvoiceDto) => api.post<Invoice>('/invoices', data),
    updateInvoice: (id: string, data: CreateInvoiceDto) => api.put<Invoice>(`/invoices/${id}`, data),
    pay: (id: string) => api.post<void>(`/invoices/${id}/pay`, {}),
};

export default api;
