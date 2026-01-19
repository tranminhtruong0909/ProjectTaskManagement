using Microsoft.EntityFrameworkCore;
using ProjectTaskManagement.Domain.Entities;
using ProjectTaskManagement.Infrastructure.Base.Repositories;
using ProjectTaskManagement.Infrastructure.Interfaces;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ProjectTaskManagement.Infrastructure.Repositories.BoardMembers
{
    public class BoardMemberRepository: Repository<BoardMember>, IBoardMemberRepository
    {
        public BoardMemberRepository(ApplicationDbContext context) : base(context)
        {
        }

        public async Task<List<BoardMember>> GetBoardMembersByBoardIdAsync(int boardId)
        {
            return await _context.BoardMembers
                .Where(b => b.BoardId == boardId)
                .ToListAsync();
        }
    }
}
