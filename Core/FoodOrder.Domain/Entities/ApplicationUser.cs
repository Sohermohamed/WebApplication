using Microsoft.AspNetCore.Identity;

namespace FoodOrder.Domain.Entities;

public class ApplicationUser : IdentityUser
{
    public string FullName { get; set; } = string.Empty;
}
