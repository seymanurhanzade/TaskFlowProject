using TaskFlow.Server.ApplicationContext;

namespace TaskFlow.Server.DataManagement.Entity
{
    public class TaskItem
    {
        public Guid Id { get; set; }
        public Guid? ProjectId { get; set; }
        public Project? Project { get; set; }
        public string Title { get; set; } = null!;
        public string? Description { get; set; } 
        public TaskStatus Status { get; set; } = TaskStatus.Planned;
        public PriorityLevel Priority { get; set; } = PriorityLevel.Low;
        public Guid CreatedByUserId { get; set; }
        public Users User { get; set; } = null!;
        public int Position { get; set; }
        public DateTime? DueDate { get; set; } 
        public DateTime? ScheduledStartAt { get; set; }
        public DateTime? ScheduledEndAt { get; set; }
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        public DateTime? UpdatedAt { get; set; } 
        public DateTime? CompletedAt { get; set; }
        public List<TaskChecklistItem> TaskItemChecklistItems { get; set; } = new List<TaskChecklistItem>();
        public List<TaskLabelAssigment> LabelAssignments { get; set; } = new List<TaskLabelAssigment>();
        public List<AssignedToUserOnTasks> AssignedUsers { get; set; } = new List<AssignedToUserOnTasks>();
    }

    public enum PriorityLevel
    {
        Low =1,
        Medium =2 ,
        High=3,
        Urgent=4
    }

    public enum TaskStatus
    {
        Planned = 1,
        OnHold = 2,
        Completed = 3,
        NotComplered = 4
    }
}
