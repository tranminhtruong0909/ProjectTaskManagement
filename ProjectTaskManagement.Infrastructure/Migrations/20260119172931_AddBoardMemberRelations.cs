using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace ProjectTaskManagement.Infrastructure.Migrations
{
    /// <inheritdoc />
    public partial class AddBoardMemberRelations : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            //migrationBuilder.DropForeignKey(
            //    name: "FK_Attachments_Users_UserId",
            //    table: "Attachments");

            //migrationBuilder.DropForeignKey(
            //    name: "FK_ChecklistItems_Users_AssignedUserId",
            //    table: "ChecklistItems");

            //migrationBuilder.DropForeignKey(
            //    name: "FK_TaskAssignees_Users_UserId",
            //    table: "TaskAssignees");

            //migrationBuilder.DropForeignKey(
            //    name: "FK_TaskComments_Users_UserId",
            //    table: "TaskComments");

            //migrationBuilder.RenameColumn(
            //    name: "UserId",
            //    table: "TaskComments",
            //    newName: "BoardMemberId");

            //migrationBuilder.RenameIndex(
            //    name: "IX_TaskComments_UserId",
            //    table: "TaskComments",
            //    newName: "IX_TaskComments_BoardMemberId");

            migrationBuilder.RenameColumn(
                name: "UserId",
                table: "TaskAssignees",
                newName: "BoardMemberId");

            migrationBuilder.RenameIndex(
                name: "IX_TaskAssignees_UserId",
                table: "TaskAssignees",
                newName: "IX_TaskAssignees_BoardMemberId");

            migrationBuilder.RenameColumn(
                name: "AssignedUserId",
                table: "ChecklistItems",
                newName: "BoardMemberId");

            migrationBuilder.RenameIndex(
                name: "IX_ChecklistItems_AssignedUserId",
                table: "ChecklistItems",
                newName: "IX_ChecklistItems_BoardMemberId");

            migrationBuilder.RenameColumn(
                name: "UserId",
                table: "Attachments",
                newName: "BoardMemberId");

            migrationBuilder.RenameIndex(
                name: "IX_Attachments_UserId",
                table: "Attachments",
                newName: "IX_Attachments_BoardMemberId");

            migrationBuilder.AddForeignKey(
                name: "FK_Attachments_BoardMembers_BoardMemberId",
                table: "Attachments",
                column: "BoardMemberId",
                principalTable: "BoardMembers",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_ChecklistItems_BoardMembers_BoardMemberId",
                table: "ChecklistItems",
                column: "BoardMemberId",
                principalTable: "BoardMembers",
                principalColumn: "Id");

            migrationBuilder.AddForeignKey(
                name: "FK_TaskAssignees_BoardMembers_BoardMemberId",
                table: "TaskAssignees",
                column: "BoardMemberId",
                principalTable: "BoardMembers",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_TaskComments_BoardMembers_BoardMemberId",
                table: "TaskComments",
                column: "BoardMemberId",
                principalTable: "BoardMembers",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Attachments_BoardMembers_BoardMemberId",
                table: "Attachments");

            migrationBuilder.DropForeignKey(
                name: "FK_ChecklistItems_BoardMembers_BoardMemberId",
                table: "ChecklistItems");

            migrationBuilder.DropForeignKey(
                name: "FK_TaskAssignees_BoardMembers_BoardMemberId",
                table: "TaskAssignees");

            migrationBuilder.DropForeignKey(
                name: "FK_TaskComments_BoardMembers_BoardMemberId",
                table: "TaskComments");

            migrationBuilder.RenameColumn(
                name: "BoardMemberId",
                table: "TaskComments",
                newName: "UserId");

            migrationBuilder.RenameIndex(
                name: "IX_TaskComments_BoardMemberId",
                table: "TaskComments",
                newName: "IX_TaskComments_UserId");

            migrationBuilder.RenameColumn(
                name: "BoardMemberId",
                table: "TaskAssignees",
                newName: "UserId");

            migrationBuilder.RenameIndex(
                name: "IX_TaskAssignees_BoardMemberId",
                table: "TaskAssignees",
                newName: "IX_TaskAssignees_UserId");

            migrationBuilder.RenameColumn(
                name: "BoardMemberId",
                table: "ChecklistItems",
                newName: "AssignedUserId");

            migrationBuilder.RenameIndex(
                name: "IX_ChecklistItems_BoardMemberId",
                table: "ChecklistItems",
                newName: "IX_ChecklistItems_AssignedUserId");

            migrationBuilder.RenameColumn(
                name: "BoardMemberId",
                table: "Attachments",
                newName: "UserId");

            migrationBuilder.RenameIndex(
                name: "IX_Attachments_BoardMemberId",
                table: "Attachments",
                newName: "IX_Attachments_UserId");

            migrationBuilder.AddForeignKey(
                name: "FK_Attachments_Users_UserId",
                table: "Attachments",
                column: "UserId",
                principalTable: "Users",
                principalColumn: "Id",
                onDelete: ReferentialAction.Restrict);

            migrationBuilder.AddForeignKey(
                name: "FK_ChecklistItems_Users_AssignedUserId",
                table: "ChecklistItems",
                column: "AssignedUserId",
                principalTable: "Users",
                principalColumn: "Id");

            migrationBuilder.AddForeignKey(
                name: "FK_TaskAssignees_Users_UserId",
                table: "TaskAssignees",
                column: "UserId",
                principalTable: "Users",
                principalColumn: "Id",
                onDelete: ReferentialAction.Restrict);

            migrationBuilder.AddForeignKey(
                name: "FK_TaskComments_Users_UserId",
                table: "TaskComments",
                column: "UserId",
                principalTable: "Users",
                principalColumn: "Id",
                onDelete: ReferentialAction.Restrict);
        }
    }
}
