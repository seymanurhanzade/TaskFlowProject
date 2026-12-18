using TaskFlow.Server.ApplicationContext;

namespace TaskFlow.Server.DataManagement.Entity
{
    public class AssignedToUserOnTasks
    {
        public Guid UserId { get; set; }
        public Users Users { get; set; } = null!;
        public Guid TaskItemId { get; set; }
        public TaskItem TaskItem { get; set; } = null!;
    }

}
