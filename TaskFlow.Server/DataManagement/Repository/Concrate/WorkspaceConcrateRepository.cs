using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Linq.Expressions;
using TaskFlow.Server.ApplicationContext;
using TaskFlow.Server.DataManagement.Entity;
using TaskFlow.Server.DataManagement.Repository.Abstract;

namespace TaskFlow.Server.DataManagement.Repository.Concrate
{
    public class WorkspaceConcrateRepository : ConcrateRepository<Workspace>, IWorkspaceRepository
    {
        private readonly IdentityContext _dbContext;
        public WorkspaceConcrateRepository(IdentityContext dbContext) : base(dbContext)
        {
            _dbContext = dbContext;
        }

        public async Task<Workspace> GetFirstOrDefaultAsync(Guid predicate)
        {
            return await _dbContext
              .Set<Workspace>()
              .FirstOrDefaultAsync(x => x.OwnerId == predicate);
        }
    }
}
