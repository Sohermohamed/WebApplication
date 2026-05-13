using System.ComponentModel.DataAnnotations;

namespace FoodOrder.Abstraction.DTOs;

public class RegisterDto
{
    [Required]
    [EmailAddress]
    public required string Email { get; set; }
    
    [Required]
    public required string FullName { get; set; }

    [Required]
    public required string PhoneNumber { get; set; }
    
    [Required]
    public required string Password { get; set; }
    
    public string Role { get; set; } = "Customer"; // Customer or Admin
}

public class LoginDto
{
    [Required]
    [EmailAddress]
    public required string Email { get; set; }
    
    [Required]
    public required string Password { get; set; }
}

public class AuthResponseDto
{
    public required string Token { get; set; }
    public required string Email { get; set; }
    public required string Role { get; set; }
}
