using ProjectTaskManagement.Domain.Entities;
using ProjectTaskManagement.Infrastructure.Base.Repositories;
using ProjectTaskManagement.Infrastructure.Interfaces;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ProjectTaskManagement.Infrastructure.Repositories.Workspaces
{
    public class WorkspacesRepository: Repository<Workspace>, IWorkspaceRepository
    {
        public WorkspacesRepository(ApplicationDbContext context) : base(context)
        {
        }
    }
}
