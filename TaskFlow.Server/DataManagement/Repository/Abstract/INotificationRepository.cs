using TaskFlow.Server.DataManagement.Entity;
using TaskFlow.Server.Model.Required;

namespace TaskFlow.Server.DataManagement.Repository.Abstract
{
    public interface INotificationRepository: IRepository<Notification>
    {
        Task<GetUserNotificationRequiredDTO> GetUserNotificationsAsync(string modalTag);
        Task<bool> IsNotification(Guid userId, Guid createdId);
    }
}
