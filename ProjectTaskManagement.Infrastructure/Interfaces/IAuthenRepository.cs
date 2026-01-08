
using ProjectTaskManagement.Domain.Common;
using ProjectTaskManagement.Infrastructure.Repositories.Authen.Dtos;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ProjectTaskManagement.Infrastructure.Interfaces
{
    public interface IAuthenRepository
    {
        Task<BaseResponse<AuthenResponse>> LoginAsync(SignInModel signInModel);
        Task<BaseResponse<string>> RegisterAsync(RegisterModel registerModel);
    }
}
