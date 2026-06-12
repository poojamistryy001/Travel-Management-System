
namespace TravelManagementSystem.API.Models.Entities
{
    public class AuditLog
    {
        public int Id { get; set; }

        public string Action { get; set; }

        public string PerformedBy { get; set; }

        public DateTime CreatedAt { get; set; }

        public string Details { get; set; }
    }
}