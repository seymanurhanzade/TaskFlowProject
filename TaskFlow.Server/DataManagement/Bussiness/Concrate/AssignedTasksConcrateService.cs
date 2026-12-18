using Microsoft.AspNetCore.Mvc;
using TaskFlow.Server.Common.CurrentUser;
using TaskFlow.Server.DataManagement.Bussiness.Abstract;
using TaskFlow.Server.DataManagement.Entity;
using TaskFlow.Server.DataManagement.Repository.Abstract;
using TaskFlow.Server.Model.Required;
using TaskFlow.Server.Model.Responsed;

namespace TaskFlow.Server.DataManagement.Bussiness.Concrate
{
    public class AssignedTasksConcrateService : IAssignedTasksService
    {
        private readonly IAssignedTasksRepository _assignedTasksRepository;
        private readonly ICurrentUserService _currentUserService;
        public AssignedTasksConcrateService(IAssignedTasksRepository assignedTasksRepository, ICurrentUserService currentUserService)
        {
            _assignedTasksRepository = assignedTasksRepository;
            _currentUserService = currentUserService;
        }

        public async Task<IActionResult> AddUser(AssignedTaskRequiredDTO modal)
        {
            try
            {
                var entity = new AssignedToUserOnTasks
                {
                    UserId = modal.UserId,
                    TaskItemId = modal.TaskItemId

                };
                 _assignedTasksRepository.Create(entity);

                return new OkObjectResult(new { message = "Atama başarılı" });
            }
            catch (Exception ex)
            {
                return new BadRequestObjectResult(new { message = "Atama başarısız" });
            }
        }

        public async Task<List<ListTaskItemsDTO>> GetAssignedTasks()
        {
            var userId = _currentUserService.UserId;
            
            var entities= await _assignedTasksRepository.GetAssignedTasks(userId);
            
            return entities.Select(x => new ListTaskItemsDTO
            {
                Id = x.Id,
                ProjectId = x.ProjectId,
                Title = x.Title,
                Description = x.Description,
                Status = x.Status,
                Priority = x.Priority,
                CreatedByUserId = x.CreatedByUserId,
                Position = x.Position,
                DueDate = x.DueDate,
                ScheduledStartAt = x.ScheduledStartAt,
                ScheduledEndAt = x.ScheduledEndAt,
                CreatedAt = x.CreatedAt,
                UpdatedAt = x.UpdatedAt,
                CompletedAt = x.CompletedAt

            }).ToList();
             
        }

        public bool IsTaskAssignedToUser(Guid taskId, Guid userId)
        {
            return _assignedTasksRepository.IsTaskAssignedToUser(taskId, userId);
        }
    }
}
