using System.ComponentModel.DataAnnotations;

namespace FoodOrder.Abstraction.DTOs;

public class CategoryDto
{
    public int Id { get; set; }
    public required string NameEn { get; set; }
    public required string NameAr { get; set; }
    public string? DescriptionEn { get; set; }
    public string? DescriptionAr { get; set; }
}

public class CreateUpdateCategoryDto
{
    [Required]
    public required string NameEn { get; set; }
    [Required]
    public required string NameAr { get; set; }
    public string? DescriptionEn { get; set; }
    public string? DescriptionAr { get; set; }
}

public class FoodItemDto
{
    public int Id { get; set; }
    public required string NameEn { get; set; }
    public required string NameAr { get; set; }
    public string? DescriptionEn { get; set; }
    public string? DescriptionAr { get; set; }
    public decimal Price { get; set; }
    public string? ImageUrl { get; set; }
    public int CategoryId { get; set; }
    public string CategoryNameEn { get; set; } = string.Empty;
    public string CategoryNameAr { get; set; } = string.Empty;
}

public class CreateUpdateFoodItemDto
{
    [Required]
    public required string NameEn { get; set; }
    [Required]
    public required string NameAr { get; set; }
    public string? DescriptionEn { get; set; }
    public string? DescriptionAr { get; set; }
    [Required]
    [Range(0.01, 10000)]
    public decimal Price { get; set; }
    public string? ImageUrl { get; set; }
    [Required]
    public int CategoryId { get; set; }
}
