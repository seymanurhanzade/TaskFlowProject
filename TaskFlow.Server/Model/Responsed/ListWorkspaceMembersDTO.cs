using TaskFlow.Server.ApplicationContext;
using TaskFlow.Server.DataManagement.Entity;

namespace TaskFlow.Server.Model.Responsed
{
    public class ListWorkspaceMembersDTO
    {
        public Guid Id { get; set; }
        public Guid UserId { get; set; }
        public WorkspaceRole Role { get; set; } = WorkspaceRole.Member;
        public DateTime JoinedAt { get; set; } = DateTime.UtcNow;
        public ListMemberUser? ListMemberUsers { get; set; }
    }
    public class ListMemberUser
    {
        public Guid? UserId { get; set; }
        public string? UserName { get; set; }
        public string? Surname { get; set; }
        public string? Email { get; set; }
        public string? AvatarUrl { get; set; }

    }

}
