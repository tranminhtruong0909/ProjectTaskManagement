using ProjectTaskManagement.Domain.Common;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ProjectTaskManagement.Domain.Entities
{
    public class Checklist: BaseEntity<int>
    {
        public string Name { get; set; }
        public int TaskId { get; set; }
        public virtual TaskItem Task { get; set; }
        public virtual ICollection<ChecklistItem> Items { get; set; }
    }
}
