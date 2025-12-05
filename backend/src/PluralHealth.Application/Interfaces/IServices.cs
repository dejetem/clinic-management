using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using PluralHealth.Application.DTOs;
using PluralHealth.Domain.Enums;

namespace PluralHealth.Application.Interfaces
{
    public interface IPatientService
    {
        Task<IEnumerable<PatientDto>> GetAllPatientsAsync();
        Task<PatientDto?> GetPatientByIdAsync(Guid id);
        Task<PatientDto> CreatePatientAsync(CreatePatientDto dto);
        Task<IEnumerable<PatientDto>> SearchPatientsAsync(string query);
    }

    public interface IAppointmentService
    {
        Task<PaginatedResult<AppointmentDto>> GetAppointmentsAsync(DateTime? date, string? clinic, int pageNumber = 1, int pageSize = 20, string sortOrder = "asc", string? searchQuery = null);
        Task<AppointmentDto> CreateAppointmentAsync(CreateAppointmentDto dto);
        Task UpdateAppointmentStatusAsync(Guid id, AppointmentStatus status);
    }

    public interface IInvoiceService
    {
        Task<InvoiceDto> CreateInvoiceAsync(CreateInvoiceDto dto);
        Task<InvoiceDto> UpdateInvoiceAsync(Guid id, CreateInvoiceDto dto);
        Task PayInvoiceAsync(Guid invoiceId);
        Task<InvoiceDto?> GetInvoiceByAppointmentIdAsync(Guid appointmentId);
    }
}
