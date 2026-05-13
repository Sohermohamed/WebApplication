using FoodOrder.Abstraction.Services;
using FoodOrder.Persistence.Data;
using FoodOrder.Abstraction.DTOs;
using FoodOrder.Domain.Entities;
using FoodOrder.Persistence.Data;
using Microsoft.EntityFrameworkCore;

namespace FoodOrder.Service.Services;

public class MenuService : IMenuService
{
    private readonly AppDbContext _context;

    public MenuService(AppDbContext context)
    {
        _context = context;
    }

    // Categories
    public async Task<List<CategoryDto>> GetAllCategoriesAsync()
    {
        return await _context.Categories
            .Select(c => new CategoryDto
            {
                Id = c.Id,
                NameEn = c.NameEn,
                NameAr = c.NameAr,
                DescriptionEn = c.DescriptionEn,
                DescriptionAr = c.DescriptionAr
            }).ToListAsync();
    }

    public async Task<CategoryDto> GetCategoryByIdAsync(int id)
    {
        var category = await _context.Categories.FindAsync(id);
        if (category == null) throw new KeyNotFoundException("Category not found");

        return new CategoryDto
        {
            Id = category.Id,
            NameEn = category.NameEn,
            NameAr = category.NameAr,
            DescriptionEn = category.DescriptionEn,
            DescriptionAr = category.DescriptionAr
        };
    }

    public async Task<CategoryDto> CreateCategoryAsync(CreateUpdateCategoryDto dto)
    {
        var category = new Category
        {
            NameEn = dto.NameEn,
            NameAr = dto.NameAr,
            DescriptionEn = dto.DescriptionEn,
            DescriptionAr = dto.DescriptionAr
        };

        _context.Categories.Add(category);
        await _context.SaveChangesAsync();

        return await GetCategoryByIdAsync(category.Id);
    }

    public async Task UpdateCategoryAsync(int id, CreateUpdateCategoryDto dto)
    {
        var category = await _context.Categories.FindAsync(id);
        if (category == null) throw new KeyNotFoundException("Category not found");

        category.NameEn = dto.NameEn;
        category.NameAr = dto.NameAr;
        category.DescriptionEn = dto.DescriptionEn;
        category.DescriptionAr = dto.DescriptionAr;

        await _context.SaveChangesAsync();
    }

    public async Task DeleteCategoryAsync(int id)
    {
        var category = await _context.Categories.FindAsync(id);
        if (category == null) throw new KeyNotFoundException("Category not found");

        _context.Categories.Remove(category);
        await _context.SaveChangesAsync();
    }

    // Food Items
    public async Task<List<FoodItemDto>> GetAllFoodItemsAsync()
    {
        return await _context.FoodItems.Include(f => f.Category)
            .Select(f => new FoodItemDto
            {
                Id = f.Id,
                NameEn = f.NameEn,
                NameAr = f.NameAr,
                DescriptionEn = f.DescriptionEn,
                DescriptionAr = f.DescriptionAr,
                Price = f.Price,
                ImageUrl = f.ImageUrl,
                CategoryId = f.CategoryId,
                CategoryNameEn = f.Category.NameEn,
                CategoryNameAr = f.Category.NameAr
            }).ToListAsync();
    }

    public async Task<List<FoodItemDto>> GetFoodItemsByCategoryAsync(int categoryId)
    {
        return await _context.FoodItems.Include(f => f.Category).Where(f => f.CategoryId == categoryId)
            .Select(f => new FoodItemDto
            {
                Id = f.Id,
                NameEn = f.NameEn,
                NameAr = f.NameAr,
                DescriptionEn = f.DescriptionEn,
                DescriptionAr = f.DescriptionAr,
                Price = f.Price,
                ImageUrl = f.ImageUrl,
                CategoryId = f.CategoryId,
                CategoryNameEn = f.Category.NameEn,
                CategoryNameAr = f.Category.NameAr
            }).ToListAsync();
    }

    public async Task<FoodItemDto> GetFoodItemByIdAsync(int id)
    {
        var foodItem = await _context.FoodItems.Include(f => f.Category).FirstOrDefaultAsync(f => f.Id == id);
        if (foodItem == null) throw new KeyNotFoundException("Food item not found");

        return new FoodItemDto
        {
            Id = foodItem.Id,
            NameEn = foodItem.NameEn,
            NameAr = foodItem.NameAr,
            DescriptionEn = foodItem.DescriptionEn,
            DescriptionAr = foodItem.DescriptionAr,
            Price = foodItem.Price,
            ImageUrl = foodItem.ImageUrl,
            CategoryId = foodItem.CategoryId,
            CategoryNameEn = foodItem.Category.NameEn,
            CategoryNameAr = foodItem.Category.NameAr
        };
    }

    public async Task<FoodItemDto> CreateFoodItemAsync(CreateUpdateFoodItemDto dto)
    {
        var categoryExists = await _context.Categories.AnyAsync(c => c.Id == dto.CategoryId);
        if (!categoryExists) throw new ArgumentException("Invalid CategoryId");

        var foodItem = new FoodItem
        {
            NameEn = dto.NameEn,
            NameAr = dto.NameAr,
            DescriptionEn = dto.DescriptionEn,
            DescriptionAr = dto.DescriptionAr,
            Price = dto.Price,
            ImageUrl = dto.ImageUrl,
            CategoryId = dto.CategoryId
        };

        _context.FoodItems.Add(foodItem);
        await _context.SaveChangesAsync();

        return await GetFoodItemByIdAsync(foodItem.Id);
    }

    public async Task UpdateFoodItemAsync(int id, CreateUpdateFoodItemDto dto)
    {
        var foodItem = await _context.FoodItems.FindAsync(id);
        if (foodItem == null) throw new KeyNotFoundException("Food item not found");

        var categoryExists = await _context.Categories.AnyAsync(c => c.Id == dto.CategoryId);
        if (!categoryExists) throw new ArgumentException("Invalid CategoryId");

        foodItem.NameEn = dto.NameEn;
        foodItem.NameAr = dto.NameAr;
        foodItem.DescriptionEn = dto.DescriptionEn;
        foodItem.DescriptionAr = dto.DescriptionAr;
        foodItem.Price = dto.Price;
        foodItem.ImageUrl = dto.ImageUrl;
        foodItem.CategoryId = dto.CategoryId;

        await _context.SaveChangesAsync();
    }

    public async Task DeleteFoodItemAsync(int id)
    {
        var foodItem = await _context.FoodItems.FindAsync(id);
        if (foodItem == null) throw new KeyNotFoundException("Food item not found");

        _context.FoodItems.Remove(foodItem);
        await _context.SaveChangesAsync();
    }
}
