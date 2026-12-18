using TaskFlow.Server.ApplicationContext;
using TaskFlow.Server.DataManagement.Entity;

namespace TaskFlow.Server.Model.Required
{
    public class AssignedTaskRequiredDTO
    {
        public Guid UserId { get; set; }
        public Guid TaskItemId { get; set; }
    }
}
