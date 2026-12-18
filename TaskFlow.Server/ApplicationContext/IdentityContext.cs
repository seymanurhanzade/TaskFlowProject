using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
using TaskFlow.Server.Common.CurrentUser;
using TaskFlow.Server.Common.SeedData;
using TaskFlow.Server.DataManagement.Entity;

namespace TaskFlow.Server.ApplicationContext
{
    public class IdentityContext : IdentityDbContext<Users, IdentityRole<Guid>, Guid>
    {
        private readonly ICurrentUserService _currentService;
        public IdentityContext(DbContextOptions<IdentityContext> options, ICurrentUserService currentService) : base(options)
        {
            _currentService = currentService;

        }

        public DbSet<RefreshToken> RefreshTokens { get; set; }
        public DbSet<Workspace> Workspaces { get; set; }
        public DbSet<WorkspaceMember> WorkspaceMembers { get; set; }
        public DbSet<WorkspaceInvitation> WorkspaceInvitations { get; set; }
        public DbSet<Project> Projects { get; set; }
        public DbSet<ProjectMember> ProjectMembers { get; set; }
        public DbSet<TaskItem> TaskItems { get; set; }
        public DbSet<TaskItemLabel> TaskItemLabels { get; set; }
        public DbSet<TaskChecklistItem> TaskItemChecklistItems { get; set; }
        public DbSet<Comment> Comments { get; set; }
        public DbSet<Attachment> Attachments { get; set; }
        public DbSet<Notification> Notifications { get; set; }
        public DbSet<ActivityLog> ActivityLogs { get; set; }
        public DbSet<AssignedToUserOnTasks> AssignedToUserOnTasksTable { get; set; }
        protected override void OnModelCreating(ModelBuilder modelbuild)
        {
            base.OnModelCreating(modelbuild);


            modelbuild.Entity<TaskItem>(entity =>
            {
                entity.HasQueryFilter(x => x.CreatedByUserId == _currentService.UserId);
            });

            modelbuild.Entity<Project>(entity =>
            {
                entity.HasQueryFilter(x => x.Workspace.OwnerId == _currentService.UserId);
            });
            modelbuild.Entity<Notification>(entity =>
            {
                entity.HasQueryFilter(x => x.UserId == _currentService.UserId);
            });
            modelbuild.Entity<WorkspaceMember>(entity =>
            {
                entity.HasQueryFilter(x => x.Workspace.OwnerId == _currentService.UserId);
            });
            modelbuild.Entity<RefreshToken>(entity =>
            {
                entity.HasKey(e => e.Id);
                entity.HasOne(e=> e.User)
                .WithMany()
                .HasForeignKey(t=> t.UserId)
                .OnDelete(DeleteBehavior.Cascade);
            });

            modelbuild.Entity<WorkspaceMember>(entity =>
            {
                entity.HasKey(e => e.Id);

                entity.HasOne(e => e.User)
                .WithMany()
                .HasForeignKey(t => t.UserId)
                .OnDelete(DeleteBehavior.NoAction);


                entity.HasOne(e => e.Workspace)
                .WithMany()
                .HasForeignKey(t => t.WorkspaceId)
                .OnDelete(DeleteBehavior.Cascade);
            });

            modelbuild.Entity<WorkspaceInvitation>(entity =>
            {
                entity.HasKey(e => e.Id);

                entity.HasOne(e => e.Workspace)
                .WithMany()
                .HasForeignKey(t => t.WorkspaceId)
                .OnDelete(DeleteBehavior.Cascade);


                entity.HasOne(e => e.InvitedByUser)
                .WithMany()
                .HasForeignKey(t => t.InvitedByUserId)
                .OnDelete(DeleteBehavior.NoAction);
            });


            modelbuild.Entity<ProjectMember>(entity =>
            {
                entity.HasOne(t => t.Project)
                .WithMany()
                .HasForeignKey(t => t.ProjectId)
                .OnDelete(DeleteBehavior.Cascade);


                entity.HasOne(t => t.User)
                .WithMany()
                .HasForeignKey(t => t.UserId)
                .OnDelete(DeleteBehavior.NoAction);
            });


            modelbuild.Entity<TaskItem>(entity =>
            {
                entity.HasOne(t => t.Project)
              .WithMany(p => p.TaskItemList)
              .HasForeignKey(t => t.ProjectId)
              .IsRequired(false)
              .OnDelete(DeleteBehavior.Cascade);


                entity.HasOne(t => t.User)
              .WithMany()
              .HasForeignKey(t => t.CreatedByUserId)
              .OnDelete(DeleteBehavior.NoAction);

            });
        
            modelbuild.Entity<TaskItemLabel>(entity =>
            {

                entity.HasOne(t => t.Project)
              .WithMany()
              .HasForeignKey(t => t.ProjectId)
              .OnDelete(DeleteBehavior.NoAction);
            });

            modelbuild.Entity<TaskLabelAssigment>(entity =>
            {
                entity.HasKey(e => new { e.TaskItemId, e.TaskItemLabelId });

                entity.HasOne(t => t.TaskItem)
                .WithMany(p => p.LabelAssignments)
                .HasForeignKey(t => t.TaskItemId)
                .OnDelete(DeleteBehavior.Cascade);


                entity.HasOne(t => t.TaskItemLabel)
                .WithMany(p => p.TaskAssignments)
                .HasForeignKey(t => t.TaskItemLabelId)
                .OnDelete(DeleteBehavior.NoAction);
            });

            modelbuild.Entity<AssignedToUserOnTasks>(entity =>
            {
                entity.HasKey(e => new { e.UserId, e.TaskItemId });

                entity.HasOne(t => t.Users)
                .WithMany()
                .HasForeignKey(t => t.UserId)
                .OnDelete(DeleteBehavior.Restrict);
              
                entity.HasOne(t => t.TaskItem)
                .WithMany(p => p.AssignedUsers)
                .HasForeignKey(t => t.TaskItemId)
                .OnDelete(DeleteBehavior.Cascade);


            });

            modelbuild.Entity<TaskChecklistItem>()
                .HasOne(t => t.TaskItem)
                .WithMany(t=> t.TaskItemChecklistItems)
                .HasForeignKey(t => t.TaskItemId)
                .OnDelete(DeleteBehavior.Cascade);


            modelbuild.Entity<Comment>(entity =>
            {
                entity.HasOne(t => t.TaskItem)
                .WithMany()
                .HasForeignKey(t => t.TaskItemId)
                .OnDelete(DeleteBehavior.Cascade);

                entity.HasOne(t => t.User)
                .WithMany()
                .HasForeignKey(t => t.UserId)
                .OnDelete(DeleteBehavior.NoAction);
            });

            modelbuild.Entity<Attachment>(entity =>
            {
                entity.HasOne(t => t.TaskItem)
                .WithMany()
                .HasForeignKey(t => t.TaskItemId)
                .OnDelete(DeleteBehavior.Cascade);

                entity.HasOne(t => t.Users)
                .WithMany()
                .HasForeignKey(t => t.CreatedByUserId)
                .OnDelete(DeleteBehavior.NoAction);
            });
               

            modelbuild.Entity<Notification>(entity =>
            {
               
                entity.HasOne(t => t.Users)
                .WithMany()
                .HasForeignKey(t => t.CreatedByUserId)
                .OnDelete(DeleteBehavior.Cascade);


                entity.HasOne(t => t.Users)
                .WithMany()
                .HasForeignKey(t => t.UserId)
                .OnDelete(DeleteBehavior.NoAction);
            });


            modelbuild.Entity<ActivityLog>(entity =>
            {
               
                entity.HasOne(t => t.Workspace)
                .WithMany()
                .HasForeignKey(t => t.WorkspaceId)
                .OnDelete(DeleteBehavior.NoAction);


                entity.HasOne(t => t.User)
                .WithMany()
                .HasForeignKey(t => t.UserId)
                .OnDelete(DeleteBehavior.Cascade);

                entity.Property(x=> x.EntityType)
                .HasConversion<string>();
            });



            //modelbuild.SeedData();



        }
    }
}
