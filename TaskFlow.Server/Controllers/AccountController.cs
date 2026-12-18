using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;
using TaskFlow.Server.DataManagement.Bussiness.Abstract;
using TaskFlow.Server.Model;
using TaskFlow.Server.Model.Required;


// For more information on enabling Web API for empty projects, visit https://go.microsoft.com/fwlink/?LinkID=397860

namespace TaskFlow.Server.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AccountController : ControllerBase
    {
        private readonly IAccountService _accountService;
        public AccountController(IAccountService accountService)
        {
            _accountService = accountService;
        }

        [HttpGet("test-auth")]
        [Authorize(AuthenticationSchemes = JwtBearerDefaults.AuthenticationScheme)]
        public IActionResult TestAuth()
        {
            return Ok(new
            {
                message = "Token geçerli",
                userId = User.FindFirstValue(
                    ClaimTypes.NameIdentifier
                )
            });
        }

        
        [HttpPost("auth/register")]
        public async Task<IActionResult> Register([FromBody] UserRegisterDTO model)
        {
            return await _accountService.RegisterAsync(model);
        }

        [HttpPost("auth/login")]
        public async Task<IActionResult> Login([FromBody] UserLoginDTO model)
        {
            return await _accountService.LoginAsync(model);
        }

        [HttpGet("auth/confirmed-email")]
        public async Task<IActionResult> ConfilmedEmail(Guid userId, string token)
        {
            return await _accountService.ConfirmEmailAsync(userId, token);
        }
        [HttpPut("auth/update")]
        public async Task<IActionResult> UserUpdate(UserRequiredDTO entity, Guid id)
        {
            return await _accountService.UpdateAsync(entity, id);
        }

        // PUT api/<AccountController>/5
        //[HttpPut("{id}")]
        //public void Put(int id, [FromBody] string value)
        //{
        //}

        // DELETE api/<AccountController>/5
        //[HttpDelete("{id}")]
        //public void Delete(int id)
        //{
        //}

        [HttpGet("auth/current-user")]
        public async Task<UserCurrentRequiredDTO> GetCurrenntUser()
        {
            var user = await _accountService.GetCurrenntUser();
            return user;
        }
    }
}
