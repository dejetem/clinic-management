using System;
using System.Collections.Generic;
using PluralHealth.Domain.Common;
using PluralHealth.Domain.Enums;

namespace PluralHealth.Domain.Entities
{
    public class Invoice : BaseEntity
    {
        public Guid PatientId { get; set; }
        public Patient? Patient { get; set; }

        public Guid AppointmentId { get; set; }
        public Appointment? Appointment { get; set; }

        public decimal TotalAmount { get; set; }
        public decimal Discount { get; set; }
        public InvoiceStatus Status { get; set; } = InvoiceStatus.Draft;

        public ICollection<InvoiceItem> Items { get; set; } = new List<InvoiceItem>();
    }
}
