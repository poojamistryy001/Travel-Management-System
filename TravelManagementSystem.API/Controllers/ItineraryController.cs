using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using TravelManagementSystem.API.Models.DTOs;
using TravelManagementSystem.API.Models.Entities;

namespace TravelManagementSystem.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]

    public class ItineraryController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public ItineraryController(ApplicationDbContext context)
        {
            _context = context;
        }


        // Add itinerary
        [HttpPost]
        public IActionResult Add(CreateItineraryDto dto)
        {
            var itinerary = new Itinerary
            {
                TravelRequestId = dto.TravelRequestId,

                FromLocation = dto.FromLocation,

                ToLocation = dto.ToLocation,

                TravelMode = dto.TravelMode,

                CarrierName = dto.CarrierName,

                ReferenceNumber = dto.ReferenceNumber,

                DepartureDateTime = dto.DepartureDateTime,

                ArrivalDateTime = dto.ArrivalDateTime,

                HotelName = dto.HotelName,

                StayFrom = dto.StayFrom,

                StayTo = dto.StayTo,

                EmergencyContact = dto.EmergencyContact,

                Notes = dto.Notes,

                TravelCost = dto.TravelCost,

                HotelCost = dto.HotelCost,

                Status = "Planned"
            };

            _context.Itineraries.Add(itinerary);

            // Update Travel Request Status
            var request = _context.TravelRequests.FirstOrDefault(x => x.Id == dto.TravelRequestId);

            if (request != null)
            {
                request.Status = "Itinerary Created";
            }

            _context.SaveChanges();

            return Ok(itinerary);
        }

        // Get itinerary by request

        [HttpGet("{travelRequestId}")]
        public IActionResult Get(int travelRequestId)
        {
            var data = _context.Itineraries
                .Where(x => x.TravelRequestId == travelRequestId)
                .ToList();

            return Ok(data);
        }

        //Get all
        [HttpGet("all")]
        public IActionResult GetAll()
        {
            return Ok(
                _context.Itineraries
                .OrderByDescending(x => x.Id)
                .ToList()
            );
        }

        // update status
        [HttpPut("update-status/{id}")]
        public IActionResult UpdateStatus(int id, string status)
        {
            var itinerary =
                _context.Itineraries
                .FirstOrDefault(x => x.Id == id);

            if (itinerary == null)
                return NotFound();

            itinerary.Status = status;

            _context.SaveChanges();

            return Ok(itinerary);
        }

        //delete itinerary
        [HttpDelete("{id}")]
        public IActionResult Delete(int id)
        {
            var itinerary =
                _context.Itineraries
                .FirstOrDefault(x => x.Id == id);

            if (itinerary == null)
                return NotFound();

            _context.Itineraries.Remove(itinerary);

            _context.SaveChanges();

            return Ok();
        }

        // Start trip
        [HttpPut("start-trip/{travelRequestId}")]
        public IActionResult StartTrip(int travelRequestId)
        {
            var request = _context.TravelRequests
                .FirstOrDefault(x => x.Id == travelRequestId);

            if (request == null)
            {
                return NotFound();
            }

            request.Status = "Travel In Progress";

            _context.SaveChanges();

            return Ok("Trip Started");
        }

        // Complete trip
        [HttpPut("complete-trip/{travelRequestId}")]
        public IActionResult CompleteTrip(int travelRequestId)
        {
            var request = _context.TravelRequests
                .FirstOrDefault(x => x.Id == travelRequestId);

            if (request == null)
            {
                return NotFound();
            }

            request.Status = "Travel Completed";

            _context.SaveChanges();

            return Ok("Trip Completed");
        }

        
    }
}