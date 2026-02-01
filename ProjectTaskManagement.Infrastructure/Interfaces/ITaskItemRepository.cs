//using ProjectTaskManagement.Host.Dtos;
using ProjectTaskManagement.Domain.Entities;
using ProjectTaskManagement.Infrastructure.Base.Interface;
using System.Collections.Generic;
using System.Threading.Tasks;
using ProjectTaskManagement.Domain.Dtos;

namespace ProjectTaskManagement.Infrastructure.Interfaces
{
    public interface ITaskItemRepository:IRepository<TaskItem>
    {
        //Task<List<TaskItem>> GetTaskItemsByTaskListIdAsync(int taskListId);
        Task<List<TaskItemDto>> GetTaskItemsByTaskListIdAsync(int taskListId);
    }
}
