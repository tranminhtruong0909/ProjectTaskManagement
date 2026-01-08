using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ProjectTaskManagement.Infrastructure.Repositories.Authen.Dtos
{
    public class SignInModel
    {
        public string Identifier { get; set; }
        public string PasswordHash { get; set; }
    }
}
