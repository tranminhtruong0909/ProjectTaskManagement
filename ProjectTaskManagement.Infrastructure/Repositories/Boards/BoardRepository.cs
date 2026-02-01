using Microsoft.EntityFrameworkCore;
using ProjectTaskManagement.Domain.Entities;
using ProjectTaskManagement.Infrastructure.Base.Repositories;
using ProjectTaskManagement.Infrastructure.Interfaces;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ProjectTaskManagement.Infrastructure.Repositories.Boards
{
    public class BoardRepository: Repository<Board>, IBoardRepository
    {
        public BoardRepository(ApplicationDbContext context) : base(context)
        {
        }

        public async Task<List<Board>> GetBoardsByWorkspaceIdAsync(int workspaceId)
        {
            return await _context.Boards
                .Where(b => b.WorkspaceId == workspaceId)
                .ToListAsync();
        }

        public async Task<List<Board>> GetBoardsByUserIdAsync(int userId)
        {
            return await _context.Boards
                .Where(b =>
                    !b.IsDeleted &&
                    (
                        b.Workspace.OwnerId == userId ||
                        b.BoardMembers.Any(bm => bm.UserId == userId && !bm.IsDeleted)
                    ))
                .OrderBy(b => b.Name)
                .ToListAsync();
        }
    }
}
