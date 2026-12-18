using TaskFlow.Server.DataManagement.Entity;
using TaskFlow.Server.Model.Responsed;

namespace TaskFlow.Server.DataManagement.Repository.Abstract
{
    public interface IWorkspaceMemberRepository: IRepository<WorkspaceMember>
    {
        Task<Workspace> GetUserWorkspaceforAddingMember(Guid id);
        Task<List<ListWorkspaceMembersDTO>> GetMembers();
        Task<bool> IsMember(Guid userId, Guid workspaceId);
    }
}
