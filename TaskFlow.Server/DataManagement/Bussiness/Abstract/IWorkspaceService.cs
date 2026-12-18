using Microsoft.AspNetCore.Mvc;
using TaskFlow.Server.DataManagement.Entity;

namespace TaskFlow.Server.DataManagement.Bussiness.Abstract
{
    public interface IWorkspaceService
    {
        Task<List<Workspace>> GetWorkspaceAsync();
    }
}
