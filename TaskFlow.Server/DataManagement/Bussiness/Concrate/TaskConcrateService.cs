using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.AspNetCore.JsonPatch;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.ModelBinding;
using TaskFlow.Server.Common.CurrentUser;
using TaskFlow.Server.DataManagement.Bussiness.Abstract;
using TaskFlow.Server.DataManagement.Entity;
using TaskFlow.Server.DataManagement.Repository.Abstract;
using TaskFlow.Server.Model.Required;
using TaskFlow.Server.Model.Responsed;

namespace TaskFlow.Server.DataManagement.Bussiness.Concrate
{
    public class TaskConcrateService : ITaskService
    {
        private readonly ITaskRepository _taskRepository;

        private readonly ICurrentUserService _currentUserService;
        private readonly IActivityService _activityService;

        public TaskConcrateService(ITaskRepository taskRepository, ICurrentUserService currentUserService, IActivityService activityService)
        {
            _taskRepository = taskRepository;
            _currentUserService = currentUserService;
            _activityService = activityService;
        }
        public async Task<IActionResult> CreateTaskItems([FromBody] TaskRequiredDTO taskDto)
        {
            try
            {
                var taskPositionValue =
                await _taskRepository.GetTaskMaxPositionValue(taskDto?.ProjectId);

                var entity = new TaskItem
                {
                    ProjectId = taskDto.ProjectId,
                    Title = taskDto.Title,
                    Description = taskDto.Description,
                    CreatedByUserId = _currentUserService.UserId,
                    Position = taskPositionValue + 1,
                    DueDate = taskDto.DueDate,
                    ScheduledStartAt = taskDto.ScheduledStartAt,
                    ScheduledEndAt = taskDto.ScheduledEndAt,
                };

                _taskRepository.Create(entity);

                if (entity.ProjectId.HasValue)
                {
                    await _activityService.CreateActivity(
                        new ActivityLogRequiredDTO
                        {
                            Action = "bir görev ekledi.",
                            EntityId = entity.ProjectId.Value,
                            MetaData = "Eklendi",
                            EntityType = EntityType.Project
                        });
                }
                else
                {
                    await _activityService.CreateActivity(
                       new ActivityLogRequiredDTO
                       {
                           Action = "bir görev ekledi.",
                           EntityId = entity.Id,
                           MetaData = "Eklendi",
                           EntityType = EntityType.TaskItem
                       });
                }
                return new OkObjectResult(new
                {
                    message = "Görev oluşturuldu.",
                    detail = entity
                });
            }
            catch (Exception ex)
            {
                return new BadRequestObjectResult(new
                {
                    message = "Görev oluşturulamadı.",
                    detail = ex.InnerException?.Message ?? ex.Message
                });
            }
        }

        public async Task<IActionResult> UpdateTaskItems(TaskRequiredUpdateDTO taskDto, Guid taskId)
        {
            try
            {
                var taskEntity = _taskRepository.GetById(taskId);

                taskEntity.Title = taskDto.Title;
                taskEntity.Description = taskDto.Description;
                taskEntity.DueDate = taskDto.DueDate;
                taskEntity.ScheduledStartAt = taskDto.ScheduledStartAt;
                taskEntity.ScheduledEndAt = taskDto.ScheduledEndAt;

                await _taskRepository.Update(taskEntity);

                if (taskEntity.Id != Guid.Empty)
                {
                    try
                    {
                        await _activityService.CreateActivity(new ActivityLogRequiredDTO
                        {
                            Action = "görevi güncelledi.",
                            EntityId = taskEntity.Id,
                            MetaData = "Güncellendi",
                            EntityType = EntityType.TaskItem
                        });
                    }
                    catch (Exception ex)
                    {
                        throw new Exception($"aktivite eklenemedi {ex.Message}");
                    }

                }
                return new OkObjectResult("Güncelleme başarılı.");
            }
            catch (Exception ex)
            {
                return new BadRequestObjectResult(new { message = "Hata oluştur.", detail = ex.Message });
            }

        }

