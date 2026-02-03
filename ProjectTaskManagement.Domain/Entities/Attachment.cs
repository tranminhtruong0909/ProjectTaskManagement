using ProjectTaskManagement.Domain.Common;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ProjectTaskManagement.Domain.Entities
{
    public class Attachment : BaseEntity<int>
    {
        public int TaskId { get; set; }
        public int BoardMemberId { get; set; }
        public string Filename { get; set; }
        public string OriginalFilename { get; set; }
        public string? FileUrl { get; set; }
        public long FileSize { get; set; }
        public string MimeType { get; set; }
        public DateTime UploadedAt { get; set; } = DateTime.UtcNow;
        public virtual TaskItem? Task { get; set; }
        public virtual BoardMember? BoardMember { get; set; }
    }
}
