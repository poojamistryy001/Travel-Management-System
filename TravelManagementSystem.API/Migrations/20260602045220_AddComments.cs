using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace TravelManagementSystem.API.Migrations
{
    /// <inheritdoc />
    public partial class AddComments : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.RenameColumn(
                name: "ApprovalComment",
                table: "TravelRequests",
                newName: "ManagerComment");

            migrationBuilder.AddColumn<string>(
                name: "FinanceComment",
                table: "TravelRequests",
                type: "nvarchar(max)",
                nullable: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "FinanceComment",
                table: "TravelRequests");

            migrationBuilder.RenameColumn(
                name: "ManagerComment",
                table: "TravelRequests",
                newName: "ApprovalComment");
        }
    }
}