        public async Task DeleteTaskItems(Guid taskId)
        {
            var taskEntity = _taskRepository.GetById(taskId);
            _taskRepository.Delete(taskEntity);
            if (taskEntity.Id != Guid.Empty)
            {
                try
                {
                    await _activityService.CreateActivity(new ActivityLogRequiredDTO
                    {
                        Action = "görevi sildi.",
                        EntityId = taskEntity.Id,
                        MetaData = "Silindi",
                        EntityType = EntityType.TaskItem
                    });
                }
                catch (Exception ex)
                {
                    throw new Exception($"aktivite eklenemedi {ex.Message}");
                }

            }
            
        }

        public async Task<List<TaskItem>> GetAll()
        {
            return await _taskRepository.GetAll();
        }
        public async Task<List<ListTaskItemsDTO>> GetTasksWithProject()
        {
            var tasks = await _taskRepository.GetTasksWithProject();
            return tasks.Select(task => new ListTaskItemsDTO
            {
                Id = task.Id,
                ProjectId = task.ProjectId,
                ProjectName = task.Project?.Title,
                Title = task.Title,
                Description = task.Description,
                Priority = task.Priority,
                Status = task.Status,
                CreatedByUserId = task.CreatedByUserId,
                Position = task.Position,
                DueDate = task.DueDate,
                ScheduledStartAt = task.ScheduledStartAt,
                ScheduledEndAt = task.ScheduledEndAt,
                CreatedAt = task.CreatedAt,
                UpdatedAt = task.UpdatedAt,
                CompletedAt = task.CompletedAt
            }).ToList();
        }
        public async Task<List<ListTaskItemsDTO>> GetFilteredTasks(TaskFilterDTO filter)
        {
            var user = _currentUserService.UserId;

            var entity = await _taskRepository.GetFilteredTasks(user, filter);

            return entity.Select(task => new ListTaskItemsDTO
            {
                Id = task.Id,
                ProjectId = task.ProjectId,
                Title = task.Title,
                Description = task.Description,
                Priority = task.Priority,
                CreatedByUserId = task.CreatedByUserId,
                Position = task.Position,
                DueDate = task.DueDate,
                ScheduledStartAt = task.ScheduledStartAt,
                ScheduledEndAt = task.ScheduledEndAt,
                CreatedAt = task.CreatedAt,
                UpdatedAt = task.UpdatedAt,
                CompletedAt = task.CompletedAt
            }).ToList();
        }

        public async Task<IActionResult> UpdateTaskPatch(TaskRequiredUpdateDTO taskDto, Guid taskId)
        {
            try
            {
                var entity = _taskRepository.GetById(taskId);
                if (entity == null)
                {
                    return new BadRequestObjectResult(new { message = "Veri bulunamadı" });
                }

                if (taskDto.Title != null)
                {
                    entity.Title = taskDto.Title;
                }
                if (taskDto.Description != null)
                {
                    entity.Description = taskDto.Description;
                }
                if (taskDto.Status.HasValue) // Nullable enum kontrolü için HasValue daha güvenlidir
                {
                    entity.Status = taskDto.Status.Value;
                    if (taskDto.Status.Value == Entity.TaskStatus.Completed)
                    {
                        entity.CompletedAt = DateTime.UtcNow;
                    }

                }
                if (taskDto.Priority.HasValue)
                {
                    entity.Priority = taskDto.Priority.Value;
                }
                if (taskDto.DueDate != null)
                {
                    entity.DueDate = taskDto.DueDate;
                }
                if (taskDto.ScheduledStartAt != null)
                {
                    entity.ScheduledStartAt = taskDto.ScheduledStartAt;
                }
                if (taskDto.ScheduledEndAt != null)
                {
                    entity.ScheduledEndAt = taskDto.ScheduledEndAt;
                }

                entity.UpdatedAt = DateTime.Now;

                await _taskRepository.Update(entity);

                return new OkObjectResult(new { message = "Güncelleme başarılı.", detail = taskDto });
            }
            catch (Exception ex)
            {
                return new BadRequestObjectResult(new { message = "Veri güncellenemedi.", detail = ex.Message });
            }

        }

        public async Task<TaskItemDetailDTO> TaskItemDetail(Guid id)
        {
            var userId = _currentUserService.UserId;
            return await _taskRepository.TaskItemDetail(id, userId);
        }
    }
}
