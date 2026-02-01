using Microsoft.EntityFrameworkCore;
using ProjectTaskManagement.Domain.Entities;
using ProjectTaskManagement.Infrastructure.Base.Repositories;
using ProjectTaskManagement.Infrastructure.Interfaces;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ProjectTaskManagement.Infrastructure.Repositories.Workspaces
{
    public class WorkspacesRepository: Repository<Workspace>, IWorkspaceRepository
    {
        public WorkspacesRepository(ApplicationDbContext context) : base(context)
        {

        }
        public async Task<List<Workspace>> GetWorkspacesByUserIdAsync(int userId)
        {
            return await _context.Workspaces
                .Where(w => w.OwnerId == userId)
                // Bỏ .Include(w => w.Owner)
                .OrderByDescending(w => w.CreatedAt)
                .ToListAsync();
        }
    }
}
