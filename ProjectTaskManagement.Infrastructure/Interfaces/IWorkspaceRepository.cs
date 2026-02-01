using ProjectTaskManagement.Domain.Entities;
using ProjectTaskManagement.Infrastructure.Base.Interface;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Linq.Expressions;
using System.Text;
using System.Threading.Tasks;

namespace ProjectTaskManagement.Infrastructure.Interfaces
{
    public interface IWorkspaceRepository: IRepository<Workspace>
    {
        Task<List<Workspace>> GetWorkspacesByUserIdAsync(int userId);

    }
}
