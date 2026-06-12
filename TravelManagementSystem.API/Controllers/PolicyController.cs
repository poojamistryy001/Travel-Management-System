using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using TravelManagementSystem.API.Models.Entities;

[ApiController]
[Route("api/[controller]")]
public class PolicyController : ControllerBase
{
    private readonly ApplicationDbContext _context;

    public PolicyController(ApplicationDbContext context)
    {
        _context = context;
    }

    // ✅ Get Current Policy
    [HttpGet]
    public IActionResult GetPolicy()
    {
        var policy = _context.Policies.FirstOrDefault();

        return Ok(policy);
    }


    // Update Policy - Admin Only
    [Authorize(Roles = "Admin")]
    [HttpPut("{id}")]
    public IActionResult UpdatePolicy(
        int id,
        Policy model)
    {
        var policy = _context.Policies
            .FirstOrDefault(x => x.Id == id);

        if (policy == null)
            return NotFound();

        policy.PolicyName = model.PolicyName;

        policy.MaxBudget = model.MaxBudget;

        policy.UpdatedAt = DateTime.Now;

        _context.SaveChanges();

        return Ok(policy);
    }
}