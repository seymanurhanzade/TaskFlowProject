using System.Data;
using TaskFlow.Server.ApplicationContext;

namespace TaskFlow.Server.DataManagement.Entity
{
    public class WorkspaceMember
    {
        public Guid Id { get; set; }

        public Guid WorkspaceId { get; set; }
        public Workspace Workspace { get; set; } = null!;

        public Guid UserId { get; set; }
        public Users User { get; set; } = null!;

        public WorkspaceRole Role { get; set; } = WorkspaceRole.Member;
        public DateTime JoinedAt { get; set; } = DateTime.UtcNow;
    }

    public enum WorkspaceRole
    {
        Member = 1
    }
}
