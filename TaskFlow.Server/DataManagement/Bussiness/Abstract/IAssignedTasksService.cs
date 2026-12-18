using Microsoft.AspNetCore.Mvc;
using TaskFlow.Server.DataManagement.Entity;
using TaskFlow.Server.Model.Required;
using TaskFlow.Server.Model.Responsed;

namespace TaskFlow.Server.DataManagement.Bussiness.Abstract
{
    public interface IAssignedTasksService
    {
        Task<IActionResult> AddUser(AssignedTaskRequiredDTO modal);
        bool IsTaskAssignedToUser(Guid taskId, Guid userId);
        Task<List<ListTaskItemsDTO>> GetAssignedTasks();
    }
}
