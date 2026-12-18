using TaskFlow.Server.ApplicationContext;

namespace TaskFlow.Server.DataManagement.Entity
{
    public class ActivityLog
    {
        public Guid Id { get; set; }
        public Guid WorkspaceId { get; set; }
        public Workspace Workspace { get; set; } = null!;
        public Guid UserId { get; set; }
        public Users User { get; set; } = null!;
        public string Action { get; set; } = null!;
        public EntityType EntityType { get; set; }
        public Guid EntityId { get; set; }
        public string MetaData { get; set; } = null!;
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    }

    public enum EntityType
    {
        Workspace,
        Project,
        Board,
        TaskItem,
        Comment,
        Attachment,
        SubTaskItem
    }
}
