using System;
using PluralHealth.Domain.Common;

namespace PluralHealth.Domain.Entities
{
    public class Wallet : BaseEntity
    {
        public Guid PatientId { get; set; }
        public Patient? Patient { get; set; }

        public decimal Balance { get; set; }
        public string Currency { get; set; } = "NGN"; // Default to Naira as per UI
    }
}
