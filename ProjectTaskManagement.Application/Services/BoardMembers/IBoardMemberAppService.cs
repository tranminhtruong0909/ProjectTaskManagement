using ProjectTaskManagement.Domain.Entities;
using ProjectTaskManagement.Infrastructure.Base.Interface;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ProjectTaskManagement.Application.Services.BoardMembers
{
    public interface IBoardMemberAppService: IRepository<BoardMember>
    {
        Task<List<BoardMember>> GetBoardMembersByBoardIdAsync(int boardId);
    }
}
