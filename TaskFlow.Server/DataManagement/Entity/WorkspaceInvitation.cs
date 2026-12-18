using TaskFlow.Server.ApplicationContext;

namespace TaskFlow.Server.DataManagement.Entity
{
    public class WorkspaceInvitation
    {
        public Guid Id { get; set; }
        public Guid WorkspaceId { get; set; }
        public Workspace Workspace { get; set; } = null!;
        public string Email { get; set; } = null!;
        public WorkspaceRole Role { get; set; } = WorkspaceRole.Member;
        public string TokenHash { get; set; } = null!;
        public DateTime ExpiresAt { get; set; }
        public DateTime? AcceptedAt { get; set; } 
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        public Guid InvitedByUserId { get; set; }
        public Users InvitedByUser { get; set; } = null!;
    }
}
