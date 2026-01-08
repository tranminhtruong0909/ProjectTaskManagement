using Microsoft.AspNetCore.Mvc;
using ProjectTaskManagement.Application.Services.Boards;
using ProjectTaskManagement.Application.Services.TaskLabels;
using ProjectTaskManagement.Domain.Entities;

namespace ProjectTaskManagement.Host.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class TaskLabelController : ControllerBase
    {
        private readonly ITaskLabelAppService _taskLabelAppService;
        public TaskLabelController(ITaskLabelAppService taskLabelAppService)
        {
            _taskLabelAppService = taskLabelAppService;
        }
        [HttpGet("GetAll")]
        public ActionResult<List<TaskLabel>> GetAll()
        {
            var users = _taskLabelAppService.GetAll();
            return Ok(users);
        }

        [HttpGet("GetById/{id}")]
        public async Task<ActionResult<TaskLabel>> GetById(int id)
        {
            var user = await _taskLabelAppService.GetByIdAsync(id);
            if (user == null)
            {
                return NotFound();
            }
            return Ok(user);
        }

        [HttpPost("Create")]
        public async Task<ActionResult> Create([FromBody] TaskLabel taskLabel)
        {
            await _taskLabelAppService.AddAsync(taskLabel);
            return CreatedAtAction(nameof(GetById), new { id = taskLabel.Id }, taskLabel);
        }

        [HttpPut("Update/{id}")]
        public async Task<ActionResult> Update(int id, [FromBody] TaskLabel taskLabel)
        {
            if (id != taskLabel.Id)
            {
                return BadRequest();
            }
            await _taskLabelAppService.UpdateAsync(taskLabel);
            return NoContent();
        }

        [HttpDelete("Delete/{id}")]
        public async Task<ActionResult> Delete(int id)
        {
            await _taskLabelAppService.DeleteAsync(id);
            return NoContent();
        }


    }
}
