using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using TaskFlow.Server.ApplicationContext;
using TaskFlow.Server.DataManagement.Entity;
using TaskFlow.Server.DataManagement.Repository.Abstract;
using TaskFlow.Server.Model.Required;
using TaskFlow.Server.Model.Responsed;

namespace TaskFlow.Server.DataManagement.Repository.Concrate
{
    public class TaskConcrateRepository : ConcrateRepository<TaskItem>, ITaskRepository
    {
        private readonly IdentityContext _dbContext;
        public TaskConcrateRepository(IdentityContext dbContext) : base(dbContext)
        {
            _dbContext = dbContext;
        }
        public async Task<List<TaskItem>> GetAllTaskItemsByProjectIdAsync(Guid projectId)
        {

            return await _dbContext.TaskItems.Where(p => p.ProjectId == projectId).Include(t => t.Project).ToListAsync();


        }

        public async Task<int> GetTaskMaxPositionValue(Guid? projectId)
        {
            return await _dbContext.TaskItems
       .Where(x => x.ProjectId == projectId)
       .Select(x => (int?)x.Position)
       .MaxAsync() ?? 0;

        }

        public async Task<List<TaskItem>> GetFilteredTasks(Guid userId, TaskFilterDTO filter)
        {
            var query = _dbContext.TaskItems.Where(t => t.CreatedByUserId == userId);

            if (filter.Status.HasValue)
            {
                query = query.Where(t => t.Status == filter.Status.Value);
            }

            if (filter.Priority.HasValue)
            {
                query = query.Where(t => t.Priority == filter.Priority.Value);
            }

            return await query.OrderBy(t => t.Position).ToListAsync();

        }

        public async Task<List<TaskItem>> GetTasksWithProject()
        {
            return await _dbContext.Set<TaskItem>().Include(t => t.Project).ToListAsync();
        }

        public async Task<TaskItemDetailDTO> TaskItemDetail(Guid id, Guid userId)
        {

            var entity = await _dbContext.TaskItems.Where(t => t.Id == id &&
            (
                t.CreatedByUserId == userId ||
                t.AssignedUsers.Any(a => a.UserId == userId)
            ))
                .Include(t => t.User)
                .Include(t => t.TaskItemChecklistItems)
                .Include(c => c.LabelAssignments)
                .Include(u => u.AssignedUsers).ThenInclude(a=> a.Users).IgnoreQueryFilters().FirstOrDefaultAsync(t => t.Id == id);

            return new TaskItemDetailDTO
            {
                Id = id,
                Title = entity.Title,
                Description = entity.Description,
                Status = entity.Status,
                Priority = entity.Priority,
                CreatedByUserId = entity.CreatedByUserId,
                UserName = entity.User?.Name,
                Surname = entity.User?.Surname,
                Position = entity.Position,
                DueDate = entity.DueDate,
                ScheduledStartAt = entity.ScheduledStartAt,
                ScheduledEndAt = entity.ScheduledEndAt,
                CreatedAt = entity.CreatedAt,
                UpdatedAt = entity.UpdatedAt,
                CompletedAt = entity.CompletedAt,
                SubItemsList = entity.TaskItemChecklistItems.Select(c => new ListSubTasksDTO
                {
                    Id = c.Id,
                    Title = c.Title,
                    IsCompleted = c.IsCompleted,
                    Position = c.Position,
                    CreatedAt = c.CreatedAt,
                    CompletedAt = c.CompletedAt
                }).ToList(),
                AssignedUsersList = entity.AssignedUsers.Select(a => new ListAssignedUsersDTO
                {
                    UserId = a.Users?.Id,
                    UserName= a.Users?.Name,
                    SurName= a.Users?.Surname,
                    AvatarUrl=a.Users?.AvatarURL
                }).ToList()

            };
        }

    }
}
