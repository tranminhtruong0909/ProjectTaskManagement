using Microsoft.EntityFrameworkCore;
using ProjectTaskManagement.Domain.Entities;
using ProjectTaskManagement.Infrastructure.Base.Repositories;
using ProjectTaskManagement.Infrastructure.Interfaces;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ProjectTaskManagement.Infrastructure.Repositories.TaskComments
{
    public class TaskCommentRepository: Repository<TaskComment>, ITaskCommentRepository
    {
        public TaskCommentRepository(ApplicationDbContext context) : base(context) { }
        public async Task<List<TaskComment>> GetByTaskItemIdAsync(int taskItemId)
        {
            return await _context.TaskComments
                .Where(x => x.TaskId == taskItemId)
                .Include(x => x.BoardMember)
                .ToListAsync();
        }
    }
}
