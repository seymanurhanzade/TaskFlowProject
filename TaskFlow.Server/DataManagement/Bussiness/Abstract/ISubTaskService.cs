using TaskFlow.Server.DataManagement.Entity;
using TaskFlow.Server.DataManagement.Repository.Abstract;
using TaskFlow.Server.Model.Required;

namespace TaskFlow.Server.DataManagement.Bussiness.Abstract
{
    public interface ISubTaskService 
    {
        Task<List<TaskChecklistItem>> GetAllSubTaskItems();
        Task<SubTaskRequiredDTO> CreateTaskItemChecklistItem(SubTaskRequiredDTO model);
        Task<SubTaskUpdateRequiredDTO> UpdateTaskItemChecklistItem(SubTaskUpdateRequiredDTO model, Guid checklistItemId);
        Task DeleteTaskItemChecklistItem(Guid checklistItemId);
    }
}
