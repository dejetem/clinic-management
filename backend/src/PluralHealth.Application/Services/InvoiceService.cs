using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using PluralHealth.Application.DTOs;
using PluralHealth.Application.Interfaces;
using PluralHealth.Domain.Entities;
using PluralHealth.Domain.Enums;

namespace PluralHealth.Application.Services
{
    public class InvoiceService : IInvoiceService
    {
        private readonly IInvoiceRepository _invoiceRepository;
        private readonly IWalletRepository _walletRepository;
        private readonly IPatientRepository _patientRepository;
        private readonly IAppointmentRepository _appointmentRepository;

        public InvoiceService(
            IInvoiceRepository invoiceRepository, 
            IWalletRepository walletRepository, 
            IPatientRepository patientRepository,
            IAppointmentRepository appointmentRepository)
        {
            _invoiceRepository = invoiceRepository;
            _walletRepository = walletRepository;
            _patientRepository = patientRepository;
            _appointmentRepository = appointmentRepository;
        }

        public async Task<InvoiceDto> CreateInvoiceAsync(CreateInvoiceDto dto)
        {
            // Get appointment to extract patient information
            var appointment = await _appointmentRepository.GetByIdAsync(dto.AppointmentId);
            if (appointment == null) throw new Exception("Appointment not found");

            // Check if invoice already exists for this appointment
            var existingInvoices = await _invoiceRepository.FindAsync(i => i.AppointmentId == dto.AppointmentId);
            if (existingInvoices.Any())
            {
                throw new Exception("Invoice already exists for this appointment. Use PUT to update.");
            }

            // Create new invoice
            var total = dto.Items.Sum(i => i.Cost);
            var invoice = new Invoice
            {
                AppointmentId = dto.AppointmentId,
                PatientId = appointment.PatientId,
                Discount = dto.Discount,
                TotalAmount = total - dto.Discount,
                Status = InvoiceStatus.Issued,
                Items = dto.Items.Select(i => new InvoiceItem
                {
                    ServiceName = i.ServiceName,
                    Cost = i.Cost
                }).ToList()
            };

            await _invoiceRepository.AddAsync(invoice);

            var patient = await _patientRepository.GetByIdAsync(appointment.PatientId);
            return MapToDto(invoice, patient);
        }

        public async Task<InvoiceDto> UpdateInvoiceAsync(Guid id, CreateInvoiceDto dto)
        {
            var invoice = await _invoiceRepository.GetByIdAsync(id);
            if (invoice == null) throw new Exception("Invoice not found");

            // Add new items
            if (dto.Items != null)
            {
                foreach (var item in dto.Items)
                {
                    invoice.Items.Add(new InvoiceItem
                    {
                        InvoiceId = invoice.Id,
                        ServiceName = item.ServiceName,
                        Cost = item.Cost
                    });
                }
            }

            // Recalculate totals
            var itemsTotal = invoice.Items.Sum(i => i.Cost);
            invoice.Discount += dto.Discount;
            invoice.TotalAmount = itemsTotal - invoice.Discount;

            await _invoiceRepository.UpdateAsync(invoice);

            var patient = await _patientRepository.GetByIdAsync(invoice.PatientId);
            return MapToDto(invoice, patient);
        }

        public async Task<InvoiceDto?> GetInvoiceByAppointmentIdAsync(Guid appointmentId)
        {
            var invoices = await _invoiceRepository.FindAsync(i => i.AppointmentId == appointmentId);
            var invoice = invoices.FirstOrDefault();
            
            if (invoice == null) return null;

            // Reload with items
            invoice = await _invoiceRepository.GetByIdAsync(invoice.Id);
            if (invoice == null) return null;

            var patient = await _patientRepository.GetByIdAsync(invoice.PatientId);
            return MapToDto(invoice, patient);
        }

        private InvoiceDto MapToDto(Invoice invoice, Patient? patient)
        {
            return new InvoiceDto(
                invoice.Id,
                invoice.PatientId,
                invoice.AppointmentId,
                patient != null ? $"{patient.FirstName} {patient.LastName}" : "Unknown",
                invoice.TotalAmount,
                invoice.Discount,
                invoice.Status,
                invoice.Items.Select(i => new InvoiceItemDto(i.ServiceName, i.Cost)).ToList()
            );
        }

        public async Task PayInvoiceAsync(Guid invoiceId)
        {
            var invoice = await _invoiceRepository.GetByIdAsync(invoiceId);
            if (invoice == null || invoice.Status == InvoiceStatus.Paid) return;

            var wallet = await _walletRepository.GetByPatientIdAsync(invoice.PatientId);
            if (wallet == null) throw new Exception("Wallet not found");

            if (wallet.Balance < invoice.TotalAmount)
            {
                throw new Exception("Insufficient funds");
            }

            wallet.Balance -= invoice.TotalAmount;
            invoice.Status = InvoiceStatus.Paid;

            await _walletRepository.UpdateAsync(wallet);
            await _invoiceRepository.UpdateAsync(invoice);
        }
    }
}
