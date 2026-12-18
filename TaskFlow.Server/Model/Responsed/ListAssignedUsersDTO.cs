
namespace TaskFlow.Server.Model.Responsed
{
    public class ListAssignedUsersDTO
    {
        public Guid? UserId { get; set; }
        public string? UserName { get; set; }
        public string? SurName { get; set; }
        public string? AvatarUrl { get; set; }
    }
}
