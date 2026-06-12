namespace TravelManagementSystem.API.Models.DTOs
{
    public class CreateTravelRequestDto
    {
        public string Destination { get; set; }

        public DateTime StartDate { get; set; }

        public DateTime EndDate { get; set; }

        public string Purpose { get; set; }

        public decimal EstimatedBudget { get; set; }
    }
}
