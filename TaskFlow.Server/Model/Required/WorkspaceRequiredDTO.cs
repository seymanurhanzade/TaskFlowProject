using TaskFlow.Server.ApplicationContext;

namespace TaskFlow.Server.Model.Required
{
    public class WorkspaceRequiredDTO
    {
        public string Name { get; set; } = null!;
        public string Surname { get; set; } = null!;
        public Guid OwnerId { get; set; }
    }
}
