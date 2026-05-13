using FoodOrder.Domain.Entities;
using Microsoft.AspNetCore.Identity;
using Microsoft.Extensions.DependencyInjection;

namespace FoodOrder.Persistence.Data;

public static class DbSeeder
{
    public static async Task SeedAsync(IServiceProvider serviceProvider)
    {
        var roleManager = serviceProvider.GetRequiredService<RoleManager<IdentityRole>>();
        var userManager = serviceProvider.GetRequiredService<UserManager<ApplicationUser>>();
        var context = serviceProvider.GetRequiredService<AppDbContext>();

        // 1. Seed Roles
        var roles = new[] { "Admin", "Customer" };
        foreach (var role in roles)
        {
            if (!await roleManager.RoleExistsAsync(role))
            {
                await roleManager.CreateAsync(new IdentityRole(role));
            }
        }

        // 2. Seed Admin User
        var adminEmail = "Sohermohamed629@gmail.com";
        var adminName = "Soher Mohamed";
        var adminPassword = "yumyum@123";

        var existingAdmin = await userManager.FindByEmailAsync(adminEmail);
        if (existingAdmin == null)
        {
            var adminUser = new ApplicationUser
            {
                UserName = adminEmail,
                Email = adminEmail,
                FullName = adminName,
                EmailConfirmed = true,
                SecurityStamp = Guid.NewGuid().ToString()
            };

            var result = await userManager.CreateAsync(adminUser, adminPassword);
            if (result.Succeeded)
            {
                await userManager.AddToRoleAsync(adminUser, "Admin");
            }
            else
            {
                Console.WriteLine($"Failed to create admin user: {string.Join(", ", result.Errors.Select(e => e.Description))}");
            }
        }

        // 3. Seed Menu Items
        if (!context.Categories.Any())
        {
            var pizzaCategory = new Category { NameEn = "Pizza", NameAr = "بيتزا", DescriptionEn = "Delicious pizzas", DescriptionAr = "بيتزا لذيذة" };
            var burgerCategory = new Category { NameEn = "Burger", NameAr = "برجر", DescriptionEn = "Juicy burgers", DescriptionAr = "برجر طازج" };
            
            context.Categories.AddRange(pizzaCategory, burgerCategory);
            await context.SaveChangesAsync();

            var foodItems = new List<FoodItem>
            {
                new FoodItem
                {
                    CategoryId = pizzaCategory.Id,
                    NameEn = "Margherita Pizza",
                    NameAr = "بيتزا مارغريتا",
                    DescriptionEn = "Classic cheese and tomato",
                    DescriptionAr = "جبنة وطماطم كلاسيكية",
                    Price = 120.00m,
                    ImageUrl = "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500&q=80"
                },
                new FoodItem
                {
                    CategoryId = pizzaCategory.Id,
                    NameEn = "Pepperoni Pizza",
                    NameAr = "بيتزا بيبيروني",
                    DescriptionEn = "Spicy pepperoni slices",
                    DescriptionAr = "شرائح بيبيروني حارة",
                    Price = 150.00m,
                    ImageUrl = "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500&q=80"
                },
                new FoodItem
                {
                    CategoryId = burgerCategory.Id,
                    NameEn = "Classic Beef Burger",
                    NameAr = "برجر لحم كلاسيكي",
                    DescriptionEn = "With cheese and pickles",
                    DescriptionAr = "مع جبن ومخلل",
                    Price = 90.00m,
                    ImageUrl = "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&q=80"
                }
            };

            context.FoodItems.AddRange(foodItems);
            await context.SaveChangesAsync();
        }
    }
}
