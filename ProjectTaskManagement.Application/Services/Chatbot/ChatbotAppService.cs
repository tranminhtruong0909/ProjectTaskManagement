using Microsoft.Extensions.Configuration;
using ProjectTaskManagement.Infrastructure.Interfaces;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Net.Http.Json;
using System.Text;
using System.Text.Json;
using System.Threading.Tasks;
using static ProjectTaskManagement.Application.Services.Chatbot.Dtos.GeminiChatModels;

namespace ProjectTaskManagement.Application.Services.Chatbot
{
    public class ChatbotAppService : IChatbotAppService
    {
        private readonly IConfiguration _config;
        private readonly IChatbotRepository _chatbotRepository;
        private readonly HttpClient _httpClient;

        private readonly Dictionary<string, Func<string, Task<string>>> _handlers;
        private readonly Dictionary<string, Func<string, Task<string>>> _projectActionHandlers;

        public ChatbotAppService(
            IConfiguration config,
            HttpClient httpClient,
            IChatbotRepository chatbotRepository
            )
        {
            _config = config;
            _httpClient = httpClient;
            _chatbotRepository = chatbotRepository;
            _handlers = new Dictionary<string, Func<string, Task<string>>>
            {
                //{ "thể loại", HandleCategoryAsync },
                //{ "truyện", HandleStoryAsync },
            };
        }

        /* --- Detect topic from question --- */
        //private async Task<string> DetectTopicFromQuestionAsync(string question)
        //{
        //    return await _chatbotRepository.DetectTopicFromQuestionAsync(question);
        //}

        public async Task<string> ProcessUserQuestionAsync(string userQuestion)
        {
            return await _chatbotRepository.ProcessUserQuestionAsync(userQuestion); 
        }


        /* --- Call chatbot --- */
        //private async Task<string> CallGeminiAsync(string prompt)
        //{
        //    return await _chatbotRepository.CallGeminiAsync(prompt);
        //}
    }
}
