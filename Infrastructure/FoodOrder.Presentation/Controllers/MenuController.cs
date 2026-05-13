using FoodOrder.Abstraction.Services;
using FoodOrder.Abstraction.DTOs;
using FoodOrder.Abstraction.Services;
using Microsoft.AspNetCore.Mvc;

namespace FoodOrder.Presentation.Controllers;

[Route("api/[controller]")]
[ApiController]
public class MenuController : ControllerBase
{
    private readonly IMenuService _menuService;

    public MenuController(IMenuService menuService)
    {
        _menuService = menuService;
    }

    [HttpGet("categories")]
    public async Task<IActionResult> GetCategories()
    {
        var categories = await _menuService.GetAllCategoriesAsync();
        return Ok(categories);
    }

    [HttpGet("categories/{id}")]
    public async Task<IActionResult> GetCategory(int id)
    {
        try
        {
            var category = await _menuService.GetCategoryByIdAsync(id);
            return Ok(category);
        }
        catch (KeyNotFoundException)
        {
            return NotFound();
        }
    }

    [HttpGet("items")]
    public async Task<IActionResult> GetFoodItems([FromQuery] int? categoryId)
    {
        if (categoryId.HasValue)
        {
            var items = await _menuService.GetFoodItemsByCategoryAsync(categoryId.Value);
            return Ok(items);
        }
        else
        {
            var items = await _menuService.GetAllFoodItemsAsync();
            return Ok(items);
        }
    }

    [HttpGet("items/{id}")]
    public async Task<IActionResult> GetFoodItem(int id)
    {
        try
        {
            var item = await _menuService.GetFoodItemByIdAsync(id);
            return Ok(item);
        }
        catch (KeyNotFoundException)
        {
            return NotFound();
        }
    }
}
