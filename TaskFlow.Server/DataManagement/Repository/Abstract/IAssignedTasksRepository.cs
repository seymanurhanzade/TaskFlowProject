using TaskFlow.Server.DataManagement.Entity;

namespace TaskFlow.Server.DataManagement.Repository.Abstract
{
    public interface IAssignedTasksRepository: IRepository<AssignedToUserOnTasks>
    {
        bool IsTaskAssignedToUser(Guid taskId, Guid userId);
        Task<List<TaskItem>> GetAssignedTasks(Guid userId);
    }
}
