using ProjectTaskManagement.Domain.Common;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ProjectTaskManagement.Domain.Entities
{
    public class TaskLabel: BaseEntity<int>
    {
        public int TaskId { get; set; }
        public int LabelId { get; set; }

        public virtual TaskItem Task { get; set; }
        public virtual Label Label { get; set; }
    }
}
