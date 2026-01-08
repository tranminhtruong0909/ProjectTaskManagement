using ProjectTaskManagement.Domain.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ProjectTaskManagement.Infrastructure.Interfaces
{
    public interface ITokenRepository
    {
        string GenerateJwtToken(User user);
        int? ValidateJwtToken(string? token);
    }
}
