
using TaskFlow.Server.DataManagement.Entity;

namespace TaskFlow.Server.Model.Responsed
{
    public class ListActivityLogDTO
    {
        public Guid Id{ get; set; }
        public string Action { get; set; } = null!;
        public string MetaData { get; set; } = null!;
        public string EntityName { get; set; } = null!;
        public EntityType EntityType { get; set; }
        public Guid EntityId { get; set; }
        public Guid UserId { get; set; }
        public Guid WorkspaceId { get; set; }
        public DateTime CreatedAt { get; set; } 

    }
}
