using TaskFlow.Server.ApplicationContext;

namespace TaskFlow.Server.DataManagement.Entity
{
    public class Notification
    {
        public Guid Id { get; set; }
        public Guid UserId { get; set; }
        public Guid CreatedByUserId { get; set; }
        public string Type { get; set; } = null!;
        public string Title { get; set; } = null!;
        public RelatedEntityType RelatedEntityType { get; set; }
        public string? StorageKey { get; set; }
        public Users Users { get; set; } = null!;
        public bool IsRead { get; set; }
        public DateTime CreatedAt { get; set; }
        public DateTime? ReadAt { get; set; }
    }
    public enum RelatedEntityType
    {
        Team=0,
        Project=1,
        TaskItem=2,
        Comment=3,
    }
 
}
