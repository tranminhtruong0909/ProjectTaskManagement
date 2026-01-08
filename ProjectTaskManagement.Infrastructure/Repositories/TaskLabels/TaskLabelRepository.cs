using ProjectTaskManagement.Domain.Entities;
using ProjectTaskManagement.Infrastructure.Base.Repositories;
using ProjectTaskManagement.Infrastructure.Interfaces;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ProjectTaskManagement.Infrastructure.Repositories.TaskLabels
{
    public class TaskLabelRepository: Repository<TaskLabel>, ITaskLabelRepository
    {
        public TaskLabelRepository(ApplicationDbContext context) : base(context)
        {
        }
    }
}
