using System;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using PluralHealth.Application.Interfaces;
using PluralHealth.Domain.Entities;
using PluralHealth.Infrastructure.Persistence;

namespace PluralHealth.Infrastructure.Repositories
{
    public class PatientRepository : Repository<Patient>, IPatientRepository
    {
        public PatientRepository(ApplicationDbContext context) : base(context) { }
    }

    public class AppointmentRepository : Repository<Appointment>, IAppointmentRepository
    {
        public AppointmentRepository(ApplicationDbContext context) : base(context) { }
    }

    public class InvoiceRepository : Repository<Invoice>, IInvoiceRepository
    {
        public InvoiceRepository(ApplicationDbContext context) : base(context) { }
        
        // Override GetByIdAsync to include Items
        public new async Task<Invoice?> GetByIdAsync(Guid id)
        {
            return await _context.Invoices
                .Include(i => i.Items)
                .FirstOrDefaultAsync(i => i.Id == id);
        }

        public async Task AddInvoiceItemAsync(Invoice invoice, InvoiceItem item)
        {
            invoice.Items.Add(item);
            _context.Entry(item).State = EntityState.Added;
            await _context.SaveChangesAsync();
        }
    }

    public class WalletRepository : Repository<Wallet>, IWalletRepository
    {
        public WalletRepository(ApplicationDbContext context) : base(context) { }

        public async Task<Wallet?> GetByPatientIdAsync(Guid patientId)
        {
            return await _context.Wallets.FirstOrDefaultAsync(w => w.PatientId == patientId);
        }
    }
}
