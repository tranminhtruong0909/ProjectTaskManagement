using ProjectTaskManagement.Domain.Common;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ProjectTaskManagement.Domain.Entities
{
    public class TaskItem: BaseEntity<int>
    {
        public string Name { get; set; }
        public string? Description { get; set; }
        public int ListId { get; set; }
        public int Order { get; set; }
        //public DateTime? DueDate { get; set; }
        public bool IsCompleted { get; set; } = false;
        public string? Labels { get; set; }
        public virtual TaskList? List { get; set; }
        public virtual ICollection<TaskAssignee>? Assignees { get; set; }
        public virtual ICollection<TaskComment>? Comments { get; set; } = new List<TaskComment>();
        public virtual ICollection<Attachment>? Attachments { get; set; } = new List<Attachment>();
        public DateTime? StartDate { get; set; }
        public DateTime? EndDate { get; set; }
    }
}
