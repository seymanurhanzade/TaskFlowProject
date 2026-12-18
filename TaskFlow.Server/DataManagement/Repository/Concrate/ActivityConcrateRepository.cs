using Microsoft.EntityFrameworkCore;
using TaskFlow.Server.ApplicationContext;
using TaskFlow.Server.DataManagement.Entity;
using TaskFlow.Server.DataManagement.Repository.Abstract;
using TaskFlow.Server.Model.Required;
using TaskFlow.Server.Model.Responsed;

namespace TaskFlow.Server.DataManagement.Repository.Concrate
{
    public class ActivityConcrateRepository : ConcrateRepository<ActivityLog>, IActivityRepository
    {
        private readonly IdentityContext _dbContext;
        public ActivityConcrateRepository(IdentityContext dbContext) : base(dbContext)
        {
            _dbContext = dbContext;
        }

        public async Task<GetWorkspaceActivityLogRequiredDTO> GetItemsforActivity(Guid userId, Guid entityId)
        {
            return await _dbContext.Workspaces.Where(t => t.OwnerId == userId).Select(t => new GetWorkspaceActivityLogRequiredDTO
            {
                WorkspaceId = t.Id,
                UserId = t.OwnerId,
            }).FirstOrDefaultAsync();

        }

        public async Task<List<ListActivityLogDTO>> GetActivities(Guid entityId)
        {
            var subTaskIds = await _dbContext.TaskItemChecklistItems
                .Where(x => x.TaskItemId == entityId)
                .Select(x => x.Id)
                .ToListAsync();

            var activities = await _dbContext.ActivityLogs
                .Where(x =>
                    (x.EntityType == EntityType.TaskItem && x.EntityId == entityId) ||
                    (x.EntityType == EntityType.SubTaskItem && subTaskIds.Contains(x.EntityId))
                )
                .OrderByDescending(x => x.CreatedAt)
                .ToListAsync();

            var tasks = await _dbContext.TaskItems
                .Where(x => x.Id == entityId)
                .ToDictionaryAsync(x => x.Id, x => x.Title);

            var subTasks = await _dbContext.TaskItemChecklistItems
                .Where(x => subTaskIds.Contains(x.Id))
                .ToDictionaryAsync(x => x.Id, x => x.Title);

            return activities.Select(x =>
            {
                string? entityName = null;

                if (x.EntityType == EntityType.TaskItem)
                    tasks.TryGetValue(x.EntityId, out entityName);

                else if (x.EntityType == EntityType.SubTaskItem)
                    subTasks.TryGetValue(x.EntityId, out entityName);

                return new ListActivityLogDTO
                {
                    Id = x.Id,
                    Action = x.Action,
                    EntityType = x.EntityType,
                    EntityId = x.EntityId,
                    EntityName = entityName,
                    MetaData = x.MetaData,
                    CreatedAt = x.CreatedAt
                };

            }).ToList();
        }

    }
}
