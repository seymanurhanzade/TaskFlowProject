using Microsoft.AspNetCore.Mvc;
using TaskFlow.Server.DataManagement.Bussiness.Abstract;
using TaskFlow.Server.DataManagement.Entity;
using TaskFlow.Server.DataManagement.Repository.Abstract;
using TaskFlow.Server.Model.Required;

namespace TaskFlow.Server.DataManagement.Bussiness.Concrate
{
    public class SubTaskConcrateService : ISubTaskService
    {
        private readonly ISubTaskRepository _subTaskRepository;
        private readonly IActivityService _activityService;
        public SubTaskConcrateService(ISubTaskRepository subTaskRepository, IActivityService activityService)
        {
            _subTaskRepository = subTaskRepository;
            _activityService = activityService;
        }

        public async Task<SubTaskRequiredDTO> CreateTaskItemChecklistItem(SubTaskRequiredDTO model)
        {
            var maxPositionValue = await _subTaskRepository.SubTaskPositionMaxValue(model.TaskItemId);

            try
            {
                var entity = new TaskChecklistItem
                {
                    TaskItemId = model.TaskItemId,
                    Title = model.Title,
                    Position = maxPositionValue + 1,
                    IsCompleted = false,
                    CreatedAt = DateTime.UtcNow
                };
                _subTaskRepository.Create(entity);

                if (entity.TaskItemId != Guid.Empty)
                {
                    try
                    {
                        await _activityService.CreateActivity(new ActivityLogRequiredDTO
                        {
                            Action = "alt görev ekledi.",
                            EntityId = entity.Id,
                            MetaData = "Eklendi",
                            EntityType = EntityType.SubTaskItem
                        });
                    }catch(Exception ex)
                    {
                        throw new Exception($"activity eklenmedi { ex.Message}");
                    }
                    
                }
                return await Task.FromResult(model);
            }
            catch (Exception ex)
            {
                throw new Exception($"Error creating checklist item: {ex.Message}");
            }
        }

        public async Task DeleteTaskItemChecklistItem(Guid checklistItemId)
        {
            try
            {
                var entity = _subTaskRepository.GetById(checklistItemId);
                _subTaskRepository.Delete(entity);
                if (entity.Id != Guid.Empty)
                {
                    try
                    {
                        await _activityService.CreateActivity(new ActivityLogRequiredDTO
                        {
                            Action = "görevi sildi.",
                            EntityId = entity.Id,
                            MetaData = "Silindi",
                            EntityType = EntityType.SubTaskItem
                        });
                    }
                    catch (Exception ex)
                    {
                        throw new Exception($"aktivite eklenemedi {ex.Message}");
                    }

                }

            }
            catch (Exception ex)
            {
                throw new Exception($"Error deleting checklist item: {ex.Message}");
            }
        }

        public async Task<List<TaskChecklistItem>> GetAllSubTaskItems()
        {
            return await _subTaskRepository.GetAll();
        }

        public async Task<SubTaskUpdateRequiredDTO> UpdateTaskItemChecklistItem(SubTaskUpdateRequiredDTO model, Guid checklistItemId)
        {
            var entity = _subTaskRepository.GetById(checklistItemId);
            entity.Title = model.Title;
            await _subTaskRepository.Update(entity);
            if (entity.Id != Guid.Empty)
            {
                try
                {
                    await _activityService.CreateActivity(new ActivityLogRequiredDTO
                    {
                        Action = "görevi sildi.",
                        EntityId = entity.Id,
                        MetaData = "Silindi",
                        EntityType = EntityType.SubTaskItem
                    });
                }
                catch (Exception ex)
                {
                    throw new Exception($"aktivite eklenemedi {ex.Message}");
                }

            }
            return await Task.FromResult(model);
        }
    }
}
