using Azure.Core;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Identity.UI.Services;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Security.Cryptography;
using System.Text;
using TaskFlow.Server.ApplicationContext;
using TaskFlow.Server.Common.CurrentUser;
using TaskFlow.Server.DataManagement.Bussiness.Abstract;
using TaskFlow.Server.DataManagement.Entity;
using TaskFlow.Server.DataManagement.Repository.Abstract;
using TaskFlow.Server.Model;
using TaskFlow.Server.Model.Required;

namespace TaskFlow.Server.DataManagement.Bussiness.Concrate
{
    public class AccountConcrateService : IAccountService
    {
        private readonly IdentityContext _dbContext;
        private readonly IRepository<Users> _repository;
        private readonly IRepository<Workspace> _workspaceRepository;
        private readonly UserManager<Users> _userManager;
        private readonly SignInManager<Users> _signInManager;
        private readonly IConfiguration _configuration;
        private readonly LinkGenerator _linkGenerator;
        private readonly IEmailSender _emailSender;
        private readonly ICurrentUserService _currentUserService;

        public AccountConcrateService(IdentityContext dbContext, UserManager<Users> userManager, SignInManager<Users> signInManager,
            IConfiguration configuration, IEmailSender emailSender, LinkGenerator linkGenerator,IRepository<Users> repository, 
            IRepository<Workspace> workspaceRepository, ICurrentUserService currentUserService)
        {
            _dbContext = dbContext;
            _userManager = userManager;
            _signInManager = signInManager;
            _configuration = configuration;
            _emailSender = emailSender;
            _linkGenerator = linkGenerator;
            _repository = repository;
            _workspaceRepository= workspaceRepository;
            _currentUserService = currentUserService;
        }

        public async Task<IActionResult> RegisterAsync([FromBody] UserRegisterDTO model)
        {
            try
            {
                var randomNumber = new Random().Next(10000000, 99999999);
                var randomNumberforTag = new Random().Next(1000, 9999);
                var randomTag = ClearTurkishCharacters(char.ToUpper(model.Name[0]).ToString() + char.ToUpper(model.Surname[0]).ToString() + randomNumberforTag);

                var user = new Users { Name = model.Name.Trim(), Surname = model.Surname.Trim(), UserName = Guid.NewGuid().ToString(), Email = model.Email.ToLower(), Tag = randomTag };

                var result = await _userManager.CreateAsync(user, model.Password);

                if (!result.Succeeded)
                {
                    return new BadRequestObjectResult(new
                    {
                        message = "Kayıt oluşturulamadı.",
                        errors = result.Errors
                    });
                }
                else
                {
                    await _userManager.AddToRoleAsync(user, "Member");
                    await _dbContext.SaveChangesAsync();

                    var entity = new Workspace
                    {
                        Name = user.Name,
                        Surname = user.Surname,
                        OwnerId = user.Id
                    };

                    _workspaceRepository.Create(entity);

                    try
                    {
                        var code = await _userManager.GenerateEmailConfirmationTokenAsync(user);

                        var url = _linkGenerator.GetPathByAction("ConfilmedEmail", "Account", new { userId = user.Id, token = code });
                        var ClientUri = "https://localhost:7029";
                        //await _emailSender.SendEmailAsync(model.Email, "Hesabınızı Onaylayın", $"Lütfen hesabınızı onaylamak için aşağıdaki linke tıklayın :) </br> <a href='{model.ClientUri}{url}'>buraya tıklayın</a>.");
                        await _emailSender.SendEmailAsync(model.Email, "Hesabınızı Onaylayın", $" <html>" +
                            $"<body style='font-family: Arial; padding: 20px; text-align: center;'>" +
                            $"<h2>Merhaba {user.Name},</h2></br>" +
                            $"<p>Hesabınızı onaylamak için lütfen aşağıdaki bağlantıya tıklayın:</p>" +
                            $"<p><a href='{ClientUri}{url}' style='background:#b31ad9; color:white; padding:10px 20px; text-decoration:none; border-radius:5px;'>Hesabı Onayla</a></p> </br>" +
                            $"<p>Harika günler dileriz! </p>" +
                            $"</body>" +
                            $"</html>");

                        await _signInManager.SignInAsync(user, isPersistent: false);

                        return new OkObjectResult(new { message = "BAŞARILI", userId = user.Id, token = code, Url = url, UserTag = user.Tag });
                    }
                    catch (Exception ex)
                    {
                        return new BadRequestObjectResult(new { message = "Hata-------", detail = ex.Message });
                    }

                    return new OkObjectResult(new { message = "Kaydınız oluşturuldu." });

                }

            }
            catch (Exception ex)
            {
                {
                    return new BadRequestObjectResult(new { message = "BİR HATA OLUŞTU.", detail = ex.Message });
                }

            }
        }

