using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace ProjectTaskManagement.Infrastructure.Migrations
{
    public partial class UpdateBoard_BackgroundImageToByteArray_AddBackgroundAnimation_Safe : Migration
    {
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            // Bước 1: Thêm cột tạm thời kiểu varbinary(max)
            migrationBuilder.AddColumn<byte[]>(
                name: "BackgroundImage_New",
                table: "Boards",
                type: "varbinary(max)",
                nullable: true);

            // Bước 2: Đặt giá trị NULL cho cột mới (vì dữ liệu cũ đã xóa)
            migrationBuilder.Sql("UPDATE [Boards] SET [BackgroundImage_New] = NULL;");

            // Bước 3: Xóa cột cũ BackgroundImage (nvarchar)
            migrationBuilder.DropColumn(
                name: "BackgroundImage",
                table: "Boards");

            // Bước 4: Rename cột tạm thành cột chính
            migrationBuilder.RenameColumn(
                name: "BackgroundImage_New",
                table: "Boards",
                newName: "BackgroundImage");

            // Bước 5: Thêm cột BackgroundAnimation (string)
            migrationBuilder.AddColumn<string>(
                name: "BackgroundAnimation",
                table: "Boards",
                type: "nvarchar(4000)",
                maxLength: 4000,
                nullable: true);
        }

        protected override void Down(MigrationBuilder migrationBuilder)
        {
            // Down: revert theo thứ tự ngược lại
            migrationBuilder.DropColumn(
                name: "BackgroundAnimation",
                table: "Boards");

            migrationBuilder.AddColumn<string>(
                name: "BackgroundImage",
                table: "Boards",
                type: "nvarchar(500)",
                maxLength: 500,
                nullable: true);

            migrationBuilder.DropColumn(
                name: "BackgroundImage",
                table: "Boards");

            migrationBuilder.RenameColumn(
                name: "BackgroundImage_New",
                table: "Boards",
                newName: "BackgroundImage");
        }
    }
}