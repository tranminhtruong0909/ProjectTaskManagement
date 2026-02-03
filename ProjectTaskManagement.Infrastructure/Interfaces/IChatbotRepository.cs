using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ProjectTaskManagement.Infrastructure.Interfaces
{
    public interface IChatbotRepository
    {
        Task<string> ProcessUserQuestionAsync(string prompt);
        Task<string> DetectTopicFromQuestionAsync(string question);
        Task<string> CallGeminiAsync(string prompt);
    }
}
