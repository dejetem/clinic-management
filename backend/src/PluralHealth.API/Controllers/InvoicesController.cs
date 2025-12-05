using System;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc;
using PluralHealth.Application.DTOs;
using PluralHealth.Application.Interfaces;

namespace PluralHealth.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    // Trigger rebuild
    public class InvoicesController : ControllerBase
    {
        private readonly IInvoiceService _invoiceService;

        public InvoicesController(IInvoiceService invoiceService)
        {
            _invoiceService = invoiceService;
        }

        [HttpPost]
        public async Task<IActionResult> Create(CreateInvoiceDto dto)
        {
            try
            {
                var invoice = await _invoiceService.CreateInvoiceAsync(dto);
                return Ok(invoice);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Update(Guid id, CreateInvoiceDto dto)
        {
            try
            {
                var invoice = await _invoiceService.UpdateInvoiceAsync(id, dto);
                return Ok(invoice);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("{id}/pay")]
        public async Task<IActionResult> Pay(Guid id)
        {
            try
            {
                await _invoiceService.PayInvoiceAsync(id);
                return NoContent();
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpGet("appointment/{appointmentId}")]
        public async Task<IActionResult> GetInvoiceByAppointment(Guid appointmentId)
        {
            var invoice = await _invoiceService.GetInvoiceByAppointmentIdAsync(appointmentId);
            if (invoice == null) return NotFound();
            return Ok(invoice);
        }
    }
}
