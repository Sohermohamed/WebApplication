using FoodOrder.Abstraction.DTOs;
using FoodOrder.Domain.Enums;

namespace FoodOrder.Abstraction.Services;

public interface IOrderService
{
    Task<OrderDto> PlaceOrderAsync(string userId, PlaceOrderDto dto);
    Task<List<OrderDto>> GetUserOrdersAsync(string userId);
    Task<OrderDto> GetOrderByIdAsync(int id, string userId);
    Task<List<OrderDto>> GetAllOrdersAsync();
    Task UpdateOrderStatusAsync(int id, UpdateOrderStatusDto dto);
}
