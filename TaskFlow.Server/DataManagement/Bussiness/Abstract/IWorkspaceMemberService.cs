using Microsoft.AspNetCore.Mvc;
using TaskFlow.Server.DataManagement.Entity;
using TaskFlow.Server.Model.Responsed;

namespace TaskFlow.Server.DataManagement.Bussiness.Abstract
{
    public interface IWorkspaceMemberService
    {
        Task<IActionResult> AddMember(Guid id);
        Task<List<ListWorkspaceMembersDTO>> GetMembers();
        Task Delete(Guid id);
    }
}
