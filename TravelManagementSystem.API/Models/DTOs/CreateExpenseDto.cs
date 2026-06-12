using Microsoft.AspNetCore.Http;

namespace TravelManagementSystem.API.Models.DTOs
{
    public class CreateExpenseDto
    {
        public int TravelRequestId { get; set; }

        public string Category { get; set; }

        public decimal Amount { get; set; }

        public string? Description { get; set; }

        // FILE

        public IFormFile? Receipt { get; set; }
    }
}