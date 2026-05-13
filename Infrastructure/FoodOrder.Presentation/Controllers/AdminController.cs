using FoodOrder.Abstraction.Services;
using FoodOrder.Abstraction.DTOs;
using FoodOrder.Abstraction.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace FoodOrder.Presentation.Controllers;

[Route("api/[controller]")]
[ApiController]
[Authorize(Roles = "Admin")]
public class AdminController : ControllerBase
{
    private readonly IMenuService _menuService;
    private readonly IOrderService _orderService;

    public AdminController(IMenuService menuService, IOrderService orderService)
    {
        _menuService = menuService;
        _orderService = orderService;
    }

    // Category Management
    [HttpPost("categories")]
    public async Task<IActionResult> CreateCategory([FromBody] CreateUpdateCategoryDto dto)
    {
        var category = await _menuService.CreateCategoryAsync(dto);
        return Ok(category);
    }

    [HttpPut("categories/{id}")]
    public async Task<IActionResult> UpdateCategory(int id, [FromBody] CreateUpdateCategoryDto dto)
    {
        try
        {
            await _menuService.UpdateCategoryAsync(id, dto);
            return NoContent();
        }
        catch (KeyNotFoundException)
        {
            return NotFound();
        }
    }

    [HttpDelete("categories/{id}")]
    public async Task<IActionResult> DeleteCategory(int id)
    {
        try
        {
            await _menuService.DeleteCategoryAsync(id);
            return NoContent();
        }
        catch (KeyNotFoundException)
        {
            return NotFound();
        }
    }

    // Food Item Management
    [HttpPost("items")]
    public async Task<IActionResult> CreateFoodItem([FromBody] CreateUpdateFoodItemDto dto)
    {
        try
        {
            var item = await _menuService.CreateFoodItemAsync(dto);
            return Ok(item);
        }
        catch (ArgumentException ex)
        {
            return BadRequest(new { message = ex.Message });
        }
    }

    [HttpPut("items/{id}")]
    public async Task<IActionResult> UpdateFoodItem(int id, [FromBody] CreateUpdateFoodItemDto dto)
    {
        try
        {
            await _menuService.UpdateFoodItemAsync(id, dto);
            return NoContent();
        }
        catch (KeyNotFoundException)
        {
            return NotFound();
        }
        catch (ArgumentException ex)
        {
            return BadRequest(new { message = ex.Message });
        }
    }

    [HttpDelete("items/{id}")]
    public async Task<IActionResult> DeleteFoodItem(int id)
    {
        try
        {
            await _menuService.DeleteFoodItemAsync(id);
            return NoContent();
        }
        catch (KeyNotFoundException)
        {
            return NotFound();
        }
    }

    // Order Management
    [HttpGet("orders")]
    public async Task<IActionResult> GetAllOrders()
    {
        var orders = await _orderService.GetAllOrdersAsync();
        return Ok(orders);
    }

    [HttpPut("orders/{id}/status")]
    public async Task<IActionResult> UpdateOrderStatus(int id, [FromBody] UpdateOrderStatusDto dto)
    {
        try
        {
            await _orderService.UpdateOrderStatusAsync(id, dto);
            return NoContent();
        }
        catch (KeyNotFoundException)
        {
            return NotFound();
        }
    }
}
