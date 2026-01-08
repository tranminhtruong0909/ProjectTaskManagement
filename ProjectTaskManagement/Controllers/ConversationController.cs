using Microsoft.AspNetCore.Mvc;
using ProjectTaskManagement.Application.Services.Conversations;
using ProjectTaskManagement.Domain.Entities;

namespace ProjectTaskManagement.Host.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ConversationController : ControllerBase
    {
        private readonly IConversationAppService _conversationAppService;
        public ConversationController (IConversationAppService conversationAppService)
        {
            _conversationAppService = conversationAppService;
        }
        [HttpGet("GetAll")]
        public ActionResult<List<Conversation>> GetAll()
        {
            var users = _conversationAppService.GetAll();
            return Ok(users);
        }

        [HttpGet("GetById/{id}")]
        public async Task<ActionResult<Conversation>> GetById(int id)
        {
            var user = await _conversationAppService.GetByIdAsync(id);
            if (user == null)
            {
                return NotFound();
            }
            return Ok(user);
        }

        [HttpPost("Create")]
        public async Task<ActionResult> Create([FromBody] Conversation conversation)
        {
            await _conversationAppService.AddAsync(conversation);
            return CreatedAtAction(nameof(GetById), new { id = conversation.Id }, conversation);
        }

        [HttpPut("Update/{id}")]
        public async Task<ActionResult> Update(int id, [FromBody] Conversation conversation)
        {
            if (id != conversation.Id)
            {
                return BadRequest();
            }
            await _conversationAppService.UpdateAsync(conversation);
            return NoContent();
        }

        [HttpDelete("Delete/{id}")]
        public async Task<ActionResult> Delete(int id)
        {
            await _conversationAppService.DeleteAsync(id);
            return NoContent();
        }

    }
}
