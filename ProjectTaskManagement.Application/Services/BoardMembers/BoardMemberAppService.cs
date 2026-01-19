using ProjectTaskManagement.Domain.Entities;
using ProjectTaskManagement.Infrastructure.Base.Interface;
using ProjectTaskManagement.Infrastructure.Interfaces;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ProjectTaskManagement.Application.Services.BoardMembers
{
    public class BoardMemberAppService: IBoardMemberAppService
    {
        private readonly IBoardMemberRepository _boardMemberRepository;
        public BoardMemberAppService(IBoardMemberRepository boardMemberRepository)
        {
            _boardMemberRepository = boardMemberRepository;
        }

        Task IRepository<BoardMember>.AddAsync(BoardMember entity)
        {
            return _boardMemberRepository.AddAsync(entity);
        }

        Task IRepository<BoardMember>.DeleteAsync(int id)
        {
            return _boardMemberRepository.DeleteAsync(id);
        }

        IQueryable<BoardMember> IRepository<BoardMember>.GetAll()
        {
            return _boardMemberRepository.GetAll();
        }

        Task<BoardMember?> IRepository<BoardMember>.GetByIdAsync(int id)
        {
            return _boardMemberRepository.GetByIdAsync(id);
        }


        Task IRepository<BoardMember>.UpdateAsync(BoardMember entity)
        {
            return _boardMemberRepository.UpdateAsync(entity);
        }

        public Task<List<BoardMember>> GetBoardMembersByBoardIdAsync(int boardId)
        {
            return _boardMemberRepository.GetBoardMembersByBoardIdAsync(boardId);
        }

    }
}
