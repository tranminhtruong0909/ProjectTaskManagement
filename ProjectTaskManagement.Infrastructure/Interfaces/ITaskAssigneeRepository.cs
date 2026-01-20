using ProjectTaskManagement.Domain.Entities;
using ProjectTaskManagement.Infrastructure.Base.Interface;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ProjectTaskManagement.Infrastructure.Interfaces
{
    public interface ITaskAssigneeRepository: IRepository<TaskAssignee>
    {
        Task<List<TaskAssignee>> GetByTaskItemIdAsync(int taskItemId);
    }
}
