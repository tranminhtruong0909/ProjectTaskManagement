using ProjectTaskManagement.Domain.Entities;
using ProjectTaskManagement.Infrastructure.Interfaces;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ProjectTaskManagement.Application.Services.Conversations
{
    public class ConversationAppService : IConversationAppService
    {
        private readonly IConversationRepository _conversationRepository;
        public ConversationAppService(IConversationRepository conversationRepository)
        {
            _conversationRepository = conversationRepository;
        }

        public Task AddAsync(Conversation entity)
        {
            return _conversationRepository.AddAsync(entity);
        }

        public Task DeleteAsync(int id)
        {
            return _conversationRepository.DeleteAsync(id);
        }

        public IQueryable<Conversation> GetAll()
        {
            return _conversationRepository.GetAll();
        }

        public Task<Conversation?> GetByIdAsync(int id)
        {
            return _conversationRepository.GetByIdAsync(id);    
        }


        public Task UpdateAsync(Conversation entity)
        {
            return _conversationRepository.UpdateAsync(entity); 
        }
    }
}
