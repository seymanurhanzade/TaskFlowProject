using Microsoft.AspNetCore.Mvc;
using System.Linq.Expressions;
using TaskFlow.Server.DataManagement.Entity;

namespace TaskFlow.Server.DataManagement.Repository.Abstract
{
    public interface IWorkspaceRepository: IRepository<Workspace>
    {
        Task<Workspace> GetFirstOrDefaultAsync(Guid predicate);
        
    }
}
