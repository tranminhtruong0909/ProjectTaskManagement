using ProjectTaskManagement.Domain.Entities;
using ProjectTaskManagement.Infrastructure.Interfaces;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ProjectTaskManagement.Application.Services.TaskAssignees
{
    public class TaskAssigneeAppService: ITaskAssigneeAppService
    {
        private readonly ITaskAssigneeRepository _taskAssigneeRepository;
        public TaskAssigneeAppService (ITaskAssigneeRepository taskAssigneeRepository)
        {
            _taskAssigneeRepository = taskAssigneeRepository;   
        }

        public Task AddAsync(TaskAssignee entity)
        {
            return _taskAssigneeRepository.AddAsync(entity);
        }

        public Task DeleteAsync(int id)
        {
            return _taskAssigneeRepository.DeleteAsync(id);
        }

        public IQueryable<TaskAssignee> GetAll()
        {
            return _taskAssigneeRepository.GetAll();    
        }

        public Task<TaskAssignee?> GetByIdAsync(int id)
        {
            return _taskAssigneeRepository.GetByIdAsync(id);
        }



        public Task UpdateAsync(TaskAssignee entity)
        {
            return _taskAssigneeRepository.UpdateAsync(entity);
        }

        public Task<List<TaskAssignee>> GetByTaskItemIdAsync(int taskItemId)
        {
            return _taskAssigneeRepository.GetByTaskItemIdAsync(taskItemId);
        }
    }
}
