using ProjectTaskManagement.Domain.Common;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ProjectTaskManagement.Domain.Entities
{
    public class BoardMember : BaseEntity<int>
    {
        public int BoardId { get; set; }
        public int UserId { get; set; }
        public string Role { get; set; } = "member";
        public DateTime JoinedAt { get; set; } = DateTime.UtcNow;

        public virtual Board? Board { get; set; }
        public virtual User? User { get; set; }
    }
}
