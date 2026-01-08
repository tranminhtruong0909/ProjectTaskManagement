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
    }
}
