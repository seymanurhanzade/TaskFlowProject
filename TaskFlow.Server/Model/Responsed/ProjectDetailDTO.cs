using TaskFlow.Server.DataManagement.Entity;

namespace TaskFlow.Server.Model.Responsed
{
    public class ProjectDetailDTO
    {
        public Guid Id { get; set; }
        public Guid WorkspaceId { get; set; }
        public string Title { get; set; } = null!;
        public string? Description { get; set; }
        public string? Color { get; set; }
        public ProjectStatus Status { get; set; }
        public DateTime CreatedAt { get; set; }
        public DateTime? UpdatedAt { get; set; }
        public DateTime? ArchivedAt { get; set; }
        public List<ListTaskItemsDTO>? TaskItemList { get; set; }
        
    }



}
