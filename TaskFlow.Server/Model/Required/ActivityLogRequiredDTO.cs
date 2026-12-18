using TaskFlow.Server.ApplicationContext;
using TaskFlow.Server.DataManagement.Entity;

namespace TaskFlow.Server.Model.Required
{
    public class ActivityLogRequiredDTO
    {
        public string Action { get; set; } = null!;
        public Guid EntityId { get; set; }
        public string MetaData { get; set; } = null!;
        public EntityType EntityType { get; set; }
    }


    public class GetWorkspaceActivityLogRequiredDTO
    {
        public Guid WorkspaceId { get; set; }
        public Guid UserId { get; set; }
    }
}
