using ProjectTaskManagement.Domain.Entities;
using ProjectTaskManagement.Infrastructure.Interfaces;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ProjectTaskManagement.Application.Services.TaskComments
{
    public class TaskCommentAppService: ITaskCommentAppService
    {
        private readonly ITaskCommentRepository _taskCommentRepository;
        public TaskCommentAppService (ITaskCommentRepository taskCommentRepository)
        {
            _taskCommentRepository = taskCommentRepository; 
        }

        public Task AddAsync(TaskComment entity)
        {
            return _taskCommentRepository.AddAsync(entity);
        }

        public Task DeleteAsync(int id)
        {
            return _taskCommentRepository.DeleteAsync(id);
        }

        public IQueryable<TaskComment> GetAll()
        {
            return _taskCommentRepository.GetAll();
        }

        public Task<TaskComment?> GetByIdAsync(int id)
        {
            return _taskCommentRepository.GetByIdAsync(id);
        }

        public Task<List<TaskComment>> GetByTaskItemIdAsync(int taskItemId)
        {
            return _taskCommentRepository.GetByTaskItemIdAsync(taskItemId);
        }

        public Task UpdateAsync(TaskComment entity)
        {
            return _taskCommentRepository.UpdateAsync(entity);
        }
    }
}
