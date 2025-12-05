using System;
using PluralHealth.Domain.Enums;

namespace PluralHealth.Application.DTOs
{
    public record PatientDto(Guid Id, string FirstName, string LastName, string PatientCode, string PhoneNumber, DateTime DateOfBirth, Gender Gender, string? PhotoUrl, decimal WalletBalance, string Currency);
    public record CreatePatientDto(string FirstName, string LastName, string? MiddleName, DateTime DateOfBirth, Gender Gender, string PhoneNumber, string? PhotoUrl);

    public record PaginatedResult<T>(List<T> Items, int TotalCount, int PageNumber, int PageSize);

    public record AppointmentDto(Guid Id, Guid PatientId, string PatientName, string PatientCode, string Clinic, string Type, DateTime Date, AppointmentStatus Status, Gender Gender, DateTime DateOfBirth, decimal WalletBalance, string Currency);
    public record CreateAppointmentDto(Guid PatientId, string Clinic, string Type, DateTime Date);

    public record InvoiceDto(Guid Id, Guid PatientId, Guid AppointmentId, string PatientName, decimal TotalAmount, decimal Discount, InvoiceStatus Status, List<InvoiceItemDto> Items);
    public record CreateInvoiceDto(Guid AppointmentId, List<CreateInvoiceItemDto> Items, decimal Discount);
    
    public record InvoiceItemDto(string ServiceName, decimal Cost);
    public record CreateInvoiceItemDto(string ServiceName, decimal Cost);
}
