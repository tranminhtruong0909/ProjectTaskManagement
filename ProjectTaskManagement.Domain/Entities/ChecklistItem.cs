using ProjectTaskManagement.Domain.Common;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ProjectTaskManagement.Domain.Entities
{
    public class ChecklistItem: BaseEntity<int>
    {
        public int ChecklistId { get; set; }
        public string Name { get; set; }
        public bool IsChecked { get; set; } = false;
        public int Order { get; set; }
        public DateTime? DueDate { get; set; }
        public int? AssignedUserId { get; set; }

        public virtual Checklist Checklist { get; set; }
        public virtual User AssignedUser { get; set; }
    }
}
