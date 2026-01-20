using Microsoft.AspNetCore.Mvc;
using ProjectTaskManagement.Application.Services.ChecklistItems;
using ProjectTaskManagement.Application.Services.ChecklistItems;
using ProjectTaskManagement.Domain.Entities;

namespace ProjectTaskManagement.Host.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ChecklistItemController : ControllerBase
    {
        private readonly IChecklistItemAppService _checklistItemAppService;
        public ChecklistItemController(IChecklistItemAppService checklistItemAppService)
        {
            _checklistItemAppService = checklistItemAppService; 
        }

        [HttpGet("GetAll")]
        public ActionResult<List<ChecklistItem>> GetAll()
        {
            var users = _checklistItemAppService.GetAll();
            return Ok(users);
        }

        [HttpGet("GetById/{id}")]
        public async Task<ActionResult<ChecklistItem>> GetById(int id)
        {
            var user = await _checklistItemAppService.GetByIdAsync(id);
            if (user == null)
            {
                return NotFound();
            }
            return Ok(user);
        }

        [HttpGet("GetByTaskItemIdAsync/{id}")]
        public async Task<ActionResult<List<ChecklistItem>>> GetByTaskItemId(int id)
        {
            var checklistItems = await _checklistItemAppService.GetByTaskItemIdAsync(id);

            if (checklistItems == null || !checklistItems.Any())
            {
                return NotFound();
            }

            return Ok(checklistItems);
        }

        [HttpPost("Create")]
        public async Task<ActionResult> Create([FromBody] ChecklistItem checklistItem)
        {
            await _checklistItemAppService.AddAsync(checklistItem);
            return CreatedAtAction(nameof(GetById), new { id = checklistItem.Id }, checklistItem);
        }

        [HttpPut("Update/{id}")]
        public async Task<ActionResult> Update(int id, [FromBody] ChecklistItem checklistItem)
        {
            if (id != checklistItem.Id)
            {
                return BadRequest();
            }
            await _checklistItemAppService.UpdateAsync(checklistItem);
            return NoContent();
        }

        [HttpDelete("Delete/{id}")]
        public async Task<ActionResult> Delete(int id)
        {
            await _checklistItemAppService.DeleteAsync(id);
            return NoContent();
        }

    }
}
