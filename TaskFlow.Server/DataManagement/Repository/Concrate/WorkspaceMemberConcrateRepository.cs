using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Linq.Expressions;
using TaskFlow.Server.ApplicationContext;
using TaskFlow.Server.DataManagement.Entity;
using TaskFlow.Server.DataManagement.Repository.Abstract;
using TaskFlow.Server.Model.Responsed;

namespace TaskFlow.Server.DataManagement.Repository.Concrate
{
    public class WorkspaceMemberConcrateRepository : ConcrateRepository<WorkspaceMember>, IWorkspaceMemberRepository
    {
        private readonly IdentityContext _dbContext;
        private readonly INotificationRepository _notificationRepository;
        public WorkspaceMemberConcrateRepository(IdentityContext dbContext, INotificationRepository notificationRepository) : base(dbContext)
        {
            _dbContext = dbContext;
            _notificationRepository = notificationRepository;
        }

        public async Task<Workspace> GetUserWorkspaceforAddingMember(Guid id)
        {
            var notificationId = _notificationRepository.GetById(id);
            return await _dbContext.Workspaces.Where(x => x.OwnerId == notificationId.CreatedByUserId).FirstOrDefaultAsync();
            
        }
        public async Task<List<ListWorkspaceMembersDTO>> GetMembers()
        {
            var entity = await _dbContext.WorkspaceMembers.Select(x => new ListWorkspaceMembersDTO
            {
                Id = x.Id,
                JoinedAt = x.JoinedAt,
                UserId= x.UserId,
                ListMemberUsers = new ListMemberUser
                {
                    UserId = x.User.Id,
                    UserName = x.User.Name,
                    Surname = x.User.Surname,
                    Email = x.User.Email,
                    AvatarUrl= x.User.AvatarURL
                }
            }).ToListAsync();
            return entity;

        }
        public async Task<bool> IsMember(Guid userId, Guid workspaceId)
        {
            return await _dbContext.WorkspaceMembers.AnyAsync(x => x.UserId == userId && x.WorkspaceId == workspaceId);
         
        }

    }
}