        public async Task<IActionResult> LoginAsync(UserLoginDTO model)
        {
            if (model.Email == null || model.Password == null)
            {
                return new BadRequestObjectResult(new { message = "Email veya şifre alanı boş olamaz." });
            }
            else
            {
                var userModel = await _userManager.FindByEmailAsync(model.Email);

                if (userModel == null)
                {
                    return new UnauthorizedObjectResult (new { message = "Email adresine ait bir kullanıcı bulunamadı." });
                }
                else
                {
                    var confirmedEmail = await _userManager.IsEmailConfirmedAsync(userModel);
                    //if (!confirmedEmail) return new BadRequestObjectResult("Email onaylanmadı.");

                    var passwordCorrect = await _userManager.CheckPasswordAsync(userModel, model.Password);
                    if (!passwordCorrect)
                    {
                        return new BadRequestObjectResult(new
                        {
                            message = "Şifre hatalı."
                        });
                    }

                    var accessToken = await GenerateAccessTokenAsync(userModel);

                    var refreshToken = GenerateRefreshToken();

                    var refreshTokenEntity = new RefreshToken
                    {
                        Id = Guid.NewGuid(),
                        UserId = userModel.Id,
                        TokenHash = HashToken(refreshToken),
                        CreatedAt = DateTime.UtcNow,
                        ExpiresAt = DateTime.UtcNow.AddDays(30),
                        RevokedAt = null
                    };

                    _dbContext.RefreshTokens.Add(refreshTokenEntity);

                    await _dbContext.SaveChangesAsync();

                    return new OkObjectResult(new
                    {
                        id = refreshTokenEntity.UserId,
                        UserTag = userModel.Tag,
                        accessToken = accessToken,
                        refreshToken = refreshToken

                    });
                }
            }

        }

        private async Task<string> GenerateAccessTokenAsync(Users user)
        {
            var userRole = (await _userManager.GetRolesAsync(user))
                .FirstOrDefault() ?? "";

            var tokenHandler = new JwtSecurityTokenHandler();

            var tokenDescriptor = new SecurityTokenDescriptor
            {
                Subject = new ClaimsIdentity(new[]
                {
                    new Claim(ClaimTypes.NameIdentifier, user.Id.ToString()),
                    new Claim(ClaimTypes.Name, user.UserName ?? ""),
                    new Claim("name", user.Name ?? ""),
                    new Claim("tag", user.Tag ?? ""),
                    new Claim(ClaimTypes.Email, user.Email ?? ""),
                    new Claim(ClaimTypes.Role, userRole)

                }),
                Issuer = _configuration["Jwt:Issuer"],
                Audience = _configuration["Jwt:Audience"],
                Expires = DateTime.UtcNow.AddDays(15),
                SigningCredentials = new SigningCredentials(
                    new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_configuration["Api:Key"] ?? "null-key")), SecurityAlgorithms.HmacSha256Signature)
            };

