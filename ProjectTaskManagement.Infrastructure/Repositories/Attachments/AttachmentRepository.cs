using Microsoft.EntityFrameworkCore;
using ProjectTaskManagement.Domain.Entities;
using ProjectTaskManagement.Infrastructure.Base.Repositories;
using ProjectTaskManagement.Infrastructure.Interfaces;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ProjectTaskManagement.Infrastructure.Repositories.Attachments
{
    public class AttachmentRepository: Repository<Attachment>, IAttachmentRepository
    {
        public AttachmentRepository(ApplicationDbContext context) : base(context) { }
        public async Task<List<Attachment>> GetByTaskItemIdAsync(int taskItemId)
        {
            return await _context.Attachments
                .Where(x => x.TaskId == taskItemId)
                .Include(x => x.BoardMember)
                .ToListAsync();
        }
    }
}
