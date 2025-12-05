using System;
using PluralHealth.Domain.Common;

namespace PluralHealth.Domain.Entities
{
    public class InvoiceItem : BaseEntity
    {
        public Guid InvoiceId { get; set; }
        public Invoice? Invoice { get; set; }

        public string ServiceName { get; set; } = string.Empty;
        public decimal Cost { get; set; }
    }
}
