using Microsoft.AspNetCore.Mvc;
using ProjectTaskManagement.Application.Services.Authen;
using ProjectTaskManagement.Application.Services.Users;
using ProjectTaskManagement.Domain.Common;
using ProjectTaskManagement.Infrastructure.Repositories.Authen.Dtos;

namespace ProjectTaskManagement.Host.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthenController: ControllerBase
    {
        private readonly IAuthenAppService _appService;
        public AuthenController(IAuthenAppService appService)
        {
            _appService = appService;
        }

        [HttpPost("login")]
        public async Task<ActionResult<BaseResponse<AuthenResponse>>> Login([FromBody] SignInModel signInModel)
        {
            var result = await _appService.LoginAsync(signInModel);
            return StatusCode((int)result.Status, result);
        }

        [HttpPost("register")]
        public async Task<ActionResult<BaseResponse<string>>> Register([FromBody] RegisterModel registerModel)
        {
            var result = await _appService.RegisterAsync(registerModel);
            return StatusCode((int)result.Status, result);
        }

    }
}
