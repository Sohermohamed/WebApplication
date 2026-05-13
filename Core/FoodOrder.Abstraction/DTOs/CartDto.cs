using System.ComponentModel.DataAnnotations;

namespace FoodOrder.Abstraction.DTOs;

public class CartItemDto
{
    public int Id { get; set; }
    public int FoodItemId { get; set; }
    public string FoodItemName { get; set; } = string.Empty;
    public decimal Price { get; set; }
    public int Quantity { get; set; }
    public decimal Total => Price * Quantity;
}

public class AddToCartDto
{
    [Required]
    public int FoodItemId { get; set; }
    [Required]
    [Range(1, 100)]
    public int Quantity { get; set; }
}

public class UpdateCartDto
{
    [Required]
    [Range(1, 100)]
    public int Quantity { get; set; }
}
