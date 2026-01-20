using ProjectTaskManagement.Domain.Entities;
using ProjectTaskManagement.Infrastructure.Interfaces;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ProjectTaskManagement.Application.Services.Attachments
{
    public class AttachmentAppService: IAttachmentAppService
    {
        private readonly IAttachmentRepository _repo;
        public AttachmentAppService(IAttachmentRepository repo)
        {
            _repo = repo;
        }

        public Task AddAsync(Attachment entity)
        {
            return _repo.AddAsync(entity);
        }

        public Task DeleteAsync(int id)
        {
            return _repo.DeleteAsync(id);
        }

        public IQueryable<Attachment> GetAll()
        {
            return _repo.GetAll();
        }

        public Task<Attachment?> GetByIdAsync(int id)
        {
            return _repo.GetByIdAsync(id);
        }

        public Task<List<Attachment>> GetByTaskItemIdAsync(int taskItemId)
        {
            return _repo.GetByTaskItemIdAsync(taskItemId);
        }

        public Task UpdateAsync(Attachment entity)
        {
            return _repo.UpdateAsync(entity);   
        }
    }
}
