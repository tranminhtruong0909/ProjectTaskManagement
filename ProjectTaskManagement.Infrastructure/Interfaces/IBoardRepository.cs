using ProjectTaskManagement.Application.Services.Boards.Dtos;
using ProjectTaskManagement.Domain.Entities;
using ProjectTaskManagement.Infrastructure.Base.Interface;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ProjectTaskManagement.Infrastructure.Interfaces
{
    public interface IBoardRepository: IRepository<Board>
    {
        Task<List<Board>> GetBoardsByWorkspaceIdAsync(int workspaceId);
        Task<List<Board>> GetBoardsByUserIdAsync(int userId);
    }
}
