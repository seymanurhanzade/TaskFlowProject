using Microsoft.AspNetCore.Mvc;
using TaskFlow.Server.Common.CurrentUser;
using TaskFlow.Server.DataManagement.Bussiness.Abstract;
using TaskFlow.Server.DataManagement.Entity;
using TaskFlow.Server.DataManagement.Repository.Abstract;

namespace TaskFlow.Server.DataManagement.Bussiness.Concrate
{
    public class WorkspaceConcrateService : IWorkspaceService
    {
        private readonly IWorkspaceRepository _workspaceRepository;
        public WorkspaceConcrateService(IWorkspaceRepository workspaceRepository)
        {
            _workspaceRepository = workspaceRepository;
        }

        public async Task<List<Workspace>> GetWorkspaceAsync()
        {
            return await _workspaceRepository.GetAll();

        }

    }
}
