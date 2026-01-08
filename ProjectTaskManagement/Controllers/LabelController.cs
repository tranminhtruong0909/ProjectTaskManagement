using Microsoft.AspNetCore.Mvc;
using ProjectTaskManagement.Application.Services.Labels;
using ProjectTaskManagement.Domain.Entities;

namespace ProjectTaskManagement.Host.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class LabelController : ControllerBase
    {
        private readonly ILabelAppService _labelAppService;
        public LabelController(ILabelAppService labelAppService)
        {
            _labelAppService = labelAppService;
        }
        [HttpGet("GetAll")]
        public ActionResult<List<Label>> GetAll()
        {
            var users = _labelAppService.GetAll();
            return Ok(users);
        }

        [HttpGet("GetById/{id}")]
        public async Task<ActionResult<Label>> GetById(int id)
        {
            var user = await _labelAppService.GetByIdAsync(id);
            if (user == null)
            {
                return NotFound();
            }
            return Ok(user);
        }

        [HttpPost("Create")]
        public async Task<ActionResult> Create([FromBody] Label label)
        {
            await _labelAppService.AddAsync(label);
            return CreatedAtAction(nameof(GetById), new { id = label.Id }, label);
        }

        [HttpPut("Update/{id}")]
        public async Task<ActionResult> Update(int id, [FromBody] Label label)
        {
            if (id != label.Id)
            {
                return BadRequest();
            }
            await _labelAppService.UpdateAsync(label);
            return NoContent();
        }

        [HttpDelete("Delete/{id}")]
        public async Task<ActionResult> Delete(int id)
        {
            await _labelAppService.DeleteAsync(id);
            return NoContent();
        }


    }
}
