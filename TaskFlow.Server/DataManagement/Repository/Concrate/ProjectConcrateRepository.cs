using Microsoft.EntityFrameworkCore;
using System.Linq.Expressions;
using TaskFlow.Server.ApplicationContext;
using TaskFlow.Server.DataManagement.Entity;
using TaskFlow.Server.DataManagement.Repository.Abstract;
using TaskFlow.Server.Model.Responsed;

namespace TaskFlow.Server.DataManagement.Repository.Concrate
{
    public class ProjectConcrateRepository : ConcrateRepository<Project>, IProjectRepository
    {
        private readonly IdentityContext _dbContect;
        public ProjectConcrateRepository(IdentityContext dbContext) : base(dbContext)
        {
            _dbContect = dbContext;
        }

        public async Task<ProjectDetailDTO> GetProjectDetail(Guid id)
        {
            var entity = await _dbContect.Projects
                .Include(p => p.TaskItemList).ThenInclude(c => c.TaskItemChecklistItems)
                .Include(p=> p.TaskItemList).ThenInclude(x=> x.AssignedUsers).ThenInclude(t=> t.Users).FirstOrDefaultAsync(p => p.Id == id);

            return new ProjectDetailDTO
            {
                Id = entity.Id,
                WorkspaceId = entity.WorkspaceId,
                Title = entity.Title,
                Description = entity.Description,
                Color = entity.Color,
                Status = entity.Status,
                CreatedAt = entity.CreatedAt,
                UpdatedAt = entity.UpdatedAt,
                ArchivedAt = entity.ArchivedAt,
                TaskItemList = entity.TaskItemList.Select(t => new ListTaskItemsDTO
                {
                    Id = t.Id,
                    Title = t.Title,
                    Description = t.Description,
                    Status = t.Status,
                    Priority = t.Priority,
                    CreatedByUserId = t.CreatedByUserId,
                    Position = t.Position,
                    DueDate = t.DueDate,
                    ScheduledStartAt = t.ScheduledStartAt,
                    ScheduledEndAt = t.ScheduledEndAt,
                    CreatedAt = t.CreatedAt,
                    UpdatedAt = t.UpdatedAt,
                    CompletedAt = t.CompletedAt,
                    SubItemsList = t.TaskItemChecklistItems.Select(c => new ListSubTasksDTO
                    {
                        Id = c.Id,
                        Title = c.Title,
                        IsCompleted = c.IsCompleted,
                        Position = c.Position,
                        CreatedAt = c.CreatedAt,
                        CompletedAt = c.CompletedAt
                    }).ToList(),
                    AssignedUsersList= t.AssignedUsers.Select(t=> new ListAssignedUsersDTO
                    {
                        UserId= t.Users.Id,
                        UserName= t.Users.Name,
                        SurName= t.Users.Surname,
                        AvatarUrl= t.Users.AvatarURL
                    }).ToList()
                }).ToList()
            };
        }

    }
}
