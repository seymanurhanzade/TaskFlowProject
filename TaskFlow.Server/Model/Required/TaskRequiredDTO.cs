
using TaskFlow.Server.DataManagement.Entity;

namespace TaskFlow.Server.Model.Required
{
    public class TaskRequiredDTO
    {
        public Guid? ProjectId { get; set; }
        public string Title { get; set; } = null!;
        public string? Description { get; set; }
        public DateTime? DueDate { get; set; }
        public DateTime? ScheduledStartAt { get; set; }
        public DateTime? ScheduledEndAt { get; set; }
    }

    public class TaskRequiredUpdateDTO
    {
        public string? Title { get; set; } = null!;
        public string? Description { get; set; }
        public DataManagement.Entity.TaskStatus? Status { get; set; }
        public PriorityLevel? Priority { get; set; }
        public DateTime? DueDate { get; set; }
        public DateTime? ScheduledStartAt { get; set; }
        public DateTime? ScheduledEndAt { get; set; }
    }


}
