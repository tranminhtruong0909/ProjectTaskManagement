using ProjectTaskManagement.Domain.Entities;
using ProjectTaskManagement.Infrastructure.Interfaces;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ProjectTaskManagement.Application.Services.ConversationParticipants
{
    public class ConversationParticipantAppService: IConversationParticipantAppService
    {
        private readonly IConversationParticipantRepository _conversationParticipantRepository;
        public ConversationParticipantAppService(IConversationParticipantRepository conversationParticipantRepository)
        {
            _conversationParticipantRepository = conversationParticipantRepository;
        }

        public Task AddAsync(ConversationParticipant entity)
        { 
            return _conversationParticipantRepository.AddAsync(entity);
        }

        public Task DeleteAsync(int id)
        {
            return _conversationParticipantRepository.DeleteAsync(id);
        }

        public IQueryable<ConversationParticipant> GetAll()
        {
            return _conversationParticipantRepository.GetAll();
        }

        public Task<ConversationParticipant?> GetByIdAsync(int id)
        {
            return _conversationParticipantRepository.GetByIdAsync(id);
        }



        public Task UpdateAsync(ConversationParticipant entity)
        {
            return _conversationParticipantRepository.UpdateAsync(entity);  
        }
    }
}
