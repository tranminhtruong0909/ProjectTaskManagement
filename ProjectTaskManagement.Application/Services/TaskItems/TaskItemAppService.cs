using ProjectTaskManagement.Domain.Entities;
using ProjectTaskManagement.Infrastructure.Base.Interface;
using ProjectTaskManagement.Infrastructure.Interfaces;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using ProjectTaskManagement.Domain.Dtos;

namespace ProjectTaskManagement.Application.Services.TaskItems
{
    public class TaskItemAppService: ITaskItemAppService
    {
        private readonly ITaskItemRepository _taskItemRepository;
        public TaskItemAppService(ITaskItemRepository taskItemRepository)
        {
            _taskItemRepository = taskItemRepository;   
        }

        Task IRepository<TaskItem>.AddAsync(TaskItem entity)
        {
            return _taskItemRepository.AddAsync(entity);    
        }

        Task IRepository<TaskItem>.DeleteAsync(int id)
        {
            return (_taskItemRepository.DeleteAsync(id));   
        }

        IQueryable<TaskItem> IRepository<TaskItem>.GetAll()
        {
            return _taskItemRepository.GetAll(); 
        }

        Task<TaskItem?> IRepository<TaskItem>.GetByIdAsync(int id)
        {
            return _taskItemRepository.GetByIdAsync(id);
        }


        Task IRepository<TaskItem>.UpdateAsync(TaskItem entity)
        {
            return _taskItemRepository.UpdateAsync(entity);
        }
        public Task<List<TaskItemDto>> GetTaskItemsByTaskListIdAsync(int taskListId)
        {
            return _taskItemRepository.GetTaskItemsByTaskListIdAsync(taskListId);
        }
    }
}
