using ProjectTaskManagement.Domain.Common;
using System;
using System.Collections.Generic;


namespace ProjectTaskManagement.Domain.Dtos
{
    public class TaskItemDto : BaseDto<int>
    {
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public string? Description { get; set; }
        public int ListId { get; set; }
        public int Order { get; set; }
        public bool IsCompleted { get; set; }
        public string? Labels { get; set; }
        public DateTime? StartDate { get; set; }
        public DateTime? EndDate { get; set; }

        public List<TaskCommentDto> Comments { get; set; } = new List<TaskCommentDto>();
        public List<TaskAssigneeDto> Assignees { get; set; } = new List<TaskAssigneeDto>();
        public List<AttachmentDto> Attachments { get; set; } = new List<AttachmentDto>();
    }
}
