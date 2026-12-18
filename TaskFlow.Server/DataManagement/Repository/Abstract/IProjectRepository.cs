using System.Linq.Expressions;
using TaskFlow.Server.DataManagement.Entity;
using TaskFlow.Server.Model.Responsed;

namespace TaskFlow.Server.DataManagement.Repository.Abstract
{
    public interface IProjectRepository: IRepository<Project>
    {
        Task<ProjectDetailDTO> GetProjectDetail(Guid id);
    }
}
