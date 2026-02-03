using Google.GenAI;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using ProjectTaskManagement.Infrastructure.Interfaces;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Net.Http.Json;
using System.Text;
using System.Text.Json;
using System.Threading.Tasks;
using static ProjectTaskManagement.Infrastructure.Repositories.Chatbot.Dtos.GeminiChatModels;

namespace ProjectTaskManagement.Infrastructure.Repositories.Chatbot
{
    public class ChatbotRepository: IChatbotRepository
    {
        private readonly IConfiguration _config;
        private readonly HttpClient _httpClient;
        private readonly ITaskItemRepository _taskItemRepository;

        private readonly Dictionary<string, Func<string, Task<string>>> _handlers;
        private readonly Dictionary<string, Func<string, Task<string>>> _projectActionHandlers;

        public ChatbotRepository(
            IConfiguration config,
            HttpClient httpClient,
            ITaskItemRepository taskItemRepository
            )
        {
            _config = config;
            _httpClient = httpClient;
            _taskItemRepository = taskItemRepository;
            _handlers = new Dictionary<string, Func<string, Task<string>>>
            {
                { "task item", HandleTaskItemAsync },
                //{ "truyện", HandleStoryAsync },
            };
        }

        /* --- Detect topic from question --- */
        public async Task<string> DetectTopicFromQuestionAsync(string question)
        {
            var possibleTopics = string.Join(", ", _handlers.Keys); // ví dụ: "thể loại, giới thiệu, chính sách"

            string prompt = $@"
                            Bạn là một hệ thống phân loại chủ đề câu hỏi cho trợ lý ảo về website quản lý task trong dự án.

                            Các chủ đề hỗ trợ gồm: {possibleTopics}

                            Câu hỏi người dùng: ""{question}""

                            → Hãy xác định câu hỏi này thuộc chủ đề nào trong các chủ đề trên. 
                            Chỉ trả về duy nhất một từ khóa là tên chủ đề (không giải thích, không thêm ký tự khác). 
                            Nếu không rõ thì trả về: khác.";

            var topic = await CallGeminiAsync(prompt);

            topic = topic?.ToLower().Trim();

            return _handlers.ContainsKey(topic) ? topic : "khác";
        }

        public async Task<string> ProcessUserQuestionAsync(string userQuestion)
        {
            string topic = await DetectTopicFromQuestionAsync(userQuestion);

            if (_handlers.TryGetValue(topic, out var handler))
            {
                return await handler(userQuestion);
            }

            return "Xin lỗi, trợ lý chỉ hỗ trợ các câu hỏi liên quan đến website.";
        }


        /* --- Call chatbot --- */
        public async Task<string> CallGeminiAsync(string prompt)
        {
            try
            {
                var client = new Client();

                var response = await client.Models.GenerateContentAsync(
                    model: "gemini-3-flash-preview",
                    contents: prompt
                );

                return response?
                    .Candidates?
                    .FirstOrDefault()?
                    .Content?
                    .Parts?
                    .FirstOrDefault()?
                    .Text
                    ?? "Không có phản hồi từ Gemini.";
            }
            catch (Exception ex)
            {
                // log ex nếu cần
                return $"Lỗi khi gọi Gemini: {ex.Message}";
            }
        }

        /* --- Handle topic function (Category)  --- */
        private async Task<string> HandleTaskItemAsync(string userQuestion)
        {
            var genres = await _taskItemRepository.GetAll().ToListAsync();

            if (genres == null || !genres.Any())
                return "Hiện chưa có dữ liệu về thể task item.";

            string genreInfo = string.Join("\n", genres.Select(t =>
                $"- {t.Name}" +
                $"{(t.IsCompleted ? " (Đã hoàn thành)" : " (Chưa hoàn thành)")}" +
                $"{(string.IsNullOrWhiteSpace(t.Description) ? "" : $": {t.Description}")}"
            ));

            string prompt = $"""
                            Dưới đây là dữ liệu các task item của website:

                            {genreInfo}

                            Người dùng hỏi: "{userQuestion}"

                            Yêu cầu:
                            - Chỉ trả lời dựa vào danh sách trên.
                            - Trình bày rõ ràng: mỗi thể loại phải nằm trên **một dòng riêng**, sử dụng gạch đầu dòng (-).
                            - Không sử dụng các ký tự định dạng như **, *, _, ``, hoặc emoji.
                            - Giữ văn phong thân thiện, súc tích, dễ đọc.

                            ==> Trả lời:
                            """;

            return await CallGeminiAsync(prompt);
        }
    }
}
