using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ProjectTaskManagement.Domain.Common
{
    public class BaseResponseV2<T>
    {
        public bool IsSuccess { get; set; }
        public string Message { get; set; }
        public T? Data { get; set; }

        public BaseResponseV2()
        {

        }
        public BaseResponseV2(bool isSuccess, T? data)
        {
            IsSuccess = isSuccess;
            Data = data;
        }

        public BaseResponseV2(bool isSuccess)
        {
            IsSuccess = isSuccess;
        }

        /*        public BaseResponseV2(bool isSuccess, string message, T data)
        {
            IsSuccess = isSuccess;
            Message = message;
            Data = data;
        }*/
    }
}
