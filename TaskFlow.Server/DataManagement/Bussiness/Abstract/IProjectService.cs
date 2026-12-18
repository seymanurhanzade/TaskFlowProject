using Microsoft.AspNetCore.Mvc;
using TaskFlow.Server.DataManagement.Entity;
using TaskFlow.Server.Model.Required;
using TaskFlow.Server.Model.Responsed;

namespace TaskFlow.Server.DataManagement.Bussiness.Abstract
{
    public interface IProjectService
    {
        Task<List<Project>> GetAll();
        Task<Project> GetById(Guid id);
        Task<Model.Required.ProjectRequiredDTO> CreateProjectAsync(Model.Required.ProjectRequiredDTO model);
        Task<ProjectRequiredDTO> UpdateProjectAsync(Guid id, ProjectRequiredDTO model);
        Task Delete(Guid id);
        Task<ProjectDetailDTO> GetProjectDetail(Guid id);
    }
}
