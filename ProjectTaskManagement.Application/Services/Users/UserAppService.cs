
using ProjectTaskManagement.Application.Services.Users.Dtos;
using ProjectTaskManagement.Domain.Entities;
using ProjectTaskManagement.Infrastructure.Base.Interface;
using ProjectTaskManagement.Infrastructure.Interfaces;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ProjectTaskManagement.Application.Services.Users
{
    public class UserAppService : IUserAppService
    {
        private readonly IUserRepository _userRepository;
        public UserAppService(IUserRepository userRepository)
        {
            _userRepository = userRepository;
        }

        Task IRepository<User>.AddAsync(User entity)
        {
            return _userRepository.AddAsync(entity);
        }

        Task IRepository<User>.DeleteAsync(int id)
        {
            return _userRepository.DeleteAsync(id);
        }

        IQueryable<User> IRepository<User>.GetAll()
        {
            return _userRepository.GetAll();
        }

        Task<User?> IRepository<User>.GetByIdAsync(int id)
        {
            return _userRepository.GetByIdAsync(id);
        }


        Task IRepository<User>.UpdateAsync(User entity)
        {
            return _userRepository.UpdateAsync(entity);
        }
    }
}
