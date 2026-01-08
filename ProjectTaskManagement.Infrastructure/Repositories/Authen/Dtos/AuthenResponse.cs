using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ProjectTaskManagement.Infrastructure.Repositories.Authen.Dtos
{
    public class AuthenResponse
    {
        public string AccessToken { get; set; }
        public UserInfor User { get; set; }
    }
}
