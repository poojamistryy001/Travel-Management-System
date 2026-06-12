using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;
using TravelManagementSystem.API.Models.DTOs;
using TravelManagementSystem.API.Models.Entities;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class TravelRequestController : ControllerBase
{
    private readonly ApplicationDbContext _context;

    public TravelRequestController(ApplicationDbContext context)
    {
        _context = context;
    }

    // =================================================
    // CREATE TRAVEL REQUEST
    // =================================================

    [HttpPost]
    public IActionResult Create(CreateTravelRequestDto dto)
    {
        var userId = User.FindFirst("UserId")?.Value;
        
        var policy = _context.Policies.FirstOrDefault();

        var limit = policy?.MaxBudget ?? 50000;

        var request = new TravelRequest
        {
            UserId = Convert.ToInt32(userId),

            Destination = dto.Destination,

            StartDate = dto.StartDate,

            EndDate = dto.EndDate,

            Purpose = dto.Purpose,

            EstimatedBudget = dto.EstimatedBudget,

            Status = dto.EstimatedBudget > limit
            ? "Policy Violation"
            : "Draft"
        };

        _context.TravelRequests.Add(request);

        _context.SaveChanges();

        // AUDIT LOG

        _context.AuditLogs.Add(new AuditLog
        {
            Action = "Travel Request Created",

            PerformedBy = userId,

            CreatedAt = DateTime.Now,

            Details = $"Request created for {dto.Destination}"
        });

        _context.SaveChanges();

        return Ok(request);
    }

    // =================================================
    // GET MY REQUESTS
    // =================================================

    [HttpGet("my-requests")]
    public IActionResult GetMyRequests()
    {
        var userId = User.FindFirst("UserId")?.Value;

        var requests = _context.TravelRequests
            .Where(x => x.UserId == Convert.ToInt32(userId))
            .OrderByDescending(x => x.Id)
            .ToList();

        return Ok(requests);
    }

    // =================================================
    // SUBMIT REQUEST
    // =================================================

    [HttpPost("submit/{id}")]
    public IActionResult SubmitRequest(int id)
    {
        var userId = Convert.ToInt32(
            User.FindFirst("UserId")?.Value
        );

        var request = _context.TravelRequests
            .FirstOrDefault(x =>
                x.Id == id &&
                x.UserId == userId
            );

        if (request == null)
        {
            return NotFound("Request not found");
        }

        // =========================================
        // ALLOW ONLY DRAFT + OVERRIDE APPROVED
        // =========================================

        if (
            request.Status != "Draft"
            &&
            request.Status != "Override Approved"
        )
        {
            return BadRequest(
                $"Current status is {request.Status}"
            );
        }

        // =========================================
        // EMPLOYEE
        // =========================================

        var employee = _context.Users
            .FirstOrDefault(x => x.Id == userId);

        if (employee == null)
        {
            return BadRequest("Employee not found");
        }

        if (employee.ManagerId == null)
        {
            return BadRequest("Manager not assigned");
        }

        // =========================================
        // REMOVE OLD APPROVALS
        // =========================================

        var oldApprovals = _context.Approvals
            .Where(x => x.TravelRequestId == request.Id)
            .ToList();

        if (oldApprovals.Any())
        {
            _context.Approvals.RemoveRange(oldApprovals);
        }

        // =========================================
        // UPDATE STATUS
        // =========================================

        request.Status = "Pending Manager Approval";

        // =========================================
        // CREATE APPROVAL
        // =========================================

        var approval = new Approval
        {
            TravelRequestId = request.Id,

            ApproverId = employee.ManagerId.Value,

            Level = 1,

            Status = "Pending"
        };

        _context.Approvals.Add(approval);

        // =========================================
        // AUDIT LOG
        // =========================================

        _context.AuditLogs.Add(new AuditLog
        {
            Action = "Travel Request Submitted",

            PerformedBy = userId.ToString(),

            CreatedAt = DateTime.Now,

            Details = $"Request #{request.Id} submitted"
        });

        _context.SaveChanges();

        return Ok("Request submitted successfully");
    }

    // =================================================
    // MANAGER PENDING REQUESTS
    // =================================================

    [Authorize(Roles = "Manager")]
    [HttpGet("pending")]
    public IActionResult GetPendingApprovals()
    {
        var managerId = Convert.ToInt32(
            User.FindFirst("UserId")?.Value
        );

        var pendingRequests = _context.Approvals
            .Where(x =>
                x.ApproverId == managerId &&
                x.Status == "Pending"
            )
            .Join(
                _context.TravelRequests,
                approval => approval.TravelRequestId,
                request => request.Id,
                (approval, request) => request
            )
            .ToList();

        return Ok(pendingRequests);
    }


    // =================================================
    // DASHBOARD STATS
    // =================================================

    [HttpGet("dashboard-stats")]
    public IActionResult GetDashboardStats()
    {
        var userId = Convert.ToInt32(
            User.FindFirst("UserId")?.Value
        );

        var role = User.FindFirst(ClaimTypes.Role)?.Value;

        IQueryable<TravelRequest> query =
            _context.TravelRequests;

        object response;

        // EMPLOYEE

        if (role == "Employee")
        {
            var employeeRequests = query
                .Where(x => x.UserId == userId);

            response = new
            {
                totalRequests = employeeRequests.Count(),

                pendingRequests = employeeRequests.Count(x =>
                    x.Status.Contains("Pending")),

                approvedRequests = employeeRequests.Count(x =>
                    x.Status.Contains("Approved")),

                rejectedRequests = employeeRequests.Count(x =>
                    x.Status.Contains("Rejected")),

                totalExpense = employeeRequests
                    .Sum(x => x.EstimatedBudget)
            };
        }

        // MANAGER

        else if (role == "Manager")
        {
            var managerRequests = query
                .Where(x =>
                    x.Status == "Pending Manager Approval" ||
                    x.Status == "Approved" ||
                    x.Status == "Rejected" ||
                    x.Status == "Pending Finance Approval"
                );

            response = new
            {
                totalRequests = managerRequests.Count(),

                pendingRequests = managerRequests.Count(x =>
                    x.Status.Contains("Pending")),

                approvedRequests = managerRequests.Count(x =>
                    x.Status.Contains("Approved")),

                rejectedRequests = managerRequests.Count(x =>
                    x.Status.Contains("Rejected")),

                totalExpense = managerRequests
                    .Sum(x => x.EstimatedBudget)
            };
        }

        // FINANCE

        else if (role == "Finance")
        {
            var financeRequests = query;

            response = new
            {
                totalExpense = financeRequests
                    .Sum(x => x.EstimatedBudget),

                approvedClaims = financeRequests.Count(x =>
                    x.Status == "Finance Approved"),

                pendingClaims = financeRequests.Count(x =>
                    x.Status == "Pending Finance Approval"),

                policyViolations = financeRequests.Count(x =>
                    x.Status == "Policy Violation")
            };
        }

        else
        {
            response = new { };
        }

        return Ok(response);
    }

    // =================================================
    // FINANCE PENDING
    // =================================================

    [Authorize(Roles = "Finance")]
    [HttpGet("finance-pending")]
    public IActionResult GetFinancePendingRequests()
    {
        var requests = _context.TravelRequests
            .Where(x =>
                x.Status == "Pending Finance Approval" ||
                x.Status == "Itinerary Created" ||
                x.Status == "Travel In Progress" ||
                x.Status == "Travel Completed" ||
                x.Status == "Expense Submitted" ||
                x.Status == "Reimbursement Processing")
            .Select(x => new
            {
                x.Id,
                x.Destination,
                x.EstimatedBudget,
                x.Status,

                Amount = _context.Expenses
                    .Where(e => e.TravelRequestId == x.Id)
                    .Select(e => e.Amount)
                    .FirstOrDefault(),

                ReceiptPath = _context.Expenses
                    .Where(e => e.TravelRequestId == x.Id)
                    .Select(e => e.ReceiptPath)
                    .FirstOrDefault()
            })
            .ToList();

        return Ok(requests);
    }


    // =================================================
    // REIMBURSEMENT COMPLETE
    // =================================================

    [Authorize(Roles = "Finance")]
    [HttpPut("reimbursement-complete/{id}")]
    public IActionResult CompleteReimbursement(int id)
    {
        var request = _context.TravelRequests
            .FirstOrDefault(x => x.Id == id);

        if (request == null)
        {
            return NotFound();
        }

        // UPDATE STATUS

        request.Status = "Reimbursement Completed";

        // SAVE

        _context.SaveChanges();

        // AUDIT LOG

        _context.AuditLogs.Add(new AuditLog
        {
            Action = "Reimbursement Completed",

            PerformedBy = User.Identity?.Name ?? "Finance",

            CreatedAt = DateTime.Now,

            Details = $"Reimbursement completed for Request #{id}"
        });

        _context.SaveChanges();

        return Ok(new
        {
            message = "Reimbursement completed successfully"
        });
    }

    // =================================================
    // GET SINGLE REQUEST
    // =================================================

    [HttpGet("request/{id}")]
    public IActionResult GetRequestById(int id)
    {
        var request = _context.TravelRequests
            .FirstOrDefault(x => x.Id == id);

        if (request == null)
        {
            return NotFound();
        }

        return Ok(request);
    }

    // =================================================
    // UPDATE REQUEST
    // =================================================

    [HttpPut("update-request/{id}")]
    public IActionResult UpdateRequest(
        int id,
        CreateTravelRequestDto dto)
    {
        var request = _context.TravelRequests
            .FirstOrDefault(x => x.Id == id);

        if (request == null)
        {
            return NotFound();
        }

        request.Destination = dto.Destination;

        request.StartDate = dto.StartDate;

        request.EndDate = dto.EndDate;

        request.Purpose = dto.Purpose;

        request.EstimatedBudget = dto.EstimatedBudget;

        // POLICY CHECK

        if (dto.EstimatedBudget > 50000)
        {
            request.Status = "Policy Violation";
        }
        else
        {
            request.Status = "Override Approved";
        }

        _context.SaveChanges();

        return Ok(request);
    }

    // =================================================
    // START REIMBURSEMENT PROCESSING
    // =================================================

    [Authorize(Roles = "Finance")]
    [HttpPut("start-processing/{id}")]
    public IActionResult StartProcessing(int id)
    {
        var request = _context.TravelRequests
            .FirstOrDefault(x => x.Id == id);

        if (request == null)
        {
            return NotFound();
        }

        request.Status = "Reimbursement Processing";

        _context.AuditLogs.Add(new AuditLog
        {
            Action = "Reimbursement Processing Started",

            PerformedBy = User.Identity?.Name,

            CreatedAt = DateTime.Now,

            Details = $"Finance started reimbursement for request #{id}"
        });

        _context.SaveChanges();

        return Ok(request);
    }

    // dropdown-itinerary

    [HttpGet("approved-for-itinerary")]
    public IActionResult ApprovedForItinerary()
    {
        var data = _context.TravelRequests
            .Where(x => x.Status == "Finance Approved")
            .Select(x => new
            {
                x.Id,
                x.Destination
            })
            .ToList();

        return Ok(data);
    }

    // =================================================
    // TRAVEL COMPLETED
    // =================================================

    [HttpPut("travel-completed/{id}")]
    public IActionResult TravelCompleted(int id)
    {
        var request = _context.TravelRequests
            .FirstOrDefault(x => x.Id == id);

        if (request == null)
        {
            return NotFound();
        }

        request.Status = "Travel Completed";

        _context.SaveChanges();

        return Ok(request);
    }
}