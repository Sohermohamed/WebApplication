using FoodOrder.Abstraction.DTOs;

namespace FoodOrder.Abstraction.Services;

public interface ICartService
{
    Task<List<CartItemDto>> GetCartAsync(string userId);
    Task AddToCartAsync(string userId, AddToCartDto dto);
    Task UpdateCartItemAsync(string userId, int cartItemId, UpdateCartDto dto);
    Task RemoveFromCartAsync(string userId, int cartItemId);
    Task ClearCartAsync(string userId);
}
