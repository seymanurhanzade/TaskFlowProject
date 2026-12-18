using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;
using TaskFlow.Server.DataManagement.Bussiness.Abstract;
using TaskFlow.Server.DataManagement.Entity;
using TaskFlow.Server.Model.Required;
using TaskFlow.Server.Model.Responsed;

// For more information on enabling Web API for empty projects, visit https://go.microsoft.com/fwlink/?LinkID=397860

namespace TaskFlow.Server.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ProjectController : Controller
    {
        private readonly IProjectService _projectService;
        public ProjectController(IProjectService projectService)
        {
            _projectService = projectService;
        }
        // GET: api/<ProjectController>
        [HttpGet]
        public async Task<List<Project>> GetAll()
        {
            return await _projectService.GetAll();

        }

        // GET api/<ProjectController>/5
        [HttpGet("{id}")]
        public async Task<Project> GetById(Guid id)
        {
            return await _projectService.GetById(id);
        }

        [HttpGet("project-detail/{id}")]
        public async Task<ProjectDetailDTO> GetProjectDetail(Guid id)
        {
            return await _projectService.GetProjectDetail(id);
        }

        // POST api/<ProjectController>
        [HttpPost("project-add")]
        [Authorize]
        public async Task<IActionResult> CreateProject([FromBody] ProjectRequiredDTO model)
        {
            await _projectService.CreateProjectAsync(model);
            return Ok();
        }

        // PUT api/<ProjectController>/5
        [HttpPut("{id}")]
        public async Task<IActionResult> Put(Guid id, [FromBody] ProjectRequiredDTO model)
        {
            await _projectService.UpdateProjectAsync(id, model);
            return Ok();
        }

        [HttpDelete("{id}")]
        public async Task Delete(Guid id)
        {
             await _projectService.Delete(id);
        }
    }
}
