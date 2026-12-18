using TaskFlow.Server.DataManagement.Entity;

namespace TaskFlow.Server.Model.Required
{
    public class ProjectRequiredDTO
    {
        public string Title { get; set; } = null!;
        public string? Description { get; set; }
        public string? Color { get; set; }
    }
}
