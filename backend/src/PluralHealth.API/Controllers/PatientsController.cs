using System;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc;
using PluralHealth.Application.DTOs;
using PluralHealth.Application.Interfaces;

namespace PluralHealth.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class PatientsController : ControllerBase
    {
        private readonly IPatientService _patientService;

        public PatientsController(IPatientService patientService)
        {
            _patientService = patientService;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll([FromQuery] string? search)
        {
            var patients = await _patientService.SearchPatientsAsync(search ?? "");
            return Ok(patients);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(Guid id)
        {
            var patient = await _patientService.GetPatientByIdAsync(id);
            if (patient == null) return NotFound();
            return Ok(patient);
        }

        [HttpPost]
        public async Task<IActionResult> Create(CreatePatientDto dto)
        {
            var patient = await _patientService.CreatePatientAsync(dto);
            return CreatedAtAction(nameof(GetById), new { id = patient.Id }, patient);
        }
    }
}
