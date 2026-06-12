using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace TravelManagementSystem.API.Migrations
{
    /// <inheritdoc />
    public partial class UpgradeItineraryModule : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "CreatedAt",
                table: "Itineraries");

            migrationBuilder.AddColumn<decimal>(
                name: "HotelCost",
                table: "Itineraries",
                type: "decimal(18,2)",
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "Status",
                table: "Itineraries",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<decimal>(
                name: "TravelCost",
                table: "Itineraries",
                type: "decimal(18,2)",
                nullable: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "HotelCost",
                table: "Itineraries");

            migrationBuilder.DropColumn(
                name: "Status",
                table: "Itineraries");

            migrationBuilder.DropColumn(
                name: "TravelCost",
                table: "Itineraries");

            migrationBuilder.AddColumn<DateTime>(
                name: "CreatedAt",
                table: "Itineraries",
                type: "datetime2",
                nullable: false,
                defaultValue: new DateTime(1, 1, 1, 0, 0, 0, 0, DateTimeKind.Unspecified));
        }
    }
}
