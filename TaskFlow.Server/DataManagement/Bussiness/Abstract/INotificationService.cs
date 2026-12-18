using Microsoft.AspNetCore.Mvc;
using TaskFlow.Server.DataManagement.Entity;
using TaskFlow.Server.Model.Required;

namespace TaskFlow.Server.DataManagement.Bussiness.Abstract
{
    public interface INotificationService
    {
        Task<List<Notification>> GetAll();
        Task<IActionResult> CreateNotification(NotificationRequiredDTO modal);
    }
}
