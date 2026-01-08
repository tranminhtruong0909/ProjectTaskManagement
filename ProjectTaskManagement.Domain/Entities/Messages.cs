using ProjectTaskManagement.Domain.Common;
using ProjectTaskManagement.Domain.Enum;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ProjectTaskManagement.Domain.Entities
{
    public class Message : BaseEntity<int>
    {
        public int ConversationId { get; set; }
        public int SenderId { get; set; }
        public string Content { get; set; }
        public MessageType MessageType { get; set; } = MessageType.Text; 
        public string? FileUrl { get; set; }
        public string? FileName { get; set; }
        public long? FileSize { get; set; }
        public int? ReplyToMessageId { get; set; }
        public virtual Conversation Conversation { get; set; }
        public virtual User Sender { get; set; }
        public virtual Message ReplyToMessage { get; set; }
    }
}
