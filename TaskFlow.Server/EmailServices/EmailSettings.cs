namespace TaskFlow.Server.EmailServices
{
    public interface EmailSettings
    {
        Task SendEmailAsync(string email, string subjuct, string htmlMessage);
        
    }
}
