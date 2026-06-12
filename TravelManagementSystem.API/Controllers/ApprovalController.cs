using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using TravelManagementSystem.API.Models.DTOs;
using TravelManagementSystem.API.Models.Entities;


namespace TravelManagementSystem.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class ApprovalController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public ApprovalController(ApplicationDbContext context)
        {
            _context = context;
        }

        // ✅ Manager Pending Requests
        [HttpGet("pending")]
        public IActionResult GetPendingApprovals()
        {
            var managerId = Convert.ToInt32(User.FindFirst("UserId")?.Value);

            var approvals = _context.Approvals
                .Where(x => x.ApproverId == managerId && x.Status == "Pending")
                .ToList();

            return Ok(approvals);
        }

        // ✅ Approve / Reject
        [HttpPost("action/{approvalId}")]
        public IActionResult TakeAction(int approvalId, ApprovalActionDto dto)
        {
            var managerId = Convert.ToInt32(User.FindFirst("UserId")?.Value);

            var approval = _context.Approvals
                .FirstOrDefault(x => x.Id == approvalId && x.ApproverId == managerId);

            if (approval == null)
                return NotFound("Approval not found");

            if (approval.Status != "Pending")
                return BadRequest("Action already taken");

            // Update approval
            approval.Status = dto.Status;
            approval.Comments = dto.Comments;
            approval.ActionDate = DateTime.Now;

            // Get travel request
            var request = _context.TravelRequests
                .FirstOrDefault(x => x.Id == approval.TravelRequestId);

            if (approval.Level == 1)
            {
                request.ManagerComment = dto.Comments;
            }
            else if (approval.Level == 2)
            {
                request.FinanceComment = dto.Comments;
            }

            if (request == null)
                return NotFound("Travel request not found");

            // 🔥 If approved
            if (dto.Status == "Approved")
            {
                if (approval.Level == 1)
                {
                    var financeUser = _context.Users
                        .FirstOrDefault(x => x.Role == "Finance");

                    if (financeUser == null)
                        return BadRequest("Finance user not found");

                    request.Status = "Pending Finance Approval";

                    var financeApproval = new Approval
                    {
                        TravelRequestId = request.Id,
                        ApproverId = financeUser.Id,
                        Level = 2,
                        Status = "Pending"
                    };

                    _context.Approvals.Add(financeApproval);

                    _context.AuditLogs.Add(new AuditLog
                    {
                        Action = "Manager Approved",
                        PerformedBy = managerId.ToString(),
                        CreatedAt = DateTime.Now,
                        Details = $"Request #{request.Id} approved by Manager"
                    });
                }
                else if (approval.Level == 2)
                {
                    request.Status = "Finance Approved";

                    _context.AuditLogs.Add(new AuditLog
                    {
                        Action = "Finance Approved",
                        PerformedBy = managerId.ToString(),
                        CreatedAt = DateTime.Now,
                        Details = $"Request #{request.Id} approved by Finance"
                    });
                }
            }
            else if (dto.Status == "Rejected")
            {
                request.Status = "Rejected";

                _context.AuditLogs.Add(new AuditLog
                {
                    Action = "Request Rejected",
                    PerformedBy = managerId.ToString(),
                    CreatedAt = DateTime.Now,
                    Details = $"Request #{request.Id} rejected"
                });
            }

            _context.SaveChanges();

            return Ok("Action completed successfully");

        }

        // ✅ Manager Approve (Legacy)

        [HttpPut("approve/{id}")]
        public IActionResult ApproveRequest(int id,ApproveRejectDto dto)
        {
            var request = _context.TravelRequests
                .FirstOrDefault(x => x.Id == id);
            var managerId = Convert.ToInt32(User.FindFirst("UserId")?.Value);
            if (request == null)
            {
                return NotFound();
            }

            request.Status =
                "Pending Finance Approval";

            request.ManagerComment =
                dto.Comment;

            _context.AuditLogs.Add(
                new AuditLog
                {
                    Action = "Manager Approved",

                    PerformedBy = managerId.ToString(),

                    CreatedAt = DateTime.Now,

                    Details = $"Request #{request.Id} approved"
                });

            _context.SaveChanges();

            return Ok(request);
        }
    }
}