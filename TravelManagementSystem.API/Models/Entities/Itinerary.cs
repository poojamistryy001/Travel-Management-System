using System.ComponentModel.DataAnnotations;

namespace TravelManagementSystem.API.Models.Entities
{
    public class Itinerary
    {
        [Key]
        public int Id { get; set; }

        public int TravelRequestId { get; set; }

        public string FromLocation { get; set; }

        public string ToLocation { get; set; }

        public string TravelMode { get; set; }

        public string? CarrierName { get; set; }

        public string? ReferenceNumber { get; set; }

        public DateTime DepartureDateTime { get; set; }

        public DateTime ArrivalDateTime { get; set; }

        public string HotelName { get; set; }

        public DateTime StayFrom { get; set; }

        public DateTime StayTo { get; set; }

        public string? EmergencyContact { get; set; }

        public string? Notes { get; set; }

        public decimal? TravelCost { get; set; }

        public decimal? HotelCost { get; set; }

        public string Status { get; set; } = "Planned";
    }
}