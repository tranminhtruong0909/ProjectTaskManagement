using Microsoft.AspNetCore.Mvc;
using ProjectTaskManagement.Application.Services.Boards;
using ProjectTaskManagement.Application.Services.Boards.Dtos;

//using ProjectTaskManagement.Application.Services.Boards.Dtos;
using ProjectTaskManagement.Domain.Entities;

namespace ProjectTaskManagement.Host.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class BoardController : ControllerBase
    {
        private readonly IBoardAppService _boardAppService;
        public BoardController(IBoardAppService boardAppService)
        {
            _boardAppService = boardAppService;
        }
        [HttpGet("GetAll")]
        public ActionResult<List<Board>> GetAll()
        {
            var users = _boardAppService.GetAll();
            return Ok(users);
        }

        [HttpGet("GetById/{id}")]
        public async Task<ActionResult<Board>> GetById(int id)
        {
            var user = await _boardAppService.GetByIdAsync(id);
            if (user == null)
            {
                return NotFound();
            }
            return Ok(user);
        }

        [HttpGet("GetBoardsByWorkspaceId/{id}")]
        public async Task<ActionResult<Board>> GetBoardsByWorkspaceId(int id)
        {
            var boards = await _boardAppService.GetBoardsByWorkspaceIdAsync(id);
            if (boards == null)
            {
                return NotFound();
            }
            return Ok(boards);
        }

        //[HttpPost("Create")]
        //public async Task<ActionResult> Create([FromBody] Board board)
        //{
        //    await _boardAppService.AddAsync(board);
        //    return CreatedAtAction(nameof(GetById), new { id = board.Id }, board);
        //}

        [HttpPost("Create")]
        public async Task<ActionResult> Create(CreateBoardDto board, int currenUserId)
        {
            var boardId = await _boardAppService.CreateBoardAsync(board, currenUserId);
            return Ok(new
            {
                boardId = boardId,
                message = "Create board successfully"
            });
        }


        [HttpPut("Update/{id}")]
        public async Task<ActionResult> Update(int id, [FromBody] Board board)
        {
            if (id != board.Id)
            {
                return BadRequest();
            }
            await _boardAppService.UpdateAsync(board);
            return NoContent();
        }

        [HttpDelete("Delete/{id}")]
        public async Task<ActionResult> Delete(int id)
        {
            await _boardAppService.DeleteAsync(id);
            return NoContent();
        }

        [HttpGet("GetBoardsByUserId")]
        public async Task<ActionResult<List<Board>>> GetBoardsByUserId([FromQuery] int userId)
        {
            if (userId <= 0)
            {
                return BadRequest("UserId phải lớn hơn 0.");
            }

            var boards = await _boardAppService.GetBoardsByUserIdAsync(userId);

            return Ok(boards);  // trả [] nếu không có
        }
    }
}
