namespace TaskFlow.Server.DataManagement.Repository.Abstract
{
    public interface IRepository<T> where T: class
    {
        T GetById(Guid id);
        Task<List<T>> GetAll();
        void Create(T entity);
        Task Update(T entity);
        void Delete(T entity);
    }
}
