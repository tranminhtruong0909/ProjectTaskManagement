using ProjectTaskManagement.Domain.Common;
using ProjectTaskManagement.Infrastructure.Interfaces;
using ProjectTaskManagement.Infrastructure.Repositories.Authen.Dtos;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ProjectTaskManagement.Application.Services.Authen
{
    public class AuthenAppService: IAuthenAppService
    {
        private readonly IAuthenRepository _repo;
        public AuthenAppService(IAuthenRepository repo)
        {
            _repo = repo;
        }

        public async Task<BaseResponse<AuthenResponse>> LoginAsync(SignInModel signInModel)
        {
            return await _repo.LoginAsync(signInModel);
        }

        public async Task<BaseResponse<string>> RegisterAsync(RegisterModel registerModel)
        {
            return await _repo.RegisterAsync(registerModel);
        }
    }
}
