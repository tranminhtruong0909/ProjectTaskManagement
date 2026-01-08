using Microsoft.AspNetCore.Mvc;
using ProjectTaskManagement.Application.Services.ConversationParticipants;
using ProjectTaskManagement.Domain.Entities;

namespace ProjectTaskManagement.Host.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ConversationParticipantController : ControllerBase
    {
        private readonly ConversationParticipantAppService _conversationParticipantAppService;
        public ConversationParticipantController (ConversationParticipantAppService conversationParticipantAppService)
        {
            _conversationParticipantAppService = conversationParticipantAppService; 
        }
        [HttpGet("GetAll")]
        public ActionResult<List<ConversationParticipant>> GetAll()
        {
            var users = _conversationParticipantAppService.GetAll();
            return Ok(users);
        }

        [HttpGet("GetById/{id}")]
        public async Task<ActionResult<ConversationParticipant>> GetById(int id)
        {
            var user = await _conversationParticipantAppService.GetByIdAsync(id);
            if (user == null)
            {
                return NotFound();
            }
            return Ok(user);
        }

        [HttpPost("Create")]
        public async Task<ActionResult> Create([FromBody] ConversationParticipant conversationParticipant)
        {
            await _conversationParticipantAppService.AddAsync(conversationParticipant);
            return CreatedAtAction(nameof(GetById), new { id = conversationParticipant.Id }, conversationParticipant);
        }

        [HttpPut("Update/{id}")]
        public async Task<ActionResult> Update(int id, [FromBody] ConversationParticipant conversationParticipant)
        {
            if (id != conversationParticipant.Id)
            {
                return BadRequest();
            }
            await _conversationParticipantAppService.UpdateAsync(conversationParticipant);
            return NoContent();
        }

        [HttpDelete("Delete/{id}")]
        public async Task<ActionResult> Delete(int id)
        {
            await _conversationParticipantAppService.DeleteAsync(id);
            return NoContent();
        }

    }
}
