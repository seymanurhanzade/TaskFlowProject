using Microsoft.AspNetCore.Mvc;
using TaskFlow.Server.Common.CurrentUser;
using TaskFlow.Server.DataManagement.Bussiness.Abstract;
using TaskFlow.Server.DataManagement.Entity;
using TaskFlow.Server.DataManagement.Repository.Abstract;
using TaskFlow.Server.Model.Responsed;

namespace TaskFlow.Server.DataManagement.Bussiness.Concrate
{
    public class WorkspaceMemberConcrateService : IWorkspaceMemberService
    {
        private readonly IWorkspaceMemberRepository _workspaceMemberRepository;
        private readonly ICurrentUserService _currentUserService;
        private readonly INotificationRepository _notificationRepository;

        public WorkspaceMemberConcrateService(IWorkspaceMemberRepository workspaceMemberRepository, ICurrentUserService currentUserService, INotificationRepository notificationRepository)
        {
            _workspaceMemberRepository = workspaceMemberRepository;
            _currentUserService = currentUserService;
            _notificationRepository = notificationRepository;
        }

        public async Task<IActionResult> AddMember(Guid id)
        {
            var entity = await _workspaceMemberRepository.GetUserWorkspaceforAddingMember(id);
            var notfId = _notificationRepository.GetById(id);
            var currentUserId = _currentUserService.UserId;
            var isMember = await _workspaceMemberRepository.IsMember(currentUserId, entity.Id);
            if(entity != null && currentUserId == notfId.UserId && !isMember)
            {
                var workspaceMember = new WorkspaceMember
                {
                    WorkspaceId = entity.Id,
                    UserId = notfId.UserId,
                    Role = WorkspaceRole.Member,
                    JoinedAt = DateTime.UtcNow
                };
                _workspaceMemberRepository.Create(workspaceMember);
                if (notfId.IsRead == false)
                {
                   
                    notfId.IsRead = true;
                    await _notificationRepository.Update(notfId);
                }
                //_notificationRepository.Delete(notfId);
                return new OkObjectResult(new { message = "Member added successfully", detail = workspaceMember });
            }
            else if(isMember == true)
            {
                return new BadRequestObjectResult(new { message = "Zaten üyesiniz." });
            }
            return new BadRequestObjectResult(new { message = "You are not authorized to add members to this workspace" });

        }

        public async Task<List<ListWorkspaceMembersDTO>> GetMembers()
        {
            return await _workspaceMemberRepository.GetMembers();
        }

        public async Task Delete(Guid id)
        {
            var entity = _workspaceMemberRepository.GetById(id);
            if(entity!= null)
            {
                _workspaceMemberRepository.Delete(entity);
            }
            
        }
    }
}
