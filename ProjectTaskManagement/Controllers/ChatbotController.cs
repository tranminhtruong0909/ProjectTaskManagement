using Microsoft.AspNetCore.Mvc;
using ProjectTaskManagement.Application.Services.Chatbot;
using ProjectTaskManagement.Domain.Common;
using static ProjectTaskManagement.Application.Services.Chatbot.Dtos.GeminiChatModels;

namespace ProjectTaskManagement.Host.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ChatbotController: ControllerBase
    {
        private readonly IChatbotAppService _chatbotAppService;
        public ChatbotController(IChatbotAppService chatbotAppService)
        {
            _chatbotAppService = chatbotAppService;
        }

        [HttpPost("Process-user-question")]
        public async Task<ActionResult> ProcessUserQuestionAsync(ChatRequest request)
        {
            var result = await _chatbotAppService.ProcessUserQuestionAsync(request.Prompt);
            return Ok(new BaseResponseV2<dynamic>(true, result));
        }
    }
}
