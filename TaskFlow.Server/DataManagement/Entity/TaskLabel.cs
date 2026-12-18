namespace TaskFlow.Server.DataManagement.Entity
{
    public class TaskItemLabel
    {
        public Guid Id { get; set; }

        public Guid ProjectId { get; set; }
        public Project Project { get; set; } = null!;

        public string Name { get; set; } = null!;
        public string Color { get; set; } = null!;

        public List<TaskLabelAssigment> TaskAssignments { get; set; } = new List<TaskLabelAssigment>();
    }
}
