using System;
using ProjectTaskManagement.Domain.Common;

namespace ProjectTaskManagement.Domain.Dtos
{
    public class AttachmentDto : BaseDto<int>
    {
        public int TaskId { get; set; }
        public int BoardMemberId { get; set; }
        public string Filename { get; set; } = string.Empty;
        public string OriginalFilename { get; set; } = string.Empty;
        public string FileUrl { get; set; } = string.Empty;
        public long FileSize { get; set; }
        public string MimeType { get; set; } = string.Empty;
        public DateTime UploadedAt { get; set; }

      
    }
}