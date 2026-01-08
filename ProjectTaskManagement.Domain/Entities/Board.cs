using ProjectTaskManagement.Domain.Common;
using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ProjectTaskManagement.Domain.Entities
{
    public class Board: BaseEntity<int>
    {
        [Required]
        [MaxLength(150)]
        public string Name { get; set; } = string.Empty;

        public string? Description { get; set; }

        public int WorkspaceId { get; set; }
        public Workspace? Workspace { get; set; } = default!;

        [MaxLength(20)]
        public string BackgroundColor { get; set; } = "#0079bf";

        [MaxLength(20)]
        public string Visibility { get; set; } = "private";

        public bool IsClosed { get; set; } = false;
    }
}
