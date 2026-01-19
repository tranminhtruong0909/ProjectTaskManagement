using Microsoft.AspNetCore.Mvc;
using ProjectTaskManagement.Application.Services.Boards;
using ProjectTaskManagement.Application.Services.TaskLists;
using ProjectTaskManagement.Domain.Entities;

namespace ProjectTaskManagement.Host.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class TaskListController : Controller
    {
        private readonly ITaskListAppService _taskListAppService;
        public TaskListController(ITaskListAppService taskListAppService)
        {
            _taskListAppService = taskListAppService;
        }
        [HttpGet("GetAll")]
        public ActionResult<List<TaskList>> GetAll()
        {
            var users = _taskListAppService.GetAll();
            return Ok(users);
        }

        [HttpGet("GetById/{id}")]
        public async Task<ActionResult<TaskList>> GetById(int id)
        {
            var user = await _taskListAppService.GetByIdAsync(id);
            if (user == null)
            {
                return NotFound();
            }
            return Ok(user);
        }

        [HttpGet("GetTaskListByBoardId")]
        public async Task<ActionResult<TaskList>> GetTaskListByBoardId(int boardId)
        {
            var taskList = await _taskListAppService.GetTaskListByBoardIdAsync(boardId);
            if (taskList == null)
            {
                return NotFound();
            }
            return Ok(taskList);
        }

        [HttpPost("Create")]
        public async Task<ActionResult> Create([FromBody] TaskList taskList)
        {
            await _taskListAppService.AddAsync(taskList);
            return CreatedAtAction(nameof(GetById), new { id = taskList.Id }, taskList);
        }

        [HttpPut("Update/{id}")]
        public async Task<ActionResult> Update(int id, [FromBody] TaskList taskList)
        {
            if (id != taskList.Id)
            {
                return BadRequest();
            }
            await _taskListAppService.UpdateAsync(taskList);
            return NoContent();
        }

        [HttpDelete("Delete/{id}")]
        public async Task<ActionResult> Delete(int id)
        {
            await _taskListAppService.DeleteAsync(id);
            return NoContent();
        }

        
    }
}
