using System;
using ProjectTaskManagement.Domain.Common;

namespace ProjectTaskManagement.Domain.Dtos
{
    public class TaskAssigneeDto : BaseDto<int>
    {
        public int TaskId { get; set; }
        public int BoardMemberId { get; set; }
        public DateTime AssignedAt { get; set; }

        // Các trường lấy từ User (qua BoardMember.User)
        public string? FullName { get; set; }        // FullName từ User
        public string? Username { get; set; }        // Username từ User
        public string? Email { get; set; }           // Email từ User
        public string? AvatarBase64 { get; set; }       // Ảnh đại diện từ User

        // Nếu muốn ưu tiên hiển thị (ví dụ: FullName nếu có, fallback Username)
        public string DisplayName => !string.IsNullOrEmpty(FullName) ? FullName : Username ?? "Unknown";
    }
}