using TaskFlow.Server.ApplicationContext;
using TaskFlow.Server.DataManagement.Repository.Abstract;

namespace TaskFlow.Server.DataManagement.Repository.Concrate
{
   
    public class ConcrateRepository<TEntity>: IRepository<TEntity>
        where TEntity: class
    {
        private readonly IdentityContext _dbContext;
        public ConcrateRepository(IdentityContext dbContext)
        {
            _dbContext = dbContext;
        }
        public void Create(TEntity entity)
        {
            _dbContext.Set<TEntity>().Add(entity);
            _dbContext.SaveChanges();
        }

        public void Delete(TEntity entity)
        {
            _dbContext.Set<TEntity>().Remove(entity);
            _dbContext.SaveChanges();
        }

        public async Task<List<TEntity>> GetAll()
        {
            return _dbContext.Set<TEntity>().ToList();
        }

        public TEntity GetById(Guid id)
        {
            return _dbContext.Set<TEntity>().Find(id);
        }

        public async Task Update(TEntity entity)
        {
            _dbContext.Set<TEntity>().Update(entity);
            await _dbContext.SaveChangesAsync();
        }
    }
}
