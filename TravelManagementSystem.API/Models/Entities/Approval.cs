namespace TravelManagementSystem.API.Models.Entities
{
    public class Approval
    {
        public int Id { get; set; }

        public int TravelRequestId { get; set; }

        public int ApproverId { get; set; }

        public int Level { get; set; } // 1 = Manager, 2 = Finance

        public string Status { get; set; } // Pending, Approved, Rejected

        public string? Comments { get; set; }

        public DateTime ActionDate { get; set; } = DateTime.Now;
    }
}
