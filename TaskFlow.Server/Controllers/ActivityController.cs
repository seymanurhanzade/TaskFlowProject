using Microsoft.AspNetCore.Mvc;
using TaskFlow.Server.DataManagement.Bussiness.Abstract;
using TaskFlow.Server.Model.Required;
using TaskFlow.Server.Model.Responsed;

namespace TaskFlow.Server.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ActivityController : Controller
    {
        private readonly IActivityService _activityService;
        public ActivityController(IActivityService activityService)
        {
            _activityService = activityService;
        }

        [HttpGet("Activities/{entityId}")]
        public async Task<List<ListActivityLogDTO>> GetActivities(Guid entityId)
        {
            return await _activityService.GetAllActivities(entityId);
        }
    }
}
