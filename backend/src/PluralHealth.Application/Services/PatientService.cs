using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using PluralHealth.Application.DTOs;
using PluralHealth.Application.Interfaces;
using PluralHealth.Domain.Entities;

namespace PluralHealth.Application.Services
{
    public class PatientService : IPatientService
    {
        private readonly IPatientRepository _patientRepository;
        private readonly IWalletRepository _walletRepository;

        public PatientService(IPatientRepository patientRepository, IWalletRepository walletRepository)
        {
            _patientRepository = patientRepository;
            _walletRepository = walletRepository;
        }

        public async Task<IEnumerable<PatientDto>> GetAllPatientsAsync()
        {
            var patients = await _patientRepository.GetAllAsync();
            // Note: In a real app, we would eager load Wallet. For now assuming repo handles it or we fetch separately.
            // Simplified for this implementation.
            var dtos = new List<PatientDto>();
            foreach (var p in patients)
            {
                var wallet = await _walletRepository.GetByPatientIdAsync(p.Id);
                dtos.Add(MapToDto(p, wallet));
            }
            return dtos;
        }

        public async Task<PatientDto?> GetPatientByIdAsync(Guid id)
        {
            var patient = await _patientRepository.GetByIdAsync(id);
            if (patient == null) return null;
            var wallet = await _walletRepository.GetByPatientIdAsync(id);
            return MapToDto(patient, wallet);
        }

        public async Task<PatientDto> CreatePatientAsync(CreatePatientDto dto)
        {
            var patient = new Patient
            {
                FirstName = dto.FirstName,
                LastName = dto.LastName,
                MiddleName = dto.MiddleName,
                DateOfBirth = dto.DateOfBirth,
                Gender = dto.Gender,
                PhoneNumber = dto.PhoneNumber,
                PhotoUrl = dto.PhotoUrl,
                PatientCode = GeneratePatientCode()
            };

            await _patientRepository.AddAsync(patient);

            // Create Wallet with default balance of 10,000
            var wallet = new Wallet
            {
                PatientId = patient.Id,
                Balance = 10000,
                Currency = "NGN"
            };
            await _walletRepository.AddAsync(wallet);

            return MapToDto(patient, wallet);
        }

        public async Task<IEnumerable<PatientDto>> SearchPatientsAsync(string query)
        {
            if (string.IsNullOrWhiteSpace(query)) return await GetAllPatientsAsync();

            query = query.ToLower();
            var patients = await _patientRepository.FindAsync(p => 
                p.FirstName.ToLower().Contains(query) || 
                p.LastName.ToLower().Contains(query) || 
                p.PatientCode.ToLower().Contains(query) ||
                p.PhoneNumber.Contains(query));

            var dtos = new List<PatientDto>();
            foreach (var p in patients)
            {
                var wallet = await _walletRepository.GetByPatientIdAsync(p.Id);
                dtos.Add(MapToDto(p, wallet));
            }
            return dtos;
        }

        private string GeneratePatientCode()
        {
            // Simple generation logic
            return $"HOSP{DateTime.UtcNow.Ticks.ToString().Substring(10)}";
        }

        private PatientDto MapToDto(Patient p, Wallet? w)
        {
            return new PatientDto(
                p.Id, 
                p.FirstName, 
                p.LastName, 
                p.PatientCode, 
                p.PhoneNumber, 
                p.DateOfBirth, 
                p.Gender, 
                p.PhotoUrl, 
                w?.Balance ?? 0, 
                w?.Currency ?? "NGN");
        }
    }
}
