
using ProjectTaskManagement.Domain.Entities;
using ProjectTaskManagement.Infrastructure.Base.Interface;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using ProjectTaskManagement.Domain.Dtos;

namespace ProjectTaskManagement.Application.Services.TaskItems
{
    public interface ITaskItemAppService:IRepository<TaskItem>
    {
        //Task<List<TaskItem>> GetTaskItemsByTaskListIdAsync(int taskListId);
        Task<List<TaskItemDto>> GetTaskItemsByTaskListIdAsync(int taskListId);
    }
}
