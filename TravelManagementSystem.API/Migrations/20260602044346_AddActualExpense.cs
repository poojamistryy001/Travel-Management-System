using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace TravelManagementSystem.API.Migrations
{
    /// <inheritdoc />
    public partial class AddActualExpense : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<decimal>(
                name: "ActualExpense",
                table: "TravelRequests",
                type: "decimal(18,2)",
                nullable: true);

            migrationBuilder.AddColumn<decimal>(
                name: "ExpenseDifference",
                table: "TravelRequests",
                type: "decimal(18,2)",
                nullable: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "ActualExpense",
                table: "TravelRequests");

            migrationBuilder.DropColumn(
                name: "ExpenseDifference",
                table: "TravelRequests");
        }
    }
}
