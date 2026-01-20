using Microsoft.AspNetCore.Mvc;
using ProjectTaskManagement.Application.Services.TaskAssignees;
using ProjectTaskManagement.Domain.Entities;

namespace ProjectTaskManagement.Host.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class TaskAssigneeController : ControllerBase
    {
        private readonly ITaskAssigneeAppService _taskAssigneeAppService;
        public TaskAssigneeController(ITaskAssigneeAppService taskAssigneeAppService)
        {
            _taskAssigneeAppService = taskAssigneeAppService;   
        }

        [HttpGet("GetAll")]
        public ActionResult<List<TaskAssignee>> GetAll()
        {
            var users = _taskAssigneeAppService.GetAll();
            return Ok(users);
        }

        [HttpGet("GetById/{id}")]
        public async Task<ActionResult<TaskAssignee>> GetById(int id)
        {
            var user = await _taskAssigneeAppService.GetByIdAsync(id);
            if (user == null)
            {
                return NotFound();
            }
            return Ok(user);
        }

        [HttpGet("GetByTaskItemIdAsync/{id}")]
        public async Task<ActionResult<List<TaskAssignee>>> GetByTaskItemId(int id)
        {
            var taskAssignees = await _taskAssigneeAppService.GetByTaskItemIdAsync(id);

            if (taskAssignees == null || !taskAssignees.Any())
            {
                return NotFound();
            }

            return Ok(taskAssignees);
        }

        [HttpPost("Create")]
        public async Task<ActionResult> Create([FromBody] TaskAssignee taskAssignee)
        {
            await _taskAssigneeAppService.AddAsync(taskAssignee);
            return CreatedAtAction(nameof(GetById), new { id = taskAssignee.Id }, taskAssignee);
        }

        [HttpPut("Update/{id}")]
        public async Task<ActionResult> Update(int id, [FromBody] TaskAssignee taskAssignee)
        {
            if (id != taskAssignee.Id)
            {
                return BadRequest();
            }
            await _taskAssigneeAppService.UpdateAsync(taskAssignee);
            return NoContent();
        }

        [HttpDelete("Delete/{id}")]
        public async Task<ActionResult> Delete(int id)
        {
            await _taskAssigneeAppService.DeleteAsync(id);
            return NoContent();
        }

    }
}
