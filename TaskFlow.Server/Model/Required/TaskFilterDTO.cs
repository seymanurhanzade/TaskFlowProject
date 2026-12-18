using TaskFlow.Server.DataManagement.Entity;

namespace TaskFlow.Server.Model.Required
{
    public class TaskFilterDTO
    {
        public DataManagement.Entity.TaskStatus? Status { get; set; }
        public PriorityLevel? Priority { get; set; }

    }
}
