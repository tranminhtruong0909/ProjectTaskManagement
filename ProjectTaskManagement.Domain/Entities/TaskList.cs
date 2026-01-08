using ProjectTaskManagement.Domain.Common;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ProjectTaskManagement.Domain.Entities
{
    public class TaskList: BaseEntity<int>
    {
        public string Name { get; set; }
        public int BoardId { get; set; }
        public int Order { get; set; }

        public virtual Board? Board { get; set; }
        public virtual ICollection<TaskItem>? Tasks { get; set; }
    }
}
