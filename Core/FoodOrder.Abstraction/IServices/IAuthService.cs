using FoodOrder.Abstraction.DTOs;

namespace FoodOrder.Abstraction.Services;

public interface IAuthService
{
    Task<AuthResponseDto> RegisterAsync(RegisterDto dto);
    Task<AuthResponseDto> LoginAsync(LoginDto dto);
}