            var token = tokenHandler.CreateToken(tokenDescriptor);
            return tokenHandler.WriteToken(token);

        }

        private string GenerateRefreshToken()
        {
            return Convert.ToBase64String(
                RandomNumberGenerator.GetBytes(64));
        }

        private string HashToken(string token)
        {
            var hash = SHA256.HashData(
                Encoding.UTF8.GetBytes(token));

            return Convert.ToBase64String(hash);
        }
        public async Task<IActionResult> RefreshTokenAsync(RefreshDTO model)
        {
            if (string.IsNullOrWhiteSpace(model.RefreshToken))
            {
                return new BadRequestObjectResult(new
                {
                    message = "Refresh token boş olamaz."
                });
            }

            var tokenHash = HashToken(model.RefreshToken);

            var storedToken = await _dbContext.RefreshTokens
                .Include(x => x.User)
                .FirstOrDefaultAsync(x =>
                x.TokenHash == tokenHash &&
                x.RevokedAt == null);

            if (storedToken == null)
            {
                return new UnauthorizedObjectResult(new
                {
                    message = "Geçersiz refresh token."
                });
            }

            if (storedToken.ExpiresAt <= DateTime.UtcNow)
            {
                return new UnauthorizedObjectResult(new
                {
                    message = "Refresh token dolmuş."
                });
            }

            storedToken.RevokedAt = DateTime.UtcNow;

            var accessToken = await GenerateAccessTokenAsync(storedToken.User);

            var newRefreshToken = GenerateRefreshToken();

            var newRefreshTokenEntity = new RefreshToken
            {
                Id = Guid.NewGuid(),
                UserId = storedToken.UserId,
                TokenHash = HashToken(newRefreshToken),
                CreatedAt = DateTime.UtcNow,
                ExpiresAt = DateTime.UtcNow.AddDays(30)
            };

            _dbContext.RefreshTokens.Add(newRefreshTokenEntity);

            await _dbContext.SaveChangesAsync();
            return new OkObjectResult(new
            {
                accessToken,
                refreshToken = newRefreshToken,
            });
        }
        public string ClearTurkishCharacters(string text)
        {
            if (string.IsNullOrEmpty(text)) return text;

            return text.Replace("ç", "c").Replace("Ç", "C")
                       .Replace("ğ", "g").Replace("Ğ", "G")
                       .Replace("ı", "i").Replace("İ", "I")
                       .Replace("ö", "o").Replace("Ö", "O")
                       .Replace("ş", "s").Replace("Ş", "S")
                       .Replace("ü", "u").Replace("Ü", "U")
                       .Replace("İ", "i")
                       .Replace(" ", "");
        }

        public async Task<IActionResult> ConfirmEmailAsync(Guid userId, string token)
        {
            var userEntity = await _userManager.FindByIdAsync(userId.ToString());


            var result = await _userManager.ConfirmEmailAsync(
                userEntity,
                token
            );

            if (!result.Succeeded)
            {
                return new BadRequestObjectResult(new
                {
                    message = "Email doğrulanamadı.",
                    userId = userId,
                    token = token
                });
            }

            return new OkObjectResult(new
            {
                message = "Email başarıyla doğrulandı.",
                userId = userId,
                token = token
            });
        }

        public async Task<IActionResult> UpdateAsync(UserRequiredDTO model, Guid id)
        {
            var user = await _userManager.FindByIdAsync(id.ToString());

            if(user == null)
            {
                return new NotFoundObjectResult(new
                {
                    message = "Kullanıcı bulunamadı."
                });
            }
            user.Name = model.Name;
            user.Surname = model.Surname;
            user.Email= model.Email;


            await _repository.Update(user);

            return new OkObjectResult(new
            {
                message = "Kullanıcı bilgileri başarıyla güncellendi.",
                userId = user.Id
            });
        }
    
        public async Task<UserCurrentRequiredDTO> GetCurrenntUser()
        {
            var userId = _currentUserService.UserId;
            if (userId == null)
            {
                return null;
            }
            var user = await _userManager.FindByIdAsync(userId.ToString());
            if (user == null)
            {
                return null;
            }
            return new UserCurrentRequiredDTO
            {
                Name = user.Name,
                Surname = user.Surname,
                Email = user.Email,
                EmailConfirmed = user.EmailConfirmed
            };
        }
    
    }
}
