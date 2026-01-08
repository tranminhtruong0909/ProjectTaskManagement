using ProjectTaskManagement.Domain.Entities;
using ProjectTaskManagement.Infrastructure.Interfaces;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ProjectTaskManagement.Application.Services.CheckLists
{
    public class CheckListAppService: ICheckListAppService
    {
        private readonly ICheckListRepository _checkListRepository;
        public CheckListAppService (ICheckListRepository checkListRepository)
        {
            _checkListRepository = checkListRepository;
        }

        public Task AddAsync(Checklist entity)
        {
            return _checkListRepository.AddAsync(entity);
        }

        public Task DeleteAsync(int id)
        {
            return _checkListRepository.DeleteAsync(id);
        }

        public IQueryable<Checklist> GetAll()
        {
            return _checkListRepository.GetAll();
        }

        public Task<Checklist?> GetByIdAsync(int id)
        {
            return _checkListRepository.GetByIdAsync(id);   
        }



        public Task UpdateAsync(Checklist entity)
        {
            return _checkListRepository.UpdateAsync(entity);    
        }
    }
}
