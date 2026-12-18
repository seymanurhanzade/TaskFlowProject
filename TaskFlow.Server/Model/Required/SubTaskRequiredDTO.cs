using TaskFlow.Server.DataManagement.Entity;

namespace TaskFlow.Server.Model.Required
{
    public class SubTaskRequiredDTO
    {
        public Guid TaskItemId { get; set; }
        public string Title { get; set; } = null!;
    }
    public class SubTaskUpdateRequiredDTO
    {
        public string Title { get; set; } = null!;
    }
}
