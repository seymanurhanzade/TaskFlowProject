using Microsoft.EntityFrameworkCore;
using TaskFlow.Server.ApplicationContext;
using TaskFlow.Server.DataManagement.Entity;
using TaskFlow.Server.DataManagement.Repository.Abstract;

namespace TaskFlow.Server.DataManagement.Repository.Concrate
{
    public class SubTaskConcrateRepository : ConcrateRepository<TaskChecklistItem>, ISubTaskRepository
    {
        private readonly IdentityContext _dbContext;
        public SubTaskConcrateRepository(IdentityContext dbContext) : base(dbContext)
        {
            _dbContext= dbContext;
        }

        public async Task<int> SubTaskPositionMaxValue(Guid taskId)
        {
            return await _dbContext.Set<TaskChecklistItem>().Where(x => x.TaskItemId == taskId).Select(t => (int?)t.Position).MaxAsync()?? 0;

        }
    }
}
