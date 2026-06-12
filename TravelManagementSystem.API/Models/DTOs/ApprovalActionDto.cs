namespace TravelManagementSystem.API.Models.DTOs
{
    public class ApprovalActionDto
    {
        public string Status { get; set; } // Approved / Rejected

        public string? Comments { get; set; }
    }
}
