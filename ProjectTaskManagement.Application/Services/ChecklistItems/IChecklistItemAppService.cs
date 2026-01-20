using ProjectTaskManagement.Domain.Entities;
using ProjectTaskManagement.Infrastructure.Base.Interface;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ProjectTaskManagement.Application.Services.ChecklistItems
{
    public interface IChecklistItemAppService:IRepository<ChecklistItem>
    {
        Task<List<ChecklistItem>> GetByTaskItemIdAsync(int taskItemId);
    }
}
