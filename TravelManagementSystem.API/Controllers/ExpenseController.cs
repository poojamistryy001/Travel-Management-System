using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using TravelManagementSystem.API.Models.DTOs;
using TravelManagementSystem.API.Models.Entities;

namespace TravelManagementSystem.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class ExpenseController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public ExpenseController(ApplicationDbContext context)
        {
            _context = context;
        }

        // =================================================
        // ADD EXPENSE
        // =================================================

        [HttpPost]

        public async Task<IActionResult> AddExpense([FromForm] CreateExpenseDto dto)
        {
            string? filePath = null;

            // =============================================
            // FILE UPLOAD
            // =============================================

            if (dto.Receipt != null)
            {
                var uploadsFolder = Path.Combine(
                    Directory.GetCurrentDirectory(),
                    "wwwroot",
                    "receipts"
                );

                // create folder if not exists

                if (!Directory.Exists(uploadsFolder))
                {
                    Directory.CreateDirectory(uploadsFolder);
                }

                // unique filename

                var uniqueFileName =
                    Guid.NewGuid().ToString() +
                    Path.GetExtension(dto.Receipt.FileName);

                var fileLocation = Path.Combine(
                    uploadsFolder,
                    uniqueFileName
                );

                using (var stream = new FileStream(
                    fileLocation,
                    FileMode.Create))
                {
                    await dto.Receipt.CopyToAsync(stream);
                }

                filePath = "/receipts/" + uniqueFileName;
            }

            
            // =============================================
            // SAVE EXPENSE
            // =============================================

            var expense = new Expense
            {
                TravelRequestId = dto.TravelRequestId,
                Category = dto.Category,
                Amount = dto.Amount,
                ReceiptPath = filePath,
                Status = "Pending"
            };

            _context.Expenses.Add(expense);

            // =============================================
            // UPDATE TRAVEL REQUEST STATUS
            // =============================================

            var request = _context.TravelRequests
                .FirstOrDefault(x => x.Id == dto.TravelRequestId);

            if (request != null)
            {
                request.Status = "Expense Submitted";

                // Total actual expense

                request.ActualExpense = _context.Expenses
                    .Where(x => x.TravelRequestId == dto.TravelRequestId)
                    .Sum(x => x.Amount);

                // Difference

                request.ExpenseDifference =
                    request.ActualExpense -
                    request.EstimatedBudget;
            }

            await _context.SaveChangesAsync();


            return Ok(expense);

        }

        // =================================================
        // GET EXPENSES
        // =================================================

        [HttpGet]
        public IActionResult GetAllExpenses()
        {
            var expenses = _context.Expenses
                .OrderByDescending(x => x.Id)
                .ToList();

            return Ok(expenses);
        }

        // =================================================
        // SAVE ACTUAL EXPENSE
        // =================================================

        [HttpPut("actual-expense/{id}")]
        public IActionResult SaveActualExpense(
            int id,
            ActualExpenseDto dto)
        {
            var request = _context.TravelRequests
                .FirstOrDefault(x => x.Id == id);

            if (request == null)
            {
                return NotFound();
            }

            request.ActualExpense = dto.ActualExpense;

            request.ExpenseDifference =
                dto.ActualExpense -
                request.EstimatedBudget;

            request.Status = "Expense Submitted";

            _context.SaveChanges();

            return Ok(request);
        }
    }
}