using ProjectTaskManagement.Domain.Entities;
using ProjectTaskManagement.Infrastructure.Interfaces;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ProjectTaskManagement.Application.Services.Labels
{
    public class LabelAppService: ILabelAppService
    {
        private readonly ILabelRepository _labelRepository;
        public LabelAppService(ILabelRepository labelRepository)
        {
            _labelRepository = labelRepository;
        }

        public Task AddAsync(Label entity)
        {
            return _labelRepository.AddAsync(entity);
        }

        public Task DeleteAsync(int id)
        {
            return _labelRepository.DeleteAsync(id);
        }

        public IQueryable<Label> GetAll()
        {
            return _labelRepository.GetAll();   
        }

        public Task<Label?> GetByIdAsync(int id)
        {
            return _labelRepository.GetByIdAsync(id);
        }


        public Task UpdateAsync(Label entity)
        {
            return _labelRepository.UpdateAsync(entity);    
        }
    }
}
