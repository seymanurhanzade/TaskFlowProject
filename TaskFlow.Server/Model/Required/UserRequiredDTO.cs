namespace TaskFlow.Server.Model.Required
{
    public class UserRequiredDTO
    {
        public string Name { get; set; }
        public string Surname { get; set; }
        public string Email { get; set; }
    }

    public class UserCurrentRequiredDTO
    {
        public string? Name { get; set; }
        public string? Surname { get; set; }
        public string? Email { get; set; }
        public bool EmailConfirmed { get; set; }
    }
}
