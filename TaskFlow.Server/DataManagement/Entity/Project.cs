namespace TaskFlow.Server.DataManagement.Entity
{
    public class Project
    {
        public Guid Id { get; set; }
        public Guid WorkspaceId { get; set; }
        public Workspace Workspace { get; set; } = null!;
        public string Title { get; set; } = null!;
        public string ?Description { get; set; }
        public string ?Color { get; set; }
        public ProjectStatus Status { get; set; } = ProjectStatus.Planned;
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        public DateTime? UpdatedAt { get; set; } 
        public DateTime? ArchivedAt { get; set; }
        public List<TaskItem> TaskItemList { get; set; } = new List<TaskItem>();

    }

    public enum ProjectStatus
    {
        Planned=1,
        Active=2,
        OnHold=3,
        Completed=4,
        NotComplered = 5
    }
}
