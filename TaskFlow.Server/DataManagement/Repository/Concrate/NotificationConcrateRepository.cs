using Microsoft.EntityFrameworkCore;
using TaskFlow.Server.ApplicationContext;
using TaskFlow.Server.DataManagement.Entity;
using TaskFlow.Server.DataManagement.Repository.Abstract;
using TaskFlow.Server.Model.Required;

namespace TaskFlow.Server.DataManagement.Repository.Concrate
{
    public class NotificationConcrateRepository : ConcrateRepository<Notification>, INotificationRepository
    {
        private readonly IdentityContext _dbContext;
        public NotificationConcrateRepository(IdentityContext dbContext) : base(dbContext)
        {
            _dbContext = dbContext;
        }

        public async Task<GetUserNotificationRequiredDTO> GetUserNotificationsAsync(string modalTag)
        {
            return await _dbContext.Users.Where(t => t.Tag == modalTag).Select(t => new GetUserNotificationRequiredDTO
            {
                UserId = t.Id,
                UserTag = t.Tag,
            }).FirstOrDefaultAsync();

        }

        public async Task<bool> IsNotification(Guid userId, Guid createdId)
        {
            return await _dbContext.Notifications.IgnoreQueryFilters().AnyAsync(x => x.UserId == userId && x.CreatedByUserId == createdId && x.Type == "Team");

        }

    }
}
