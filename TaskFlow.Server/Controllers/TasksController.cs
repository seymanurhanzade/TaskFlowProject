using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using TaskFlow.Server.DataManagement.Bussiness.Abstract;
using TaskFlow.Server.DataManagement.Entity;
using TaskFlow.Server.Model.Required;
using TaskFlow.Server.Model.Responsed;

namespace TaskFlow.Server.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class TasksController : Controller
    {
        private readonly ITaskService _taskService;
        public TasksController(ITaskService taskService)
        {
            _taskService = taskService;
        }

        [HttpGet]
        public async Task<List<ListTaskItemsDTO>> GetAll()
        {
            return await _taskService.GetTasksWithProject();
        }
        [HttpGet("task-detail/{id}")]
        public async Task<TaskItemDetailDTO> GetTaskDetail(Guid id)
        {
            return await _taskService.TaskItemDetail(id);
        }

        [HttpPost("filter")]
        public async Task<List<ListTaskItemsDTO>> GetAllFilteredTask(TaskFilterDTO filter)
        {
            return await _taskService.GetFilteredTasks(filter);
        }
        //[HttpGet("get-tasks/{id}")]
        //public async Task<List<ListTaskItemsDTO>> GetAllTaskItemsByProjectIdAsync(Guid id)
        //{
        //    return await _taskService.GetAllTaskItemsByProjectIdAsync(id);
        //}
        [HttpPost]
        public async Task<IActionResult> CreateTaskItemAsync([FromBody] TaskRequiredDTO model)
        {
            await _taskService.CreateTaskItems(model);
            return Ok();
        }
        //[HttpPut("{id}")]
        //public async Task<IActionResult> UpdateTaskItemAsync(TaskRequiredUpdateDTO model, Guid id)
        //{
        //    await _taskService.UpdateTaskItems(model, id);
        //    return Ok();
        //}
        [HttpDelete("{id}")]
        public  Task DeleteTaskItemAsync(Guid id)
        {
            return _taskService.DeleteTaskItems(id);
        }

        [HttpPatch("{id}")]

        public async Task<IActionResult> UpdateTaskPatch(TaskRequiredUpdateDTO model, Guid id)
        {
            await _taskService.UpdateTaskPatch(model, id);
            return Ok();
        }
    }
}
