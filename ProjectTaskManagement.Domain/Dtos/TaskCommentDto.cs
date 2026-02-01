using ProjectTaskManagement.Domain.Common;
using ProjectTaskManagement.Domain.Entities;
using System;

namespace ProjectTaskManagement.Domain.Dtos
{
    public class TaskCommentDto : BaseDto<int>
    {
        public int TaskId { get; set; }  // Giữ FK nếu cần, nhưng không cần navigation
        public int BoardMemberId { get; set; }
        public string Content { get; set; } = string.Empty;
    }
}