using Microsoft.AspNetCore.Mvc;
using ProjectTaskManagement.Application.Services.BoardMembers;
using ProjectTaskManagement.Domain.Entities;

namespace ProjectTaskManagement.Host.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class BoardMemberController : ControllerBase
    {
        private readonly IBoardMemberAppService _boardMemberAppService;
        public BoardMemberController (IBoardMemberAppService boardMemberAppService)
        {
            _boardMemberAppService = boardMemberAppService;
        }
        [HttpGet("GetAll")]
        public ActionResult<List<BoardMember>> GetAll()
        {
            var users = _boardMemberAppService.GetAll();
            return Ok(users);
        }

        [HttpGet("GetById/{id}")]
        public async Task<ActionResult<BoardMember>> GetById(int id)
        {
            var user = await _boardMemberAppService.GetByIdAsync(id);
            if (user == null)
            {
                return NotFound();
            }
            return Ok(user);
        }

        [HttpGet("GetBoardMembersByBoardId/{id}")]
        public async Task<ActionResult<BoardMember>> GetBoardMembersByBoardId(int id)
        {
            var boardMembers = await _boardMemberAppService.GetBoardMembersByBoardIdAsync(id);
            if (boardMembers == null)
            {
                return NotFound();
            }
            return Ok(boardMembers);
        }

        [HttpPost("Create")]
        public async Task<ActionResult> Create([FromBody] BoardMember boardMember)
        {
            await _boardMemberAppService.AddAsync(boardMember);
            return CreatedAtAction(nameof(GetById), new { id = boardMember.Id }, boardMember);
        }

        [HttpPut("Update/{id}")]
        public async Task<ActionResult> Update(int id, [FromBody] BoardMember boardMember)
        {
            if (id != boardMember.Id)
            {
                return BadRequest();
            }
            await _boardMemberAppService.UpdateAsync(boardMember);
            return NoContent();
        }

        [HttpDelete("Delete/{id}")]
        public async Task<ActionResult> Delete(int id)
        {
            await _boardMemberAppService.DeleteAsync(id);
            return NoContent();
        }


    }
}
