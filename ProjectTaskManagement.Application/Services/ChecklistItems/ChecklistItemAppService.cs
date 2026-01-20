using ProjectTaskManagement.Domain.Entities;
using ProjectTaskManagement.Infrastructure.Interfaces;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ProjectTaskManagement.Application.Services.ChecklistItems
{
    public class ChecklistItemAppService: IChecklistItemAppService
    {
        private readonly IChecklistItemRepository _checklistItemRepository;
        public ChecklistItemAppService(IChecklistItemRepository checklistItemRepository)
        {
            _checklistItemRepository = checklistItemRepository;
        }

        public Task AddAsync(ChecklistItem entity)
        {
            return _checklistItemRepository.AddAsync(entity);
        }

        public Task DeleteAsync(int id)
        {
            return _checklistItemRepository.DeleteAsync(id);
        }

        public IQueryable<ChecklistItem> GetAll()
        {
            return _checklistItemRepository.GetAll();   
        }

        public Task<ChecklistItem?> GetByIdAsync(int id)
        {
            return _checklistItemRepository.GetByIdAsync(id);   
        }

        public Task<List<ChecklistItem>> GetByTaskItemIdAsync(int taskItemId)
        {
            return _checklistItemRepository.GetByTaskItemIdAsync(taskItemId);
        }

        public Task UpdateAsync(ChecklistItem entity)
        {
            return _checklistItemRepository.UpdateAsync(entity);
        }
    }
}
