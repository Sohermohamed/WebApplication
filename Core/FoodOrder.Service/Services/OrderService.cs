using FoodOrder.Abstraction.Services;
using FoodOrder.Persistence.Data;
using FoodOrder.Abstraction.DTOs;
using FoodOrder.Domain.Entities;
using FoodOrder.Domain.Enums;
using FoodOrder.Persistence.Data;
using Microsoft.EntityFrameworkCore;

namespace FoodOrder.Service.Services;

public class OrderService : IOrderService
{
    private readonly AppDbContext _context;
    private readonly ICartService _cartService;

    public OrderService(AppDbContext context, ICartService cartService)
    {
        _context = context;
        _cartService = cartService;
    }

    public async Task<OrderDto> PlaceOrderAsync(string userId, PlaceOrderDto dto)
    {
        var cartItems = await _context.CartItems
            .Include(c => c.FoodItem)
            .Where(c => c.UserId == userId)
            .ToListAsync();

        if (!cartItems.Any()) throw new InvalidOperationException("Cart is empty");

        var order = new Order
        {
            UserId = userId,
            PaymentMethod = dto.PaymentMethod,
            DeliveryAddress = dto.DeliveryAddress,
            PhoneNumber = dto.PhoneNumber,
            Status = OrderStatus.Pending,
            TotalAmount = cartItems.Sum(c => c.Quantity * c.FoodItem.Price),
            OrderItems = cartItems.Select(c => new OrderItem
            {
                FoodItemId = c.FoodItemId,
                FoodItemName = c.FoodItem.NameEn,
                PriceAtTime = c.FoodItem.Price,
                Quantity = c.Quantity
            }).ToList()
        };

        _context.Orders.Add(order);
        _context.CartItems.RemoveRange(cartItems);
        
        await _context.SaveChangesAsync();

        return await GetOrderByIdAsync(order.Id, userId);
    }

    public async Task<List<OrderDto>> GetUserOrdersAsync(string userId)
    {
        return await _context.Orders
            .Include(o => o.OrderItems)
            .Where(o => o.UserId == userId)
            .OrderByDescending(o => o.CreatedAt)
            .Select(o => MapToDto(o))
            .ToListAsync();
    }

    public async Task<OrderDto> GetOrderByIdAsync(int id, string userId)
    {
        var order = await _context.Orders
            .Include(o => o.OrderItems)
            .FirstOrDefaultAsync(o => o.Id == id && o.UserId == userId);

        if (order == null) throw new KeyNotFoundException("Order not found");

        return MapToDto(order);
    }

    public async Task<List<OrderDto>> GetAllOrdersAsync()
    {
        return await _context.Orders
            .Include(o => o.OrderItems)
            .OrderByDescending(o => o.CreatedAt)
            .Select(o => MapToDto(o))
            .ToListAsync();
    }

    public async Task UpdateOrderStatusAsync(int id, UpdateOrderStatusDto dto)
    {
        var order = await _context.Orders.FindAsync(id);
        if (order == null) throw new KeyNotFoundException("Order not found");

        order.Status = Enum.Parse<OrderStatus>(dto.Status, true);
        await _context.SaveChangesAsync();
    }

    private static OrderDto MapToDto(Order order)
    {
        return new OrderDto
        {
            Id = order.Id,
            UserId = order.UserId,
            TotalAmount = order.TotalAmount,
            Status = order.Status.ToString(),
            PaymentMethod = order.PaymentMethod,
            DeliveryAddress = order.DeliveryAddress,
            PhoneNumber = order.PhoneNumber,
            CreatedAt = order.CreatedAt,
            Items = order.OrderItems.Select(oi => new OrderItemDto
            {
                Id = oi.Id,
                FoodItemId = oi.FoodItemId,
                FoodItemName = oi.FoodItemName,
                PriceAtTime = oi.PriceAtTime,
                Quantity = oi.Quantity
            }).ToList()
        };
    }
}
