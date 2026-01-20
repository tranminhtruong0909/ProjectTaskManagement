using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace ProjectTaskManagement.Infrastructure.Migrations
{
    /// <inheritdoc />
    public partial class update_checklistItem : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<int>(
                name: "BoardMemberId",
                table: "ChecklistItems",
                type: "int",
                nullable: true);

            migrationBuilder.AddColumn<int>(
                name: "TaskId",
                table: "ChecklistItems",
                type: "int",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.CreateIndex(
                name: "IX_ChecklistItems_BoardMemberId",
                table: "ChecklistItems",
                column: "BoardMemberId");

            migrationBuilder.CreateIndex(
                name: "IX_ChecklistItems_TaskId",
                table: "ChecklistItems",
                column: "TaskId");

            migrationBuilder.AddForeignKey(
                name: "FK_ChecklistItems_BoardMembers_BoardMemberId",
                table: "ChecklistItems",
                column: "BoardMemberId",
                principalTable: "BoardMembers",
                principalColumn: "Id");

            migrationBuilder.AddForeignKey(
                name: "FK_ChecklistItems_TaskItems_TaskId",
                table: "ChecklistItems",
                column: "TaskId",
                principalTable: "TaskItems",
                principalColumn: "Id",
                onDelete: ReferentialAction.NoAction);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_ChecklistItems_BoardMembers_BoardMemberId",
                table: "ChecklistItems");

            migrationBuilder.DropForeignKey(
                name: "FK_ChecklistItems_TaskItems_TaskId",
                table: "ChecklistItems");

            migrationBuilder.DropIndex(
                name: "IX_ChecklistItems_BoardMemberId",
                table: "ChecklistItems");

            migrationBuilder.DropIndex(
                name: "IX_ChecklistItems_TaskId",
                table: "ChecklistItems");

            migrationBuilder.DropColumn(
                name: "BoardMemberId",
                table: "ChecklistItems");

            migrationBuilder.DropColumn(
                name: "TaskId",
                table: "ChecklistItems");
        }
    }
}
