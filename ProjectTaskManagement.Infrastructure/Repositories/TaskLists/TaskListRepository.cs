using Microsoft.EntityFrameworkCore;
using ProjectTaskManagement.Domain.Entities;
using ProjectTaskManagement.Infrastructure.Base.Repositories;
using ProjectTaskManagement.Infrastructure.Interfaces;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ProjectTaskManagement.Infrastructure.Repositories.TaskLists
{
    public class TaskListRepository: Repository<TaskList>, ITaskListRepository
    {
        public TaskListRepository(ApplicationDbContext context) : base(context)
        {
        }

        public async Task<List<TaskList>> GetTaskListByBoardIdAsync(int boardId)
        {
            return await _context.TaskLists
                .Where(b => b.BoardId == boardId)
                .ToListAsync();
        }
    }
}
