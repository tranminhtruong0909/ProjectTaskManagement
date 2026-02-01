using Microsoft.EntityFrameworkCore;
using ProjectTaskManagement.Domain.Dtos;
using ProjectTaskManagement.Domain.Entities;
using ProjectTaskManagement.Infrastructure.Base.Repositories;
using ProjectTaskManagement.Infrastructure.Interfaces;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace ProjectTaskManagement.Infrastructure.Repositories.TaskItems
{
    public class TaskItemRepository : Repository<TaskItem>, ITaskItemRepository
    {
        public TaskItemRepository(ApplicationDbContext context) : base(context) { }

        public async Task<List<TaskItemDto>> GetTaskItemsByTaskListIdAsync(int taskListId)
        {
            return await _context.TaskItems
                .Where(t => t.ListId == taskListId && !t.IsDeleted)
                .OrderBy(t => t.Order)

                .Include(t => t.Comments)
                .Include(t => t.Assignees)
                    .ThenInclude(a => a.BoardMember)
                        .ThenInclude(bm => bm.User)
                .Include(t => t.Attachments)
                    .ThenInclude(att => att.BoardMember)
                        .ThenInclude(bm => bm.User)

                .Select(t => new TaskItemDto
                {
                    Id = t.Id,
                    Name = t.Name,
                    Description = t.Description,
                    ListId = t.ListId,
                    Order = t.Order,
                    IsCompleted = t.IsCompleted,
                    Labels = t.Labels,
                    StartDate = t.StartDate,
                    EndDate = t.EndDate,

                    Comments = t.Comments
                        .Where(c => !c.IsDeleted)
                        .Select(c => new TaskCommentDto
                        {
                            Id = c.Id,
                            TaskId = c.TaskId,
                            BoardMemberId = c.BoardMemberId,
                            Content = c.Content,
                        }).ToList(),

                    Assignees = t.Assignees
                        .Where(a => !a.IsDeleted)
                        .Select(a => new TaskAssigneeDto
                        {
                            Id = a.Id,
                            TaskId = a.TaskId,
                            BoardMemberId = a.BoardMemberId,
                            AssignedAt = a.AssignedAt,

                            FullName = a.BoardMember != null && a.BoardMember.User != null
                                ? (a.BoardMember.User.FullName ?? a.BoardMember.User.Username)
                                : null,

                            Username = a.BoardMember != null && a.BoardMember.User != null
                                ? a.BoardMember.User.Username
                                : null,

                            Email = a.BoardMember != null && a.BoardMember.User != null
                                ? a.BoardMember.User.Email
                                : null,

                            AvatarBase64 = a.BoardMember != null && a.BoardMember.User != null && a.BoardMember.User.Avatar != null
                                ? "data:image/png;base64," + Convert.ToBase64String(a.BoardMember.User.Avatar)
                                : null,
                        }).ToList(),

                    Attachments = t.Attachments
                        .Where(att => !att.IsDeleted)
                        .Select(att => new ProjectTaskManagement.Domain.Dtos.AttachmentDto
                        {
                            Id = att.Id,
                            TaskId = att.TaskId,
                            BoardMemberId = att.BoardMemberId,
                            Filename = att.Filename,
                            OriginalFilename = att.OriginalFilename,
                            FileUrl = att.FileUrl,
                            FileSize = att.FileSize,
                            MimeType = att.MimeType,
                            UploadedAt = att.UploadedAt,
                        }).ToList()
                })
                .ToListAsync();
        }
    }
}