using ProjectTaskManagement.Domain.Common;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ProjectTaskManagement.Domain.Entities
{
    public class Notification: BaseEntity<int>
    {
        public int UserId { get; set; }
        public string Type { get; set; }  
        public string Title { get; set; }
        public string Message { get; set; }
        public bool IsRead { get; set; } = false;
        public int? RelatedTaskId { get; set; }
        public int? RelatedBoardId { get; set; }

        public virtual User User { get; set; }
        public virtual TaskItem RelatedTask { get; set; }
        public virtual Board RelatedBoard { get; set; }
    }
}
