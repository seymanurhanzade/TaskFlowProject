using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Identity.UI.Services;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using Microsoft.OpenApi;
using System.Text;
using TaskFlow.Server.ApplicationContext;
using TaskFlow.Server.Common.CurrentUser;
using TaskFlow.Server.Common.SeedData;
using TaskFlow.Server.DataManagement.Bussiness.Abstract;
using TaskFlow.Server.DataManagement.Bussiness.Concrate;
using TaskFlow.Server.DataManagement.Repository.Abstract;
using TaskFlow.Server.DataManagement.Repository.Concrate;
using TaskFlow.Server.EmailServices;

var builder = WebApplication.CreateBuilder(args);

//veritabanı bağlantısı
builder.Services.AddDbContext<IdentityContext>(option =>
option.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));

builder.Services.AddCors(option =>
{
    option.AddPolicy("ReactPolicy", policy =>
    {
        policy.WithOrigins("https://localhost:61294")
            .AllowAnyHeader()
            .AllowAnyMethod();
    });
});

builder.Services.AddIdentity<Users, IdentityRole<Guid>>(options =>
    {
        options.Password.RequireDigit = true;
        options.Password.RequireLowercase = true;
        options.Password.RequireUppercase = true;
        options.Password.RequiredLength = 8;
        options.Password.RequireNonAlphanumeric = false;
        options.User.RequireUniqueEmail = false;

    })
    .AddEntityFrameworkStores<IdentityContext>()
    .AddDefaultTokenProviders();



builder.Services.AddAuthentication(options =>
{
    options.DefaultAuthenticateScheme = JwtBearerDefaults.AuthenticationScheme;
    options.DefaultChallengeScheme = JwtBearerDefaults.AuthenticationScheme;
})
.AddJwtBearer(options =>
{
    options.TokenValidationParameters = new TokenValidationParameters
    {
        ValidateIssuer = true,
        ValidateAudience = true,
        ValidateLifetime = true,
        ValidateIssuerSigningKey = true,

        ValidIssuer = builder.Configuration["Jwt:Issuer"],
        ValidAudience = builder.Configuration["Jwt:Audience"],

        IssuerSigningKey = new SymmetricSecurityKey(
            Encoding.UTF8.GetBytes(
                builder.Configuration["Api:Key"]
                ?? throw new Exception("JWT Key bulunamadı.")
            )
        ),
        ClockSkew = TimeSpan.Zero
    };
});

builder.Services.AddScoped<IEmailSender, EmailSender>(
    serviceProvider => new EmailSender(
        builder.Configuration["EmailSettings:Host"]!,
        builder.Configuration.GetValue<int>("EmailSettings:Port"),
        builder.Configuration.GetValue<bool>("EmailSettings:EnableSSL"),
        builder.Configuration["EmailSettings:UserName"]!,
        builder.Configuration["EmailSettings:Password"]!
    )
);


builder.Services.AddScoped<IAccountService, AccountConcrateService>();
builder.Services.AddScoped<IWorkspaceService, WorkspaceConcrateService>();
builder.Services.AddScoped<IProjectService, ProjectConcrateService>();
builder.Services.AddScoped<ITaskService, TaskConcrateService>();
builder.Services.AddScoped<ISubTaskService, SubTaskConcrateService>();
builder.Services.AddScoped<INotificationService, NotificationConcrateService>();
builder.Services.AddScoped<IWorkspaceMemberService, WorkspaceMemberConcrateService>();
builder.Services.AddScoped<IAssignedTasksService, AssignedTasksConcrateService>();
builder.Services.AddScoped<IActivityService, ActivityConcrateService>();
builder.Services.AddScoped<ICurrentUserService, CurrentUserService>();

builder.Services.AddScoped<IAccountRepository, AccountConcrateRepository>();
builder.Services.AddScoped<IWorkspaceRepository, WorkspaceConcrateRepository>();
builder.Services.AddScoped<IProjectRepository, ProjectConcrateRepository>();
builder.Services.AddScoped<ITaskRepository, TaskConcrateRepository>();
builder.Services.AddScoped<ISubTaskRepository, SubTaskConcrateRepository>();
builder.Services.AddScoped<INotificationRepository, NotificationConcrateRepository>();
builder.Services.AddScoped<IActivityRepository, ActivityConcrateRepository>();
builder.Services.AddScoped<IWorkspaceMemberRepository, WorkspaceMemberConcrateRepository>();
builder.Services.AddScoped<IAssignedTasksRepository, AssignedTasksConcrateRepository>();

builder.Services.AddScoped(typeof(IRepository<>), typeof(ConcrateRepository<>));


builder.Services.AddControllers().AddNewtonsoftJson();
builder.Services.AddAuthorization();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(options =>
{
    options.AddSecurityDefinition("Authorization", new OpenApiSecurityScheme
    {
        Name = "Authorization",
        Type = SecuritySchemeType.Http,
        Scheme = "bearer",
        BearerFormat = "JWT",
        In = ParameterLocation.Header,
        Description = "JWT token giriniz."
    });

    options.AddSecurityRequirement(document => new OpenApiSecurityRequirement
    {
        [new OpenApiSecuritySchemeReference(
            "Authorization", document
            )] = new List<string>()
    });
});



var app = builder.Build();

app.UseDefaultFiles();
app.MapStaticAssets();

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();

    app.UseSwaggerUI(options =>
    {
        options.SwaggerEndpoint(
            "/swagger/v1/swagger.json", "TaskFlow API v1");

        options.RoutePrefix = string.Empty;
    });
}

using (var scope = app.Services.CreateScope())
{
    var dbContext = scope.ServiceProvider
    .GetRequiredService<IdentityContext>();

    await dbContext.Database.MigrateAsync();
    
    var roleManager =
        scope.ServiceProvider.GetRequiredService<RoleManager<IdentityRole<Guid>>>();

    await SeedRoles.SeedRolesAsync(roleManager);
}

app.UseHttpsRedirection();
app.UseCors("ReactPolicy");

app.UseAuthentication();

app.UseAuthorization();

app.MapControllers();

app.MapFallbackToFile("/index.html");

app.Run();
