using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using TaskFlow.Server.ApplicationContext;
using TaskFlow.Server.Common.CurrentUser;
using TaskFlow.Server.DataManagement.Bussiness.Abstract;
using TaskFlow.Server.DataManagement.Entity;
using TaskFlow.Server.DataManagement.Repository.Abstract;
using TaskFlow.Server.Model.Required;
using TaskFlow.Server.Model.Responsed;

namespace TaskFlow.Server.DataManagement.Bussiness.Concrate
{
    public class ActivityConcrateService : IActivityService
    {
        private readonly IActivityRepository _activityRepository;
        private readonly ICurrentUserService _currentUserService;
        private readonly UserManager<Users> _userManager;

        public ActivityConcrateService(IActivityRepository activityRepository, ICurrentUserService currentUserService, UserManager<Users> userManager)
        {
            _activityRepository = activityRepository;
            _currentUserService = currentUserService;
            _userManager = userManager;
        }

        public async Task<List<ActivityLog>> GetAll()
        {
            return await _activityRepository.GetAll();
        }
        public async Task<IActionResult> CreateActivity(ActivityLogRequiredDTO modal)
        {
            try
            {
                var userId = _currentUserService.UserId;
                var workspaceId = await _activityRepository.GetItemsforActivity(userId, modal.EntityId);
                var user = await _userManager.FindByIdAsync(userId.ToString());
                
                if (EntityType.TaskItem == modal.EntityType || EntityType.SubTaskItem == modal.EntityType || EntityType.Project == modal.EntityType)
                {
                    var entity = new ActivityLog
                    {
                        WorkspaceId = workspaceId.WorkspaceId,
                        UserId = userId,
                        Action = $"{user.Name} {user.Surname} {modal.Action}",
                        EntityType = modal.EntityType,
                        EntityId = modal.EntityId,
                        MetaData = modal.MetaData,
                        CreatedAt= DateTime.Now
                    };
                    _activityRepository.Create(entity);
                    
                }
                return new OkObjectResult(new { message = "Başarılı"});
            }catch(Exception e)
            {
                return new BadRequestObjectResult(new { message = "Başarısız", detail= e.Message });
            }
           
        }
        public async Task<List<ListActivityLogDTO>> GetAllActivities(Guid entityId)
        {
            
            var activities = await _activityRepository.GetActivities(entityId);

            return activities;
                    
        }
    }
}
