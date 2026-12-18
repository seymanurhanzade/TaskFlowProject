using Microsoft.AspNetCore.Mvc;
using TaskFlow.Server.ApplicationContext;
using TaskFlow.Server.Model;
using TaskFlow.Server.Model.Required;

namespace TaskFlow.Server.DataManagement.Bussiness.Abstract
{
    public interface IAccountService
    {
        Task<IActionResult> RegisterAsync(UserRegisterDTO model);
        Task<IActionResult> LoginAsync(UserLoginDTO model);
        Task<IActionResult> RefreshTokenAsync(RefreshDTO model);
        Task<IActionResult> ConfirmEmailAsync(Guid id, string token);
        Task<IActionResult> UpdateAsync(UserRequiredDTO model, Guid id);
        Task<UserCurrentRequiredDTO> GetCurrenntUser();
    }
}
