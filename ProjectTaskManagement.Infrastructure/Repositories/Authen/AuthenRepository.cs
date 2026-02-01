using Microsoft.EntityFrameworkCore;
using ProjectTaskManagement.Domain.Common;
using ProjectTaskManagement.Domain.Entities;
using ProjectTaskManagement.Infrastructure.Interfaces;
using ProjectTaskManagement.Infrastructure.Repositories.Authen.Dtos;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ProjectTaskManagement.Infrastructure.Repositories.Authen
{
    public class AuthenRepository: IAuthenRepository
    {
        private readonly ApplicationDbContext _context;
        private readonly ITokenRepository _tokenResonse;
        public AuthenRepository(ApplicationDbContext context, ITokenRepository tokenResonse)
        {
            _context = context;
            _tokenResonse = tokenResonse;
        }

        public async Task<BaseResponse<AuthenResponse>> LoginAsync(SignInModel signInModel)
        {
            try
            {
                var user = await _context.Users
                    .Include(u => u.Role)
                    .FirstOrDefaultAsync(u =>
                    signInModel.Identifier.Contains("@") ? u.Email == signInModel.Identifier : u.Username == signInModel.Identifier);

                if (user == null)
                {
                    return BaseResponse<AuthenResponse>.NotFound("Email hoặc tên đăng nhập chưa đúng, vui lòng nhập chính xác");
                }

                if (!BCrypt.Net.BCrypt.Verify(signInModel.PasswordHash, user.PasswordHash))
                {
                    return BaseResponse<AuthenResponse>.NotFound("Mật khẩu chưa đúng");
                }

                var accessToken = _tokenResonse.GenerateJwtToken(user);

                await _context.SaveChangesAsync();
                var response = new AuthenResponse
                {
                    AccessToken = accessToken,
                    User = new UserInfor
                    {
                        Id = user.Id,
                        Username = user.Username,
                        Email = user.Email,
                        IsActive = user.IsActive,
                        IsFirstLogin = user.IsFirstLogin
                    }
                };

                return BaseResponse<AuthenResponse>.Success(response,"Đăng nhập thành công");
            }
            catch (Exception ex)
            {
                return BaseResponse<AuthenResponse>.ServerError(ex.Message);
            }
        }

        public async Task<BaseResponse<string>> RegisterAsync(RegisterModel registerModel)
        {
            var isExsistAccount = await _context.Users
                .FirstOrDefaultAsync(u =>
                    u.Email == registerModel.Email ||
                    u.Username == registerModel.Username);

            if (isExsistAccount != null)
            {
                return BaseResponse<string>.BadRequest("Người dùng đã tồn tại");
            }

            // Hash password
            string salt = BCrypt.Net.BCrypt.GenerateSalt();
            string hash = BCrypt.Net.BCrypt.HashPassword(registerModel.PasswordHash, salt);

            var newUser = new User
            {
                Username = registerModel.Username,
                Email = registerModel.Email,
                PasswordHash = hash,
                RoleId = 6 
            };

            _context.Users.Add(newUser);
            await _context.SaveChangesAsync();

            var workspace = new Workspace
            {
                Name = $"Workspace của {newUser.Username}",
                Description = "Workspace mặc định",
                OwnerId = newUser.Id
            };

            _context.Workspaces.Add(workspace);
            await _context.SaveChangesAsync();

            return BaseResponse<string>.Success("Tạo tài khoản thành công");
        }

    }
}
