using Microsoft.AspNetCore.Mvc;
using ProjectTaskManagement.Application.Services.CheckLists;
using ProjectTaskManagement.Domain.Entities;

namespace ProjectTaskManagement.Host.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class CheckListController : ControllerBase
    {
        private readonly ICheckListAppService _checkListAppService;
        public CheckListController(ICheckListAppService checkListAppService)
        {
            _checkListAppService = checkListAppService;
        }
        [HttpGet("GetAll")]
        public ActionResult<List<Checklist>> GetAll()
        {
            var users = _checkListAppService.GetAll();
            return Ok(users);
        }

        [HttpGet("GetById/{id}")]
        public async Task<ActionResult<Checklist>> GetById(int id)
        {
            var user = await _checkListAppService.GetByIdAsync(id);
            if (user == null)
            {
                return NotFound();
            }
            return Ok(user);
        }

        [HttpPost("Create")]
        public async Task<ActionResult> Create([FromBody] Checklist checklist)
        {
            await _checkListAppService.AddAsync(checklist);
            return CreatedAtAction(nameof(GetById), new { id = checklist.Id }, checklist);
        }

        [HttpPut("Update/{id}")]
        public async Task<ActionResult> Update(int id, [FromBody] Checklist checklist)
        {
            if (id != checklist.Id)
            {
                return BadRequest();
            }
            await _checkListAppService.UpdateAsync(checklist);
            return NoContent();
        }

        [HttpDelete("Delete/{id}")]
        public async Task<ActionResult> Delete(int id)
        {
            await _checkListAppService.DeleteAsync(id);
            return NoContent();
        }

    }
}
