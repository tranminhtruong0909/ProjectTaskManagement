using Microsoft.AspNetCore.Http;

namespace ProjectTaskManagement.Application.Services.Attachments.Dtos
{
    public class CreateAttachmentDto
    {
        public int TaskId { get; set; }
        public int BoardMemberId { get; set; }
        public IFormFile File { get; set; } = null!;
    }
}