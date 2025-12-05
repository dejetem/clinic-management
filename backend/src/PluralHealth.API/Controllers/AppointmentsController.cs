using System;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc;
using PluralHealth.Application.DTOs;
using PluralHealth.Application.Interfaces;
using PluralHealth.Domain.Enums;

namespace PluralHealth.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AppointmentsController : ControllerBase
    {
        private readonly IAppointmentService _appointmentService;

        public AppointmentsController(IAppointmentService appointmentService)
        {
            _appointmentService = appointmentService;
        }

        [HttpGet]
        public async Task<IActionResult> Get(
            [FromQuery] DateTime? date, 
            [FromQuery] string? clinic,
            [FromQuery] int pageNumber = 1,
            [FromQuery] int pageSize = 20,
            [FromQuery] string sortOrder = "asc",
            [FromQuery] string? searchQuery = null)
        {
            var result = await _appointmentService.GetAppointmentsAsync(date, clinic, pageNumber, pageSize, sortOrder, searchQuery);
            return Ok(result);
        }

        [HttpPost]
        public async Task<IActionResult> Create(CreateAppointmentDto dto)
        {
            var appointment = await _appointmentService.CreateAppointmentAsync(dto);
            return Ok(appointment);
        }

        [HttpPatch("{id}/status")]
        public async Task<IActionResult> UpdateStatus(Guid id, [FromBody] AppointmentStatus status)
        {
            await _appointmentService.UpdateAppointmentStatusAsync(id, status);
            return NoContent();
        }
    }
}
