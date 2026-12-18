using Microsoft.AspNetCore.Mvc;
using TaskFlow.Server.DataManagement.Entity;
using TaskFlow.Server.Model.Required;
using TaskFlow.Server.Model.Responsed;

namespace TaskFlow.Server.DataManagement.Repository.Abstract
{
    public interface IActivityRepository: IRepository<ActivityLog>
    {
        Task<GetWorkspaceActivityLogRequiredDTO> GetItemsforActivity(Guid userId, Guid entityId);
        Task<List<ListActivityLogDTO>> GetActivities(Guid entityId);
    }
}
