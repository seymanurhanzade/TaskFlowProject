using Bogus;
using Microsoft.EntityFrameworkCore;
using TaskFlow.Server.DataManagement.Entity;

namespace TaskFlow.Server.Common.SeedData
{
    public static class DataSeeder
    {
        public static void SeedData(this ModelBuilder modelBuilder){
            Randomizer.Seed = new Random(8675309);
            var faker = new Faker();
            var userId = Guid.Parse("727931E2-C0D0-4A86-45B8-08DF216F3DE6");
            var workSpaceId = Guid.Parse("95394553-BD39-4068-87AF-08DF216F3ED5");
            var seedDate = new DateTime(2026, 1, 1);
            var projects = new Faker<Project>("tr")
                .RuleFor(c => c.Id, f => f.Random.Guid())
                .RuleFor(c => c.WorkspaceId, f => workSpaceId)
                .RuleFor(c => c.Title, f => f.Name.FirstName())
                .RuleFor(c => c.Description, f => f.Lorem.Sentence())
                .RuleFor(c => c.Color, f => f.Commerce.Color())
                .RuleFor(c => c.Status, f => f.PickRandom<ProjectStatus>())
                .RuleFor(c => c.CreatedAt, f => f.Date.Past(refDate: seedDate))
                .RuleFor(c => c.UpdatedAt, f => f.Date.Recent(refDate: seedDate));
            var generatedProjects = projects.Generate(10);
            var projectIds = generatedProjects.Select(p => p.Id).ToList();

            var projectToSeed = generatedProjects.Select(p => new Project
            {
                Id = p.Id,
                WorkspaceId = p.WorkspaceId,
                Title = p.Title,
                Description = p.Description,
                Color = p.Color,
                Status = p.Status,
                CreatedAt = p.CreatedAt,
                UpdatedAt = p.UpdatedAt
            }).ToList();

            modelBuilder.Entity<Project>().HasData(projectToSeed);

            var taskItems = new Faker<TaskItem>("tr")
                .RuleFor(c => c.Id, f => f.Random.Guid())
                .RuleFor(c => c.ProjectId, f => f.PickRandom(projectIds))
                .RuleFor(c => c.Title, f => f.Lorem.Sentence())
                .RuleFor(c => c.Description, f => f.Lorem.Paragraph())
                .RuleFor(c => c.Status, f => f.PickRandom<DataManagement.Entity.TaskStatus>())
                .RuleFor(c => c.Priority, f => f.PickRandom<PriorityLevel>())
                .RuleFor(c => c.CreatedAt, f => f.Date.Recent(refDate: seedDate))
                .RuleFor(c => c.CreatedByUserId, f => userId)
                .RuleFor(c => c.Position, f => f.IndexFaker++)
                .RuleFor(c => c.ScheduledStartAt, f => seedDate)
                .RuleFor(c => c.ScheduledEndAt, f => f.Date.Between(seedDate, seedDate.AddDays(50)))
                .RuleFor(c => c.DueDate, f => f.Date.Between(seedDate, seedDate.AddDays(50)))
                .RuleFor(c => c.UpdatedAt, f => f.Date.Recent(refDate: seedDate));

            var generatedTaskItems = taskItems.Generate(10);

            var taskItemToSeed = generatedTaskItems.Select(t => new TaskItem
            {
                Id = t.Id,
                ProjectId = t.ProjectId,
                Title = t.Title,
                Description = t.Description,
                Status = t.Status,
                Priority = t.Priority,
                CreatedAt = t.CreatedAt,
                CreatedByUserId = t.CreatedByUserId,
                Position = t.Position,
                ScheduledStartAt = t.ScheduledStartAt,
                ScheduledEndAt = t.ScheduledEndAt,
                DueDate = t.DueDate,
                UpdatedAt = t.UpdatedAt
            }).ToList();


            modelBuilder.Entity<TaskItem>().HasData(taskItemToSeed);


            var taskCheckListItems = new Faker<TaskChecklistItem>("tr")
                .RuleFor(c => c.Id, f => f.Random.Guid())
                .RuleFor(c => c.TaskItemId, f => f.PickRandom(generatedTaskItems).Id)
                .RuleFor(c => c.Title, f => f.Lorem.Sentence())
                .RuleFor(c => c.IsCompleted, f => f.Random.Bool())
                .RuleFor(c => c.Position, f => f.IndexFaker++)
                .RuleFor(c => c.CreatedAt, f => f.Date.Recent(refDate: seedDate));


            var generateTaskChecklistItems = taskCheckListItems.Generate(20);

            var taskCheckListItemSeed = generateTaskChecklistItems.Select(t => new TaskChecklistItem
            {
                Id = t.Id,
                TaskItemId = t.TaskItemId,
                Title = t.Title,
                IsCompleted = t.IsCompleted,
                Position = t.Position,
                CreatedAt = t.CreatedAt
            });

            modelBuilder.Entity<TaskChecklistItem>().HasData(taskCheckListItemSeed);
        }
    }
}
