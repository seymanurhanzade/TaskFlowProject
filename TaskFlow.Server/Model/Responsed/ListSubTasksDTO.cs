using TaskFlow.Server.DataManagement.Entity;

namespace TaskFlow.Server.Model.Responsed
{
    public class ListSubTasksDTO
    {
        public Guid Id { get; set; }
        public string Title { get; set; } = null!;
        public bool IsCompleted { get; set; }
        public int Position { get; set; }
        public DateTime CreatedAt { get; set; }
        public DateTime? CompletedAt { get; set; }
    }
}
