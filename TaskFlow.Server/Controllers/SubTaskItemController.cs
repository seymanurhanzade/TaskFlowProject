using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using TaskFlow.Server.DataManagement.Bussiness.Abstract;
using TaskFlow.Server.DataManagement.Entity;
using TaskFlow.Server.Model.Required;

namespace TaskFlow.Server.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class SubTaskItemController : Controller
    {
        private readonly ISubTaskService _subTaskService;
        public SubTaskItemController(ISubTaskService subTaskService)
        {
            _subTaskService = subTaskService;
        }

        [HttpGet]
        public async Task<List<TaskChecklistItem>> GetTaskList() 
        {
            return await _subTaskService.GetAllSubTaskItems();
        }

        [HttpPost]
        public async Task<IActionResult> Create(SubTaskRequiredDTO model)
        {
            await _subTaskService.CreateTaskItemChecklistItem(model);
            return Ok();    
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Update(SubTaskUpdateRequiredDTO model, Guid id)
        {
            await _subTaskService.UpdateTaskItemChecklistItem(model, id);
            return Ok();
        }


        [HttpDelete("{id}")]
        public async Task Delete(Guid id)
        {
           await _subTaskService.DeleteTaskItemChecklistItem(id);
        }

    }
}
