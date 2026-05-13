using FoodOrder.Abstraction.DTOs;

namespace FoodOrder.Abstraction.Services;

public interface IMenuService
{
    Task<List<CategoryDto>> GetAllCategoriesAsync();
    Task<CategoryDto> GetCategoryByIdAsync(int id);
    Task<CategoryDto> CreateCategoryAsync(CreateUpdateCategoryDto dto);
    Task UpdateCategoryAsync(int id, CreateUpdateCategoryDto dto);
    Task DeleteCategoryAsync(int id);

    Task<List<FoodItemDto>> GetAllFoodItemsAsync();
    Task<List<FoodItemDto>> GetFoodItemsByCategoryAsync(int categoryId);
    Task<FoodItemDto> GetFoodItemByIdAsync(int id);
    Task<FoodItemDto> CreateFoodItemAsync(CreateUpdateFoodItemDto dto);
    Task UpdateFoodItemAsync(int id, CreateUpdateFoodItemDto dto);
    Task DeleteFoodItemAsync(int id);
}
