using PluralHealth.Application.Common.Interfaces;
using PluralHealth.Domain.Entities;

namespace PluralHealth.Application.Interfaces
{
    public interface IPatientRepository : IRepository<Patient> { }
    public interface IAppointmentRepository : IRepository<Appointment> { }
    public interface IInvoiceRepository : IRepository<Invoice> 
    {
        Task AddInvoiceItemAsync(Invoice invoice, InvoiceItem item);
    }
    public interface IWalletRepository : IRepository<Wallet> 
    {
        Task<Wallet?> GetByPatientIdAsync(Guid patientId);
    }
}
