using TaskFlow.Server.ApplicationContext;

namespace TaskFlow.Server.DataManagement.Entity
{
    public class ProjectMember
    {
        public Guid Id { get; set; }

        public Guid ProjectId { get; set; }
        public Project Project { get; set; } = null!;

        public Guid UserId { get; set; }
        public Users User { get; set; } = null!;

        public ProjectRole Role { get; set; } = ProjectRole.Member;

        public DateTime? ArchivedAt { get; set; }
    }
    public enum ProjectRole
    {
        ProjectManager = 1,
        Member = 2
    }
}
