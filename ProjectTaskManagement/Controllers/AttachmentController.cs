using Microsoft.AspNetCore.Mvc;
using ProjectTaskManagement.Application.Services.Attachments;
using ProjectTaskManagement.Application.Services.Attachments.Dtos;
using ProjectTaskManagement.Application.Services.Authen;
using ProjectTaskManagement.Domain.Entities;

namespace ProjectTaskManagement.Host.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AttachmentController: ControllerBase
    {
        private readonly IAttachmentAppService _attachmentAppService;
        public AttachmentController(IAttachmentAppService attachmentAppService)
        {
            _attachmentAppService = attachmentAppService;
        }

        [HttpGet("GetAll")]
        public ActionResult<List< Attachment>> GetAll()
        {
            var users = _attachmentAppService.GetAll();
            return Ok(users);
        }

        [HttpGet("GetById/{id}")]
        public async Task<ActionResult< Attachment>> GetById(int id)
        {
            var user = await _attachmentAppService.GetByIdAsync(id);
            if (user == null)
            {
                return NotFound();
            }
            return Ok(user);
        }

        [HttpGet("GetByTaskItemIdAsync/{id}")]
        public async Task<ActionResult<List<Attachment>>> GetByTaskItemId(int id)
        {
            var checklistItems = await _attachmentAppService.GetByTaskItemIdAsync(id);

            if (checklistItems == null || !checklistItems.Any())
            {
                return NotFound();
            }

            return Ok(checklistItems);
        }

        [HttpPost("Create")]
        public async Task<ActionResult<Attachment>> Create([FromForm] CreateAttachmentDto dto)
        {
            try
            {
                var attachment = await _attachmentAppService.CreateWithFileAsync(dto);
                return CreatedAtAction(nameof(GetById), new { id = attachment.Id }, attachment);
            }
            catch (ArgumentException ex)
            {
                return BadRequest(new { error = ex.Message });
            }
            catch (Exception ex)
            {
                // Log lỗi nếu có logger
                return StatusCode(500, new { error = "Lỗi server: " + ex.Message });
            }
        }

        [HttpPut("Update/{id}")]
        public async Task<ActionResult> Update(int id, [FromBody]  Attachment checklistItem)
        {
            if (id != checklistItem.Id)
            {
                return BadRequest();
            }
            await _attachmentAppService.UpdateAsync(checklistItem);
            return NoContent();
        }

        [HttpDelete("Delete/{id}")]
        public async Task<ActionResult> Delete(int id)
        {
            await _attachmentAppService.DeleteAsync(id);
            return NoContent();
        }

    }
}
