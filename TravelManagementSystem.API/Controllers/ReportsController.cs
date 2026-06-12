using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace TravelManagementSystem.API.Controllers
{ 
[ApiController]
[Route("api/[controller]")]
[Authorize]
public class ReportsController : ControllerBase
{
    private readonly ApplicationDbContext _context;

    public ReportsController(ApplicationDbContext context)
    {
        _context = context;
    }

    // ✅ Total Travel Cost Report
    [HttpGet("travel-costs")]
    public IActionResult GetTravelCosts()
    {
        var result = _context.TravelRequests
            .Select(x => new
            {
                x.Id,
                x.Destination,
                x.EstimatedBudget,
                x.Status
            })
            .ToList();

        return Ok(result);
    }

    // ✅ Employee Travel History
    [HttpGet("employee-history/{userId}")]
    public IActionResult GetEmployeeHistory(int userId)
    {
        var history = _context.TravelRequests
            .Where(x => x.UserId == userId)
            .ToList();

        return Ok(history);
    }

    // ✅ Expense Summary
    [HttpGet("expense-summary")]
    public IActionResult GetExpenseSummary()
    {
        var total = _context.Expenses
            .Sum(x => x.Amount);

        return Ok(new
        {
            TotalExpense = total
        });
    }
}
}