namespace FoodOrder.Domain.Entities;

public class CartItem
{
    public int Id { get; set; }
    public required string UserId { get; set; }
    public int FoodItemId { get; set; }
    public int Quantity { get; set; }

    public FoodItem FoodItem { get; set; } = null!;
    public ApplicationUser User { get; set; } = null!;
}
