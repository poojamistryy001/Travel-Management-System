using Microsoft.EntityFrameworkCore;
using System.Reflection.Emit;
using TravelManagementSystem.API.Models.Entities;
public class ApplicationDbContext : DbContext
{
    public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options) : base(options) { }

    public DbSet<User> Users { get; set; }
    public DbSet<TravelRequest> TravelRequests { get; set; }
    public DbSet<Approval> Approvals { get; set; }
    public DbSet<Expense> Expenses { get; set; }
    public DbSet<Itinerary> Itineraries { get; set; }
    public DbSet<AuditLog> AuditLogs { get; set; }
    public DbSet<Policy> Policies { get; set; }
    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<TravelRequest>()
            .Property(t => t.EstimatedBudget)
            .HasPrecision(18, 2);

        modelBuilder.Entity<Expense>()
            .Property(x => x.Amount)
            .HasPrecision(18, 2);

        modelBuilder.Entity<TravelRequest>()
            .Property(x => x.ActualExpense)
            .HasPrecision(18, 2);

        modelBuilder.Entity<TravelRequest>()
            .Property(x => x.ExpenseDifference)
            .HasPrecision(18, 2);
    }
}