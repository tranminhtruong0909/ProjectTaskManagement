using Microsoft.AspNetCore.Mvc;
using ProjectTaskManagement.Application.Services.TaskItems;
using ProjectTaskManagement.Application.Services.TaskItems;
using ProjectTaskManagement.Domain.Entities;

namespace ProjectTaskManagement.Host.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class TaskItemController : ControllerBase
    {
        private readonly ITaskItemAppService _taskItemAppService;
        public TaskItemController(ITaskItemAppService taskItemAppService)
        {
            _taskItemAppService = taskItemAppService;
        }

        [HttpGet("GetAll")]
        public ActionResult<List<TaskItem>> GetAll()
        {
            var users = _taskItemAppService.GetAll();
            return Ok(users);
        }

        [HttpGet("GetById/{id}")]
        public async Task<ActionResult<TaskItem>> GetById(int id)
        {
            var user = await _taskItemAppService.GetByIdAsync(id);
            if (user == null)
            {
                return NotFound();
            }
            return Ok(user);
        }

        [HttpGet("GetTaskItemsByTaskListId")]
        public async Task<ActionResult<List<TaskItem>>> GetTaskItemsByTaskListId(int taskListId)
        {
            var taskItems = await _taskItemAppService.GetTaskItemsByTaskListIdAsync(taskListId);


            return Ok(taskItems);
        }

        [HttpPost("Create")]
        public async Task<ActionResult> Create([FromBody] TaskItem taskItem)
        {
            await _taskItemAppService.AddAsync(taskItem);
            return CreatedAtAction(nameof(GetById), new { id = taskItem.Id }, taskItem);
        }

        [HttpPut("Update/{id}")]
        public async Task<ActionResult> Update(int id, [FromBody] TaskItem workspace)
        {
            if (id != workspace.Id)
            {
                return BadRequest();
            }
            await _taskItemAppService.UpdateAsync(workspace);
            return NoContent();
        }

        [HttpDelete("Delete/{id}")]
        public async Task<ActionResult> Delete(int id)
        {
            await _taskItemAppService.DeleteAsync(id);
            return NoContent();
        }

    }
}
