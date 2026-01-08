using ProjectTaskManagement.Domain.Entities;
using ProjectTaskManagement.Infrastructure.Base.Interface;
using ProjectTaskManagement.Infrastructure.Interfaces;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ProjectTaskManagement.Application.Services.TaskLabels
{
    public class TaskLabelAppService: ITaskLabelAppService
    {
        private readonly ITaskLabelRepository _taskLabelRepository;
        public TaskLabelAppService(ITaskLabelRepository taskLabelRepository)
        {
            _taskLabelRepository = taskLabelRepository; 
        }

        Task IRepository<TaskLabel>.AddAsync(TaskLabel entity)
        {
            return _taskLabelRepository.AddAsync(entity);   
        }

        Task IRepository<TaskLabel>.DeleteAsync(int id)
        {
            return _taskLabelRepository.DeleteAsync(id);
        }

        IQueryable<TaskLabel> IRepository<TaskLabel>.GetAll()
        {
            throw new NotImplementedException();
        }

        Task<TaskLabel?> IRepository<TaskLabel>.GetByIdAsync(int id)
        {
            return _taskLabelRepository.GetByIdAsync(id);
        }

        Task IRepository<TaskLabel>.UpdateAsync(TaskLabel entity)
        {
            return _taskLabelRepository.UpdateAsync(entity);
        }
    }
}
