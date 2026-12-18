namespace TaskFlow.Server.DataManagement.Entity
{
    public class TaskLabelAssigment
    {
        public Guid TaskItemId { get; set; }
        public TaskItem TaskItem { get; set; } = null!;
        public Guid  TaskItemLabelId { get; set; }
        public TaskItemLabel TaskItemLabel { get; set; } = null!;
    }
}
