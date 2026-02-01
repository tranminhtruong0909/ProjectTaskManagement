using ProjectTaskManagement.Domain.Entities;
using ProjectTaskManagement.Infrastructure.Base.Interface;
using ProjectTaskManagement.Infrastructure.Interfaces;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ProjectTaskManagement.Application.Services.Workspaces
{
    public class WorkspaceAppService: IWorkspaceAppService
    {
        private readonly IWorkspaceRepository _workspaceRepository;
        public WorkspaceAppService(IWorkspaceRepository workspaceRepository)
        {
            _workspaceRepository = workspaceRepository;
        }

        Task IRepository<Workspace>.AddAsync(Workspace entity)
        {
            return _workspaceRepository.AddAsync(entity);
        }

        Task IRepository<Workspace>.DeleteAsync(int id)
        {
            return _workspaceRepository.DeleteAsync(id);
        }

        IQueryable<Workspace> IRepository<Workspace>.GetAll()
        {
            return _workspaceRepository.GetAll();
        }

        Task<Workspace?> IRepository<Workspace>.GetByIdAsync(int id)
        {
            return _workspaceRepository.GetByIdAsync(id);
        }


        Task IRepository<Workspace>.UpdateAsync(Workspace entity)
        {
            return _workspaceRepository.UpdateAsync(entity);
        }

        public async Task<List<Workspace>> GetWorkspacesByUserIdAsync(int userId)
        {
            return await _workspaceRepository.GetWorkspacesByUserIdAsync(userId);
        }
    }
}
