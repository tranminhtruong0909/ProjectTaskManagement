using Microsoft.EntityFrameworkCore;
using ProjectTaskManagement.Domain.Entities;
using ProjectTaskManagement.Infrastructure.Base.Repositories;
using ProjectTaskManagement.Infrastructure.Interfaces;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ProjectTaskManagement.Infrastructure.Repositories.TaskAssignees
{
    public class TaskAssigneeRepository: Repository<TaskAssignee>, ITaskAssigneeRepository
    {
        public TaskAssigneeRepository(ApplicationDbContext context) : base(context) { }

        public async Task<List<TaskAssignee>> GetByTaskItemIdAsync(int taskItemId)
        {
            return await _context.TaskAssignees
                .Where(x => x.TaskId == taskItemId)
                .Include(x => x.BoardMember)
                .ToListAsync();
        }

    }
}
