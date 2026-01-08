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
        public BoardAppService (IBoardRepository boardRepository)
        {
            _boardRepository = boardRepository;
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
    }
}
