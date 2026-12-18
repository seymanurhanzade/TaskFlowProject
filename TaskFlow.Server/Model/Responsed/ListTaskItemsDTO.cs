using TaskFlow.Server.DataManagement.Entity;

namespace TaskFlow.Server.Model.Responsed
{
    public class ListTaskItemsDTO
    {
        public Guid Id { get; set; }
        public Guid? ProjectId { get; set; }
        public string? ProjectName { get; set; } = null!;
        public string Title { get; set; } = null!;
        public string? Description { get; set; }
        public DataManagement.Entity.TaskStatus Status { get; set; }
        public PriorityLevel Priority { get; set; }
        public Guid CreatedByUserId { get; set; }
        public Guid? AssignedToUserId { get; set; }
        public int Position { get; set; }
        public DateTime? DueDate { get; set; }
        public DateTime? ScheduledStartAt { get; set; }
        public DateTime? ScheduledEndAt { get; set; }
        public DateTime CreatedAt { get; set; }
        public DateTime? UpdatedAt { get; set; } 
        public DateTime? CompletedAt { get; set; }
        public List<ListSubTasksDTO> ?SubItemsList { get; set; }
        public List<ListAssignedUsersDTO>? AssignedUsersList { get; set; }
    }

    public class TaskItemDetailDTO
    {
        public Guid Id { get; set; }
        public Guid? ProjectId { get; set; }
        public string? ProjectName { get; set; } = null!;
        public string Title { get; set; } = null!;
        public string? Description { get; set; }
        public DataManagement.Entity.TaskStatus Status { get; set; }
        public PriorityLevel Priority { get; set; }
        public Guid CreatedByUserId { get; set; }
        public string? UserName{ get; set; }
        public string? Surname { get; set; }
        public int Position { get; set; }
        public DateTime? DueDate { get; set; }
        public DateTime? ScheduledStartAt { get; set; }
        public DateTime? ScheduledEndAt { get; set; }
        public DateTime CreatedAt { get; set; }
        public DateTime? UpdatedAt { get; set; }
        public DateTime? CompletedAt { get; set; }
        public List<ListSubTasksDTO>? SubItemsList { get; set; }
        public List<ListAssignedUsersDTO>? AssignedUsersList { get; set; }

    }
}
