using System.ComponentModel.DataAnnotations;

namespace FoodOrder.Abstraction.DTOs;

public class OrderDto
{
    public int Id { get; set; }
    public required string UserId { get; set; }
    public decimal TotalAmount { get; set; }
    public string Status { get; set; } = string.Empty;
    public string PaymentMethod { get; set; } = string.Empty;
    public string DeliveryAddress { get; set; } = string.Empty;
    public string PhoneNumber { get; set; } = string.Empty;
    public DateTime CreatedAt { get; set; }
    public List<OrderItemDto> Items { get; set; } = new();
}

public class OrderItemDto
{
    public int Id { get; set; }
    public int FoodItemId { get; set; }
    public string FoodItemName { get; set; } = string.Empty;
    public decimal PriceAtTime { get; set; }
    public int Quantity { get; set; }
}

public class PlaceOrderDto
{
    [Required]
    public string PaymentMethod { get; set; } = "CashOnDelivery"; // "CashOnDelivery" or "OnlinePayment"
    
    [Required]
    public required string DeliveryAddress { get; set; }

    [Required]
    public required string PhoneNumber { get; set; }
}

public class UpdateOrderStatusDto
{
    [Required]
    public string Status { get; set; } = string.Empty;
}
