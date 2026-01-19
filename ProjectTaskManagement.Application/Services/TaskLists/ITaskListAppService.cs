using ProjectTaskManagement.Domain.Entities;
using ProjectTaskManagement.Infrastructure.Base.Interface;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ProjectTaskManagement.Application.Services.TaskLists
{
    public interface ITaskListAppService: IRepository<TaskList>
    {
        Task<List<TaskList>> GetTaskListByBoardIdAsync(int boardId);
    }
}
