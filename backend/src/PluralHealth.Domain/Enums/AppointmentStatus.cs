namespace PluralHealth.Domain.Enums
{
    public enum AppointmentStatus
    {
        Processing,
        NotArrived,
        AwaitingVitals,
        AwaitingDoctor,
        AdmittedToWard,
        TransferredToAE,
        SeenDoctor,
        Cancelled,
        Completed
    }
}
