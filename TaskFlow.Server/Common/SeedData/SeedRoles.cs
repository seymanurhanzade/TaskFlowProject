using Microsoft.AspNetCore.Identity;

namespace TaskFlow.Server.Common.SeedData
{
    public static class SeedRoles
    {
        public static async Task SeedRolesAsync(RoleManager<IdentityRole<Guid>> roleManager)
        {
            string[] roles = { "Admin", "Member" };

            foreach (var role in roles)
            {
                if (!await roleManager.RoleExistsAsync(role))
                {
                    var result = await roleManager.CreateAsync(
                        new IdentityRole<Guid>(role)
                    );

                    if (!result.Succeeded)
                    {
                        throw new Exception(
                            string.Join(", ", result.Errors.Select(x => x.Description))
                        );
                    }
                }
            }
        }
    }
}
