using ProjectTaskManagement.Domain.Common;
using ProjectTaskManagement.Domain.Enum;
using System.ComponentModel.DataAnnotations;
using System.Collections.Generic;

namespace ProjectTaskManagement.Domain.Entities
{
    public class Workspace : BaseEntity<int>
    {
        [Required]
        [MaxLength(150)]
        public string Name { get; set; } = string.Empty;

        public string? Description { get; set; }

        public int OwnerId { get; set; }

        public User? Owner { get; set; } = default!;

        // Navigation
        public ICollection<Board> Boards { get; set; } = new List<Board>();

        // Thêm trường mới: BackgroundAnimation (string)
        [MaxLength(100)]
        public string? BackgroundAnimation { get; set; }
    }
}