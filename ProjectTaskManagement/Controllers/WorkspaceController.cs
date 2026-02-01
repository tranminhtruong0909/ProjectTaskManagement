using Microsoft.AspNetCore.Mvc;
using ProjectTaskManagement.Application.Services.Users;
using ProjectTaskManagement.Application.Services.Users.Dtos;
using ProjectTaskManagement.Application.Services.Workspaces;
using ProjectTaskManagement.Domain.Entities;

namespace ProjectTaskManagement.Host.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class WorkspaceController : ControllerBase
    {
        private readonly IWorkspaceAppService _workspaceAppService;
        public WorkspaceController(IWorkspaceAppService workspaceAppService)
        {
            _workspaceAppService = workspaceAppService;
        }

        [HttpGet("GetAll")]
        public ActionResult<List<Workspace>> GetAll()
        {
            var users = _workspaceAppService.GetAll();
            return Ok(users);
        }

        [HttpGet("GetById/{id}")]
        public async Task<ActionResult<Workspace>> GetById(int id)
        {
            var user = await _workspaceAppService.GetByIdAsync(id);
            if (user == null)
            {
                return NotFound();
            }
            return Ok(user);
        }

        [HttpPost("Create")]
        public async Task<ActionResult> Create([FromBody] Workspace workspace)
        {
            await _workspaceAppService.AddAsync(workspace);
            return CreatedAtAction(nameof(GetById), new { id = workspace.Id }, workspace);
        }

        [HttpPut("Update/{id}")]
        public async Task<ActionResult> Update(int id, [FromBody] Workspace workspace)
        {
            if (id != workspace.Id)
            {
                return BadRequest();
            }
            await _workspaceAppService.UpdateAsync(workspace);
            return NoContent();
        }

        [HttpDelete("Delete/{id}")]
        public async Task<ActionResult> Delete(int id)
        {
            await _workspaceAppService.DeleteAsync(id);
            return NoContent();
        }

        [HttpGet("GetByUserId")]
        public async Task<ActionResult<List<Workspace>>> GetByUserId([FromQuery] int userId)
        {
            if (userId <= 0)
            {
                return BadRequest("UserId phải lớn hơn 0");
            }

            var workspaces = await _workspaceAppService.GetWorkspacesByUserIdAsync(userId);

            // Nếu không có workspace nào → có thể trả về Ok([]) hoặc NotFound tùy yêu cầu
            // Ở đây trả về mảng rỗng là hợp lý nhất
            return Ok(workspaces);
        }

    }
}
