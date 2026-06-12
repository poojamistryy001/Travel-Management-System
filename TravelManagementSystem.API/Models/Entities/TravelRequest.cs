namespace TravelManagementSystem.API.Models.Entities
{
    public class TravelRequest
    {
        public int Id { get; set; }

        public int UserId { get; set; }

        public string Destination { get; set; }

        public DateTime StartDate { get; set; }

        public DateTime EndDate { get; set; }

        public string Purpose { get; set; }

        public decimal EstimatedBudget { get; set; }

        public string Status { get; set; } // Draft, Pending, Approved

        public DateTime CreatedAt { get; set; } = DateTime.Now;

        public decimal? ActualExpense { get; set; }

        public decimal? ExpenseDifference { get; set; }

        public string? ManagerComment { get; set; }

        public string? FinanceComment { get; set; }
    }
}
