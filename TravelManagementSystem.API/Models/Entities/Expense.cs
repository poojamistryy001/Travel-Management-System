namespace TravelManagementSystem.API.Models.Entities
{
    public class Expense
    {
        public int Id { get; set; }

        public int TravelRequestId { get; set; }

        public string Category { get; set; } // Food, Stay, Transport

        public decimal Amount { get; set; }

        public string? ReceiptPath { get; set; }

        public string Status { get; set; } = "Pending";

        public DateTime CreatedAt { get; set; } = DateTime.Now;
    }
}
