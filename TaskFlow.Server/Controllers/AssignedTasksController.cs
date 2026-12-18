using Microsoft.AspNetCore.Mvc;
using TaskFlow.Server.DataManagement.Bussiness.Abstract;
using TaskFlow.Server.DataManagement.Entity;
using TaskFlow.Server.Model.Required;
using TaskFlow.Server.Model.Responsed;

namespace TaskFlow.Server.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AssignedTasksController : Controller
    {
        private readonly IAssignedTasksService _assignedTasksService;
        public AssignedTasksController(IAssignedTasksService assignedTasksService)
        {
            _assignedTasksService = assignedTasksService;
        }

        [HttpPost()]
        public async Task<IActionResult> AddUser([FromBody] AssignedTaskRequiredDTO modal)
        {
            var result = await _assignedTasksService.AddUser(modal);
            return result;
        }

        [HttpGet("{taskId}/{userId}")]
        public bool IsUserAssignedToTask(Guid taskId, Guid userId)
        {
            return _assignedTasksService.IsTaskAssignedToUser(taskId, userId);
        }
        [HttpGet("AssignedTaskItems")]
        public async Task<List<ListTaskItemsDTO>> GetAssignedTasks()
        {
            return await _assignedTasksService.GetAssignedTasks();
        }
    }
}
