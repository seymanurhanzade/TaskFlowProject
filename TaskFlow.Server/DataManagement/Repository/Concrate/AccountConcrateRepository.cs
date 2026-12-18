using TaskFlow.Server.ApplicationContext;
using TaskFlow.Server.DataManagement.Repository.Abstract;

namespace TaskFlow.Server.DataManagement.Repository.Concrate
{
    public class AccountConcrateRepository : ConcrateRepository<Users>,IAccountRepository
    {
        private readonly IdentityContext _dbContext;
        public AccountConcrateRepository(IdentityContext dbContext) : base(dbContext)
        {
            _dbContext = dbContext;
        }

    }
}
