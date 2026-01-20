using Microsoft.AspNetCore.Mvc;
using ProjectTaskManagement.Application.Services.TaskComments;
using ProjectTaskManagement.Domain.Entities;

namespace ProjectTaskManagement.Host.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class TaskCommentController : ControllerBase
    {
        private readonly ITaskCommentAppService _taskCommentAppService;
        public TaskCommentController(ITaskCommentAppService taskCommentAppService)
        {
            _taskCommentAppService = taskCommentAppService;
        }

        [HttpGet("GetAll")]
        public ActionResult<List<TaskComment>> GetAll()
        {
            var users = _taskCommentAppService.GetAll();
            return Ok(users);
        }

        [HttpGet("GetById/{id}")]
        public async Task<ActionResult<TaskComment>> GetById(int id)
        {
            var user = await _taskCommentAppService.GetByIdAsync(id);
            if (user == null)
            {
                return NotFound();
            }
            return Ok(user);
        }

        [HttpGet("GetByTaskItemIdAsync/{id}")]
        public async Task<ActionResult<List<TaskComment>>> GetByTaskItemId(int id)
        {
            var taskComment = await _taskCommentAppService.GetByTaskItemIdAsync(id);
            if (taskComment == null)
            {
                return NotFound();
            }
            return Ok(taskComment);
        }

        [HttpPost("Create")]
        public async Task<ActionResult> Create([FromBody] TaskComment taskItem)
        {
            await _taskCommentAppService.AddAsync(taskItem);
            return CreatedAtAction(nameof(GetById), new { id = taskItem.Id }, taskItem);
        }

        [HttpPut("Update/{id}")]
        public async Task<ActionResult> Update(int id, [FromBody] TaskComment taskComment)
        {
            if (id != taskComment.Id)
            {
                return BadRequest();
            }
            await _taskCommentAppService.UpdateAsync(taskComment);
            return NoContent();
        }

        [HttpDelete("Delete/{id}")]
        public async Task<ActionResult> Delete(int id)
        {
            await _taskCommentAppService.DeleteAsync(id);
            return NoContent();
        }

    }
}
