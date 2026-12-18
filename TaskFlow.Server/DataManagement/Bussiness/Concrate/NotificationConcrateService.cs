using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using TaskFlow.Server.ApplicationContext;
using TaskFlow.Server.Common.CurrentUser;
using TaskFlow.Server.DataManagement.Bussiness.Abstract;
using TaskFlow.Server.DataManagement.Entity;
using TaskFlow.Server.DataManagement.Repository.Abstract;
using TaskFlow.Server.Model.Required;
using TaskFlow.Server.Model.Responsed;

namespace TaskFlow.Server.DataManagement.Bussiness.Concrate
{
    public class NotificationConcrateService : INotificationService
    {
        private readonly INotificationRepository _notificationRepository;
        private readonly IWorkspaceMemberRepository _workspaceMemberRepository;

        private readonly ICurrentUserService _currentUserService;
        private readonly UserManager<Users> _userManager;
        public NotificationConcrateService(INotificationRepository notificationRepository, ICurrentUserService currentUserService, UserManager<Users> userManager, IWorkspaceMemberRepository workspaceMemberRepository)
        {
            _notificationRepository = notificationRepository;
            _currentUserService = currentUserService;
            _userManager = userManager;
            _workspaceMemberRepository = workspaceMemberRepository;
        }

        public async Task<List<Notification>> GetAll()
        {
            return await _notificationRepository.GetAll();
        }
        public async Task<IActionResult> CreateNotification(NotificationRequiredDTO modal)
        {
            var createdUserId = _currentUserService.UserId;
            try
            {
                var user = await _userManager.FindByIdAsync(createdUserId.ToString());
                if(user == null)
                {
                    return new NotFoundObjectResult(new { message = "Kullanıcı bulunamadı." });
                }
               
                var userId = (await _notificationRepository.GetUserNotificationsAsync(modal.userTag)).UserId;
                var isNotification =await _notificationRepository.IsNotification(userId, createdUserId);
                Console.WriteLine(userId);
                Console.WriteLine(createdUserId);
                Console.WriteLine(isNotification);

                if (isNotification)
                {
                    return new BadRequestObjectResult(new
                    {
                        message = "Kullanıcı zaten bu workspace'in üyesi."
                    });
                }
                else
                {
                    if (modal.Type == "Team")
                    {
                        var notification = new Notification
                        {
                            UserId = userId,
                            CreatedByUserId = createdUserId,
                            Type = modal.Type,
                            Title = $"{user.Name} {user.Surname} sizi workspace'ine davet ediyor.",
                            RelatedEntityType = modal.RelatedEntityType,
                            StorageKey = modal.StorageKey,
                            IsRead = false
                        };

                        _notificationRepository.Create(notification);

                        return new OkObjectResult(new
                        {
                            message = "Davet bildirimi başarıyla gönderildi."
                        });
                    }
                    return new BadRequestObjectResult(new { message = "Bildirim tipi geçersiz.", detail = modal });

                }
                
            }
            catch (Exception ex)
            {
                return new BadRequestObjectResult(new { message = "Başarısız", detail = modal});
            }
        }
    }
}
