using Microsoft.AspNetCore.Identity;

namespace TaskFlow.Server.ApplicationContext
{
    public class Users: IdentityUser<Guid>
    {
        public string ?Name { get; set; }
        public string ?Surname { get; set; }
        public string? Tag { get; set; }
        public string ?AvatarURL { get; set; }
        public DateTime ?CreatedTime { get; set; }
        public DateTime ?UpdatedTime { get; set; }
    }
}
