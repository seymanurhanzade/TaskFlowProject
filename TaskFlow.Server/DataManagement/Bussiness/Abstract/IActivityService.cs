using Microsoft.AspNetCore.Mvc;
using TaskFlow.Server.DataManagement.Entity;
using TaskFlow.Server.Model.Required;
using TaskFlow.Server.Model.Responsed;

namespace TaskFlow.Server.DataManagement.Bussiness.Abstract
{
    public interface IActivityService
    {
        Task<List<ActivityLog>> GetAll();
        Task<IActionResult> CreateActivity(ActivityLogRequiredDTO modal);
        Task<List<ListActivityLogDTO>> GetAllActivities(Guid entityId);
    }
}
