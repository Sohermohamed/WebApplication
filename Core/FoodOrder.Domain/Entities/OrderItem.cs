namespace FoodOrder.Domain.Entities;

public class OrderItem
{
    public int Id { get; set; }
    public int OrderId { get; set; }
    public int FoodItemId { get; set; }
    public string FoodItemName { get; set; } = string.Empty;
    public decimal PriceAtTime { get; set; }
    public int Quantity { get; set; }

    public Order Order { get; set; } = null!;
}
