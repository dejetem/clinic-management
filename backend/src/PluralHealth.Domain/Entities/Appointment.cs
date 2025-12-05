using System;
using PluralHealth.Domain.Common;
using PluralHealth.Domain.Enums;

namespace PluralHealth.Domain.Entities
{
    public class Appointment : BaseEntity
    {
        public Guid PatientId { get; set; }
        public Patient? Patient { get; set; }

        public string Clinic { get; set; } = string.Empty; // e.g. Neurology
        public string Type { get; set; } = string.Empty; // e.g. Walk-in, Referral
        public DateTime Date { get; set; }
        public AppointmentStatus Status { get; set; } = AppointmentStatus.NotArrived;

        public Invoice? Invoice { get; set; }
    }
}
