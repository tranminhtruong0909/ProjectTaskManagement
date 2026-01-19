using ProjectTaskManagement.Domain.Entities;
using ProjectTaskManagement.Infrastructure.Base.Interface;
using ProjectTaskManagement.Infrastructure.Interfaces;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ProjectTaskManagement.Application.Services.TaskLists
{
    public class TaskListAppService: ITaskListAppService
    {
        private readonly ITaskListRepository _taskListRepository;
        public TaskListAppService(ITaskListRepository taskListRepository)
        {
            _taskListRepository = taskListRepository;
        }

        Task IRepository<TaskList>.AddAsync(TaskList entity)
        {
            return _taskListRepository.AddAsync(entity);
        }

        Task IRepository<TaskList>.DeleteAsync(int id)
        {
            return _taskListRepository.DeleteAsync(id);
        }

        IQueryable<TaskList> IRepository<TaskList>.GetAll()
        {
            return _taskListRepository.GetAll();
        }

        Task<TaskList?> IRepository<TaskList>.GetByIdAsync(int id)
        {
            return _taskListRepository.GetByIdAsync(id);
        }

        Task IRepository<TaskList>.UpdateAsync(TaskList entity)
        {
            return _taskListRepository.UpdateAsync(entity); 
        }

        public Task<List<TaskList>> GetTaskListByBoardIdAsync(int boardId)
        {
            return _taskListRepository.GetTaskListByBoardIdAsync (boardId);
        }
    }
}
