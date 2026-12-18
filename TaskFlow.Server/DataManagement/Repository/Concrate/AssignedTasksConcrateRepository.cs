using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using TaskFlow.Server.ApplicationContext;
using TaskFlow.Server.DataManagement.Entity;
using TaskFlow.Server.DataManagement.Repository.Abstract;

namespace TaskFlow.Server.DataManagement.Repository.Concrate
{
    public class AssignedTasksConcrateRepository: ConcrateRepository<AssignedToUserOnTasks>, IAssignedTasksRepository
    {
        private readonly IdentityContext _dbContext;
        public AssignedTasksConcrateRepository(IdentityContext dbContext)
            : base(dbContext)
        {
            _dbContext = dbContext;
        }

        public bool IsTaskAssignedToUser(Guid taskId, Guid userId)
        {
            return _dbContext.AssignedToUserOnTasksTable.Any(a => a.TaskItemId == taskId && a.UserId == userId);
        }
        public async Task<List<TaskItem>> GetAssignedTasks(Guid userId)
        {
            return await _dbContext.AssignedToUserOnTasksTable
                .Where(x => x.UserId == userId)
                .Select(t => t.TaskItem).IgnoreQueryFilters().AsNoTracking().ToListAsync();
         
        }
    }
}
