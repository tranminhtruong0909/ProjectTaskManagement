using System;
using System.Collections.Generic;
using System.Linq;
using System.Net;
using System.Text;
using System.Threading.Tasks;

namespace ProjectTaskManagement.Domain.Common
{
    public class BaseResponse <T>
    {
        public bool IsSuccess { get; set; }
        public HttpStatusCode Status { get; set; }
        public string Message { get; set; } = "";
        public T? Data { get; set; }

        public BaseResponse() { }

        public BaseResponse(bool isSuccess, HttpStatusCode status, string message, T? data = default)
        {
            IsSuccess = isSuccess;
            Status = status;
            Message = message;
            Data = data;
        }

        public static BaseResponse<T> Success(T? data = default, string message = "Request successful")
            => new(true, HttpStatusCode.OK, message, data);

        public static BaseResponse<T> Created(T? data = default, string message = "Resource created successfully")
            => new(true, HttpStatusCode.Created, message, data);

        public static BaseResponse<T> BadRequest(string message = "Bad request", T? data = default)
            => new(false, HttpStatusCode.BadRequest, message, data);

        public static BaseResponse<T> Forbidden(string message = "Forbidden", T? data = default)
            => new(false, HttpStatusCode.Forbidden, message, data);

        public static BaseResponse<T> NotFound(string message = "Resource not found", T? data = default)
            => new(false, HttpStatusCode.NotFound, message, data);

        public static BaseResponse<T> ServerError(string message = "Internal server error", T? data = default)
            => new(false, HttpStatusCode.InternalServerError, message, data);
    }
}
