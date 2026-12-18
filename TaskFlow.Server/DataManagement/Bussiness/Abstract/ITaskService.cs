using Microsoft.AspNetCore.Mvc;
using TaskFlow.Server.DataManagement.Entity;
using TaskFlow.Server.Model.Required;
using TaskFlow.Server.Model.Responsed;

namespace TaskFlow.Server.DataManagement.Bussiness.Abstract
{
    public interface ITaskService
    {
        Task<List<TaskItem>> GetAll();
        Task<List<ListTaskItemsDTO>> GetFilteredTasks(TaskFilterDTO filter);
        //Task<List<ListTaskItemsDTO>> GetAllTaskItemsByProjectIdAsync(Guid projectId);

        Task<IActionResult> CreateTaskItems(TaskRequiredDTO taskDto);

        Task<IActionResult> UpdateTaskItems(TaskRequiredUpdateDTO taskDto, Guid taskId);

        Task<IActionResult> UpdateTaskPatch(TaskRequiredUpdateDTO taskDto, Guid taskId);
        Task DeleteTaskItems(Guid taskId);
        Task<List<ListTaskItemsDTO>> GetTasksWithProject();
        Task<TaskItemDetailDTO> TaskItemDetail(Guid id);

    }
}
