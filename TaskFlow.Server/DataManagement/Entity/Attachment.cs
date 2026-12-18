using TaskFlow.Server.ApplicationContext;

namespace TaskFlow.Server.DataManagement.Entity
{
    public class Attachment
    {
        public Guid Id { get; set; }
        public Guid TaskItemId { get; set; }
        public TaskItem TaskItem { get; set; } = null!;
        public string FileName { get; set; } = null!;
        public string ContentTipe{ get; set; } = null!;
        public string Size { get; set; } = null!;
        public string ?StorageKey { get; set; }
        public Guid CreatedByUserId { get; set; }
        public Users Users { get; set; } = null!;
        public DateTime CreatedAt { get; set; }
    }
}
