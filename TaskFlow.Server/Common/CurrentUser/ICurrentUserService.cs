namespace TaskFlow.Server.Common.CurrentUser
{
    public interface ICurrentUserService
    {
         Guid UserId { get; }
         bool IsAuthenticated { get; }
    }
}
