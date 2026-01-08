using ProjectTaskManagement.Application.Services.Users;
using ProjectTaskManagement.Application.Services.Users.Dtos;
using Microsoft.AspNetCore.Mvc;
using ProjectTaskManagement.Domain.Entities;

namespace ProjectTaskManagement.Host.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class UserController : ControllerBase
    {
        private readonly IUserAppService _userAppService;
        public UserController(IUserAppService userAppService)
        {
            _userAppService = userAppService;
        }

        [HttpGet("GetAll")]
        public ActionResult<List<UserDto>> GetAll()
        {
            var users = _userAppService.GetAll();
            return Ok(users);
        }

        [HttpGet("GetById/{id}")]
        public async Task<ActionResult<UserDto>> GetById(int id)
        {
            var user = await _userAppService.GetByIdAsync(id);
            if (user == null)
            {
                return NotFound();
            }
            return Ok(user);
        }

        [HttpPost("Create")]
        public async Task<ActionResult> Create([FromBody] User user)
        {
            await _userAppService.AddAsync(user);
            return CreatedAtAction(nameof(GetById), new { id = user.Id }, user);
        }

        [HttpPut("Update/{id}")]
        public async Task<ActionResult> Update(int id, [FromBody] User user)
        {
            if (id != user.Id)
            {
                return BadRequest();
            }
            await _userAppService.UpdateAsync(user);
            return NoContent();
        }

        [HttpDelete("Delete/{id}")]
        public async Task<ActionResult> Delete(int id)
        {
            await _userAppService.DeleteAsync(id);
            return NoContent();
        }
    }
}
