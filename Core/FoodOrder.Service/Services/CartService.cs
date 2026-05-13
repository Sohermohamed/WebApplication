using FoodOrder.Abstraction.Services;
using FoodOrder.Persistence.Data;
using FoodOrder.Abstraction.DTOs;
using FoodOrder.Domain.Entities;
using FoodOrder.Persistence.Data;
using Microsoft.EntityFrameworkCore;

namespace FoodOrder.Service.Services;

public class CartService : ICartService
{
    private readonly AppDbContext _context;

    public CartService(AppDbContext context)
    {
        _context = context;
    }

    public async Task<List<CartItemDto>> GetCartAsync(string userId)
    {
        return await _context.CartItems
            .Include(c => c.FoodItem)
            .Where(c => c.UserId == userId)
            .Select(c => new CartItemDto
            {
                Id = c.Id,
                FoodItemId = c.FoodItemId,
                FoodItemName = c.FoodItem.NameEn,
                Price = c.FoodItem.Price,
                Quantity = c.Quantity
            }).ToListAsync();
    }

    public async Task AddToCartAsync(string userId, AddToCartDto dto)
    {
        var foodItem = await _context.FoodItems.FindAsync(dto.FoodItemId);
        if (foodItem == null) throw new KeyNotFoundException("Food item not found");

        var existingCartItem = await _context.CartItems
            .FirstOrDefaultAsync(c => c.UserId == userId && c.FoodItemId == dto.FoodItemId);

        if (existingCartItem != null)
        {
            existingCartItem.Quantity += dto.Quantity;
        }
        else
        {
            var cartItem = new CartItem
            {
                UserId = userId,
                FoodItemId = dto.FoodItemId,
                Quantity = dto.Quantity
            };
            _context.CartItems.Add(cartItem);
        }

        await _context.SaveChangesAsync();
    }

    public async Task UpdateCartItemAsync(string userId, int cartItemId, UpdateCartDto dto)
    {
        var cartItem = await _context.CartItems.FirstOrDefaultAsync(c => c.Id == cartItemId && c.UserId == userId);
        if (cartItem == null) throw new KeyNotFoundException("Cart item not found");

        cartItem.Quantity = dto.Quantity;
        await _context.SaveChangesAsync();
    }

    public async Task RemoveFromCartAsync(string userId, int cartItemId)
    {
        var cartItem = await _context.CartItems.FirstOrDefaultAsync(c => c.Id == cartItemId && c.UserId == userId);
        if (cartItem == null) throw new KeyNotFoundException("Cart item not found");

        _context.CartItems.Remove(cartItem);
        await _context.SaveChangesAsync();
    }

    public async Task ClearCartAsync(string userId)
    {
        var cartItems = await _context.CartItems.Where(c => c.UserId == userId).ToListAsync();
        _context.CartItems.RemoveRange(cartItems);
        await _context.SaveChangesAsync();
    }
}
