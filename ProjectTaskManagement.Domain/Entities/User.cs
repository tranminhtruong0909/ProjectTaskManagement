using ProjectTaskManagement.Domain.Common;
using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ProjectTaskManagement.Domain.Entities
{
    public class User : BaseEntity<int>
    {
        [Required]
        [EmailAddress]
        public string Email { get; set; } = string.Empty; 

        [Required]
        [MaxLength(50)]
        public string? Username { get; set; } = string.Empty; 

        [MaxLength(200)]
        public string? FullName { get; set; }

        //public string? AvatarUrl { get; set; }

        public byte[]? Avatar { get; set; }

        [Required]
        public string PasswordHash { get; set; } = string.Empty;

        public int RoleId { get; set; }
        public Role Role { get; set; } = default!;

        public bool IsActive { get; set; } = true;
        public bool IsFirstLogin { get; set; } = true;

        // Navigation
        public Workspace? Workspace { get; set; }
    }
}
