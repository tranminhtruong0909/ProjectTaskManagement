using ProjectTaskManagement.Domain.Common;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ProjectTaskManagement.Domain.Entities
{
    public class TaskComment : BaseEntity<int>
    {
        public int TaskId { get; set; }
        public int BoardMemberId { get; set; }
        public string Content { get; set; }

        public virtual TaskItem? Task { get; set; }
        public virtual BoardMember? BoardMember { get; set; }
    }
}
