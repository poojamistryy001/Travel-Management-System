using Microsoft.AspNetCore.Mvc;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using TravelManagementSystem.API.Models.Entities;
using TravelManagementSystem.API.Models.DTOs;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly ApplicationDbContext _context;
    private readonly IConfiguration _config;

    public AuthController(ApplicationDbContext context, IConfiguration config)
    {
        _context = context;
        _config = config;
    }

    // ✅ REGISTER
    [HttpPost("register")]
    public IActionResult Register(User user)
    {
        // Fix ManagerId issue
        if (user.ManagerId == 0)
        {
            user.ManagerId = null;
        }

        _context.Users.Add(user);
        _context.SaveChanges();

        // Return safe response (no password)
        return Ok(new
        {
            user.Id,
            user.Name,
            user.Email,
            user.Role
        });
    }

    // ✅ LOGIN
    [HttpPost("login")]
    public IActionResult Login(LoginDto login)
    {
        var user = _context.Users
            .FirstOrDefault(x => x.Email == login.Email && x.Password == login.Password);

        if (user == null)
            return Unauthorized("Invalid email or password");

        var token = GenerateToken(user);

        return Ok(new
        {
            token = token,
            role = user.Role,
            name = user.Name
        });
    }

    // 🔐 GENERATE JWT TOKEN
    private string GenerateToken(User user)
    {
        var claims = new[]
        {
            new Claim(ClaimTypes.Name, user.Email),
            new Claim(ClaimTypes.Role, user.Role),
            new Claim("UserId", user.Id.ToString())
        };

        var key = new SymmetricSecurityKey(
            Encoding.UTF8.GetBytes(_config["Jwt:Key"]));

        var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

        var token = new JwtSecurityToken(
            claims: claims,
            expires: DateTime.Now.AddHours(2),
            signingCredentials: creds);

        return new JwtSecurityTokenHandler().WriteToken(token);
    }

    // get manager-list
    [HttpGet("managers")]
    public IActionResult GetManagers()
    {
        var managers = _context.Users
            .Where(x => x.Role == "Manager")
            .Select(x => new
            {
                x.Id,
                x.Name
            })
            .ToList();

        return Ok(managers);
    }
}