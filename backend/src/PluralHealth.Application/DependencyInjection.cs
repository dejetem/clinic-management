using Microsoft.Extensions.DependencyInjection;
using PluralHealth.Application.Interfaces;
using PluralHealth.Application.Services;

namespace PluralHealth.Application
{
    public static class DependencyInjection
    {
        public static IServiceCollection AddApplication(this IServiceCollection services)
        {
            services.AddScoped<IPatientService, PatientService>();
            services.AddScoped<IAppointmentService, AppointmentService>();
            services.AddScoped<IInvoiceService, InvoiceService>();
            return services;
        }
    }
}
