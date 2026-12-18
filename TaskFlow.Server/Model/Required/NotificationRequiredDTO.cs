using TaskFlow.Server.ApplicationContext;
using TaskFlow.Server.DataManagement.Entity;

namespace TaskFlow.Server.Model.Required
{
    public class NotificationRequiredDTO
    {
        public string Type { get; set; } = null!;
        public string userTag { get; set; } = null!;
        public RelatedEntityType RelatedEntityType { get; set; }
        public string? StorageKey { get; set; }
        public bool IsRead { get; set; }
    }
    public class GetUserNotificationRequiredDTO
    {
        public Guid UserId { get; set; }
        public string UserTag { get; set; }
    }
}
