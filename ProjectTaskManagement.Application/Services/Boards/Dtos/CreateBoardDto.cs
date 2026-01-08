using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ProjectTaskManagement.Application.Services.Boards.Dtos
{
    public class CreateBoardDto
    {


        public string Name { get; set; } = string.Empty;

        public string? Description { get; set; }

        public int WorkspaceId { get; set; }

        public string BackgroundColor { get; set; } = "#0079bf";

        public string Visibility { get; set; } = "private";
    }
}
