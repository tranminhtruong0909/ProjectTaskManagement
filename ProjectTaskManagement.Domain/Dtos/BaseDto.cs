using System;

namespace ProjectTaskManagement.Domain.Common
{
    // BaseDto kế thừa BaseEntity để có các trường audit chung
    // Không cần virtual vì DTO không lazy loading
    public abstract class BaseDto<T>
    {
        public T Id { get; set; }
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        public int? CreatedBy { get; set; }
        public DateTime? UpdatedAt { get; set; }
        public int? UpdatedBy { get; set; }
        public bool IsDeleted { get; set; } = false;
    }
}