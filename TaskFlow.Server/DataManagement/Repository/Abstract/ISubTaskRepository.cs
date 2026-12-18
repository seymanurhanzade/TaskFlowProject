using TaskFlow.Server.DataManagement.Entity;

namespace TaskFlow.Server.DataManagement.Repository.Abstract
{
    public interface ISubTaskRepository: IRepository<TaskChecklistItem>
    {
        Task<int> SubTaskPositionMaxValue(Guid taskId);
    }
}
