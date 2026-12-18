using TaskFlow.Server.DataManagement.Entity;
using TaskFlow.Server.Model.Required;
using TaskFlow.Server.Model.Responsed;

namespace TaskFlow.Server.DataManagement.Repository.Abstract
{
    public interface ITaskRepository: IRepository<TaskItem>
    {
        Task<List<TaskItem>> GetAllTaskItemsByProjectIdAsync(Guid projectId);
        Task<int> GetTaskMaxPositionValue(Guid? projectId);
        Task<List<TaskItem>> GetFilteredTasks(Guid userId, TaskFilterDTO filter);
        Task<List<TaskItem>> GetTasksWithProject();
        Task<TaskItemDetailDTO> TaskItemDetail(Guid id, Guid userId);
    }
}
