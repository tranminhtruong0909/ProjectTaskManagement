using ProjectTaskManagement.Domain.Common;
using System.ComponentModel.DataAnnotations;

namespace ProjectTaskManagement.Domain.Entities
{
    public class Board : BaseEntity<int>
    {
        [Required]
        [MaxLength(150)]
        public string Name { get; set; } = string.Empty;

        public string? Description { get; set; }

        public int WorkspaceId { get; set; }

        public Workspace? Workspace { get; set; } = default!;

        public byte[]? BackgroundImage { get; set; }

        public string? BackgroundAnimation { get; set; }

        [MaxLength(20)]
        public string Visibility { get; set; } = "private";

        public bool IsClosed { get; set; } = false;

        public ICollection<BoardMember>? BoardMembers { get; set; } = new List<BoardMember>();
    }
}