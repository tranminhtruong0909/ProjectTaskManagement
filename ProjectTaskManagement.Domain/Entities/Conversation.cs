using ProjectTaskManagement.Domain.Common;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ProjectTaskManagement.Domain.Entities
{
    public class Conversation: BaseEntity<int>
    {
        public string Type { get; set; }  // direct, group, board_group
        public string? Name { get; set; }
        public string? Description { get; set; }
        public int? BoardId { get; set; }
        public bool IsActive { get; set; } = true;

        public virtual Board Board { get; set; }
        public virtual User Creator { get; set; }
        public virtual ICollection<ConversationParticipant> Participants { get; set; }
        public virtual ICollection<Message> Messages { get; set; }
    }
}
