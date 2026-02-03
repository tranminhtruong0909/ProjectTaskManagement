using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ProjectTaskManagement.Application.Services.Chatbot
{
    public interface IChatbotAppService
    {
        Task<string> ProcessUserQuestionAsync(string prompt);
    }
}
