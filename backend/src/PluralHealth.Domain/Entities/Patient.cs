using System;
using System.Collections.Generic;
using PluralHealth.Domain.Common;
using PluralHealth.Domain.Enums;

namespace PluralHealth.Domain.Entities
{
    public class Patient : BaseEntity
    {
        public string FirstName { get; set; } = string.Empty;
        public string LastName { get; set; } = string.Empty;
        public string? MiddleName { get; set; }
        public DateTime DateOfBirth { get; set; }
        public Gender Gender { get; set; }
        public string PhoneNumber { get; set; } = string.Empty;
        public string PatientCode { get; set; } = string.Empty; // e.g. HOSP...
        public string? PhotoUrl { get; set; }

        // Navigation properties
        public Wallet? Wallet { get; set; }
        public ICollection<Appointment> Appointments { get; set; } = new List<Appointment>();
        public ICollection<Invoice> Invoices { get; set; } = new List<Invoice>();
    }
}
