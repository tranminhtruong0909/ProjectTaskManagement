using ProjectTaskManagement.Application.Services.Attachments.Dtos;
using ProjectTaskManagement.Domain.Entities;
using ProjectTaskManagement.Infrastructure.Base.Interface;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ProjectTaskManagement.Application.Services.Attachments
{
    public interface IAttachmentAppService: IRepository<Attachment>
    {
        Task<List<Attachment>> GetByTaskItemIdAsync(int taskItemId);
        Task<Attachment> CreateWithFileAsync(CreateAttachmentDto dto);
    }
}
