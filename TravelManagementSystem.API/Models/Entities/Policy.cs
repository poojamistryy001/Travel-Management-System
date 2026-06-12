namespace TravelManagementSystem.API.Models.Entities
{
    public class Policy
    {
            public int Id { get; set; }
            public string PolicyName { get; set; }
            public decimal MaxBudget { get; set; }
            public DateTime UpdatedAt { get; set; } = DateTime.Now;


        
    }
}