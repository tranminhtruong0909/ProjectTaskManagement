using ProjectTaskManagement.Application.Services.Boards.Dtos;
using ProjectTaskManagement.Domain.Entities;
using ProjectTaskManagement.Infrastructure.Base.Interface;
using ProjectTaskManagement.Infrastructure.Interfaces;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ProjectTaskManagement.Application.Services.Boards
{
    public class BoardAppService: IBoardAppService
    {
        private readonly IBoardRepository _boardRepository;
        private readonly IBoardMemberRepository _boardMemberRepository;
        public BoardAppService (IBoardRepository boardRepository, IBoardMemberRepository boardMemberRepository)
        {
            _boardRepository = boardRepository;
            _boardMemberRepository = boardMemberRepository;
        }

        Task IRepository<Board>.AddAsync(Board entity)
        {
            return _boardRepository.AddAsync(entity);
        }

        Task IRepository<Board>.DeleteAsync(int id)
        {
            return _boardRepository.DeleteAsync(id);
        }

        IQueryable<Board> IRepository<Board>.GetAll()
        {
            return _boardRepository.GetAll();
        }

        Task<Board?> IRepository<Board>.GetByIdAsync(int id)
        {
            return _boardRepository.GetByIdAsync(id);
        }



        Task IRepository<Board>.UpdateAsync(Board entity)
        {
            return _boardRepository.UpdateAsync(entity);
        }


        public Task<List<Board>> GetBoardsByWorkspaceIdAsync(int workspaceId)
        {
            return _boardRepository.GetBoardsByWorkspaceIdAsync(workspaceId);
        }

        public async Task<int> CreateBoardAsync(CreateBoardDto dto, int currentUserId)
        {
            var board = new Board
            {
                Name = dto.Name,
                WorkspaceId = dto.WorkspaceId,
                BackgroundImage = string.IsNullOrWhiteSpace(dto.BackgroundImageBase64)
                ? null
                : Convert.FromBase64String(dto.BackgroundImageBase64.Trim()),
                Description = dto.Description,
                BackgroundAnimation = dto.BackgroundAnimation
            };

            await _boardRepository.AddAsync(board);

            var boardMember = new BoardMember
            {
                BoardId = board.Id,
                UserId = currentUserId,
                Role = "Admin",
                CreatedBy = currentUserId
            };

            await _boardMemberRepository.AddAsync(boardMember);

            return board.Id;
        }

        public async Task<List<Board>> GetBoardsByUserIdAsync(int userId)
        {
            return await _boardRepository.GetBoardsByUserIdAsync(userId);
        }
    }
}
