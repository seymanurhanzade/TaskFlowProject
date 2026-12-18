using System.ComponentModel.DataAnnotations.Schema;
using System.Data;
using TaskFlow.Server.ApplicationContext;

namespace TaskFlow.Server.DataManagement.Entity
{
    public class Workspace
    {
        public Guid Id { get; set; }
        public string Name { get; set; } = null!;
        public string Surname { get; set; } = null!;
        public Guid OwnerId { get; set; }
        public Users Owner { get; set; } = null!;
        public List<WorkspaceMember> ?WorkspaceMembers { get; set; }
    }
}
