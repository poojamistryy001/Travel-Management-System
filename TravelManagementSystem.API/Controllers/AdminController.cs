using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using TravelManagementSystem.API.Models.Entities;
using TravelManagementSystem.API.Models.DTOs;

namespace TravelManagementSystem.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize(Roles = "Admin")]
    public class AdminController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public AdminController(ApplicationDbContext context)
        {
            _context = context;
        }

        // =========================================
        // DASHBOARD STATS
        // =========================================

        [HttpGet("dashboard-stats")]
        public IActionResult GetDashboardStats()
        {
            var totalUsers = _context.Users.Count();

            var totalEmployees = _context.Users
                .Count(x => x.Role == "Employee");

            var totalManagers = _context.Users
                .Count(x => x.Role == "Manager");

            var totalFinance = _context.Users
                .Count(x => x.Role == "Finance");

            var totalRequests = _context.TravelRequests.Count();

            return Ok(new
            {
                totalUsers,
                totalEmployees,
                totalManagers,
                totalFinance,
                totalRequests
            });
        }

        // =========================================
        // GET USERS
        // =========================================

        [HttpGet("users")]
        public IActionResult GetUsers()
        {
            var users = _context.Users
                .OrderByDescending(x => x.Id)
                .ToList();

            return Ok(users);
        }

        // =========================================
        // GET USER BY ID
        // =========================================

        [HttpGet("users/{id}")]
        public IActionResult GetUserById(int id)
        {
            var user = _context.Users
                .FirstOrDefault(x => x.Id == id);

            if (user == null)
                return NotFound();

            return Ok(user);
        }

        // =========================================
        // ADD USER
        // =========================================

        [HttpPost("users")]
        public IActionResult AddUser(User user)
        {
            _context.Users.Add(user);

            _context.SaveChanges();

            // AUDIT LOG

            _context.AuditLogs.Add(new AuditLog
            {
                Action = "User Created",

                PerformedBy = User.Identity.Name,

                CreatedAt = DateTime.Now,

                Details = $"New user created: {user.Name} ({user.Role})"
            });

            _context.SaveChanges();

            return Ok(user);
        }
        // ==========================================
        // GET SINGLE USER
        // ==========================================

        [HttpGet("user/{id}")]
        public IActionResult GetUser(int id)
        {
            var user = _context.Users
                .FirstOrDefault(x => x.Id == id);

            if (user == null)
                return NotFound();

            return Ok(new
            {
                user.Id,
                user.Name,
                user.Email,
                user.Role,
                user.ManagerId
            });

        }

        // ==========================================
        // UPDATE USER
        // ==========================================
        [HttpPut("update-user/{id}")]
        public IActionResult UpdateUser(int id, [FromBody] UpdateUserDto updatedUser)
        {
            var user = _context.Users
                .FirstOrDefault(x => x.Id == id);

            if (user == null)
            {
                return NotFound();
            }

            user.Name = updatedUser.Name;
            user.Email = updatedUser.Email;
            user.Role = updatedUser.Role;
            user.ManagerId = updatedUser.ManagerId;

            _context.SaveChanges();

            _context.AuditLogs.Add(new AuditLog
            {
                Action = "User Updated",

                PerformedBy = User.Identity.Name,

                CreatedAt = DateTime.Now,

                Details = $"User updated: {user.Name}"
            });

            _context.SaveChanges();

            return Ok(user);
        }

        // =========================================
        // DELETE USER
        // =========================================

        [HttpDelete("users/{id}")]
        public IActionResult DeleteUser(int id)
        {
            var user = _context.Users
                .FirstOrDefault(x => x.Id == id);

            if (user == null)
                return NotFound();

            _context.Users.Remove(user);

            _context.SaveChanges();

            _context.AuditLogs.Add(new AuditLog
            {
                Action = "User Deleted",

                PerformedBy = User.Identity.Name,

                CreatedAt = DateTime.Now,

                Details = $"Deleted user: {user.Name}"
            });

            _context.SaveChanges();

            return Ok("User deleted successfully");
        }

        // =========================================
        // AUDIT-LOGS
        // =========================================

        [HttpGet("audit-logs")]
        public IActionResult GetAuditLogs()
        {
            var logs = _context.AuditLogs
                .OrderByDescending(x => x.CreatedAt)
                .ToList();

            return Ok(logs);
        }

        // =========================================
        // POLICY VIOLATIONS
        // =========================================

        [HttpGet("policy-violations")]
        public IActionResult GetPolicyViolations()
        {
            var requests = _context.TravelRequests
                .Where(x => x.Status == "Policy Violation")
                .OrderByDescending(x => x.Id)
                .ToList();

            return Ok(requests);
        }

        // =========================================
        // OVERRIDE POLICY
        // =========================================

        [HttpPut("override-policy/{id}")]
        public IActionResult OverridePolicy(int id)
        { 
            var request = _context.TravelRequests
                .FirstOrDefault(x => x.Id == id);

            if (request == null)
                return NotFound();

            request.Status = "Override Approved";

            _context.SaveChanges();

            _context.AuditLogs.Add(new AuditLog
            {
                Action = "Policy Override",

                PerformedBy = User.Identity.Name,

                CreatedAt = DateTime.Now,

                Details = $"Policy overridden for request #{id}"
            });

            _context.SaveChanges();

            return Ok(request);
        }

        // =========================================
        // REJECT POLICY
        // =========================================

        [HttpPut("reject-policy/{id}")]
        public IActionResult RejectPolicy(int id)
        {
            var request = _context.TravelRequests
                .FirstOrDefault(x => x.Id == id);

            if (request == null)
                return NotFound();

            request.Status = "Rejected";

            _context.SaveChanges();

            _context.AuditLogs.Add(new AuditLog
            {
                Action = "Policy Rejected",

                PerformedBy = User.Identity.Name,

                CreatedAt = DateTime.Now,

                Details = $"Policy reject for request #{id}"
            });

            _context.SaveChanges();

            return Ok(request);
        }
        
    }
}