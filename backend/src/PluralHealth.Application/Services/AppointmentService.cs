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
    public class AppointmentService : IAppointmentService
    {
        private readonly IAppointmentRepository _appointmentRepository;
        private readonly IPatientRepository _patientRepository;
        private readonly IWalletRepository _walletRepository;

        public AppointmentService(
            IAppointmentRepository appointmentRepository, 
            IPatientRepository patientRepository,
            IWalletRepository walletRepository)
        {
            _appointmentRepository = appointmentRepository;
            _patientRepository = patientRepository;
            _walletRepository = walletRepository;
        }

        public async Task<PaginatedResult<AppointmentDto>> GetAppointmentsAsync(
            DateTime? date, 
            string? clinic, 
            int pageNumber = 1, 
            int pageSize = 20, 
            string sortOrder = "asc",
            string? searchQuery = null)
        {
            // Get all appointments
            var appointments = await _appointmentRepository.GetAllAsync();
            
            // Apply filters
            if (date.HasValue)
            {
                appointments = appointments.Where(a => a.Date.Date == date.Value.Date);
            }

            if (!string.IsNullOrEmpty(clinic))
            {
                appointments = appointments.Where(a => a.Clinic.Equals(clinic, StringComparison.OrdinalIgnoreCase));
            }

            if (!string.IsNullOrEmpty(searchQuery))
            {
                var patients = await _patientRepository.GetAllAsync();
                var matchingPatientIds = patients
                    .Where(p => (p.FirstName + " " + p.LastName).Contains(searchQuery, StringComparison.OrdinalIgnoreCase) ||
                                p.PatientCode.Contains(searchQuery, StringComparison.OrdinalIgnoreCase) ||
                                p.PhoneNumber.Contains(searchQuery, StringComparison.OrdinalIgnoreCase))
                    .Select(p => p.Id)
                    .ToList();
                
                appointments = appointments.Where(a => matchingPatientIds.Contains(a.PatientId));
            }

            // Apply sorting
            appointments = sortOrder.ToLower() == "desc" 
                ? appointments.OrderByDescending(a => a.Date)
                : appointments.OrderBy(a => a.Date);

            // Get total count before pagination
            var totalCount = appointments.Count();

            // Apply pagination
            var paginatedAppointments = appointments
                .Skip((pageNumber - 1) * pageSize)
                .Take(pageSize)
                .ToList();

            // Map to DTOs
            var dtos = new List<AppointmentDto>();
            foreach (var a in paginatedAppointments)
            {
                var patient = await _patientRepository.GetByIdAsync(a.PatientId);
                var wallet = await _walletRepository.GetByPatientIdAsync(a.PatientId);
                dtos.Add(new AppointmentDto(
                    a.Id, 
                    a.PatientId, 
                    patient != null ? $"{patient.FirstName} {patient.LastName}" : "Unknown",
                    patient?.PatientCode ?? "",
                    a.Clinic, 
                    a.Type, 
                    a.Date, 
                    a.Status,
                    patient?.Gender ?? Gender.Other,
                    patient?.DateOfBirth ?? DateTime.MinValue,
                    wallet?.Balance ?? 0,
                    wallet?.Currency ?? "NGN"));
            }

            return new PaginatedResult<AppointmentDto>(dtos, totalCount, pageNumber, pageSize);
        }

        public async Task<AppointmentDto> CreateAppointmentAsync(CreateAppointmentDto dto)
        {
            var appointment = new Appointment
            {
                PatientId = dto.PatientId,
                Clinic = dto.Clinic,
                Type = dto.Type,
                Date = dto.Date,
                Status = AppointmentStatus.NotArrived
            };

            await _appointmentRepository.AddAsync(appointment);

            var patient = await _patientRepository.GetByIdAsync(dto.PatientId);
            var wallet = await _walletRepository.GetByPatientIdAsync(dto.PatientId);
            return new AppointmentDto(
                appointment.Id,
                appointment.PatientId,
                patient != null ? $"{patient.FirstName} {patient.LastName}" : "Unknown",
                patient?.PatientCode ?? "",
                appointment.Clinic,
                appointment.Type,
                appointment.Date,
                appointment.Status,
                patient?.Gender ?? Gender.Other,
                patient?.DateOfBirth ?? DateTime.MinValue,
                wallet?.Balance ?? 0,
                wallet?.Currency ?? "NGN");
        }

        public async Task UpdateAppointmentStatusAsync(Guid id, AppointmentStatus status)
        {
            var appointment = await _appointmentRepository.GetByIdAsync(id);
            if (appointment != null)
            {
                appointment.Status = status;
                await _appointmentRepository.UpdateAsync(appointment);
            }
        }
    }
}
