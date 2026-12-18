using TaskFlow.Server.Common.CurrentUser;
using TaskFlow.Server.DataManagement.Bussiness.Abstract;
using TaskFlow.Server.DataManagement.Entity;
using TaskFlow.Server.DataManagement.Repository.Abstract;
using TaskFlow.Server.Model.Required;
using TaskFlow.Server.Model.Responsed;

namespace TaskFlow.Server.DataManagement.Bussiness.Concrate
{
    public class ProjectConcrateService : IProjectService
    {

        private readonly IProjectRepository _projectRepository;
        private readonly IWorkspaceRepository _workspaceRepository;
        private readonly IActivityService _activityService;
        private readonly ICurrentUserService _currentUserService;

        public ProjectConcrateService(IProjectRepository projectRepository,
            IWorkspaceRepository workspaceRepository,
            IActivityService activityService,
            ICurrentUserService currentUserService)
        {
            _projectRepository = projectRepository;
            _workspaceRepository = workspaceRepository;
            _activityService = activityService;
            _currentUserService = currentUserService;
        }

        public async Task<ProjectRequiredDTO> CreateProjectAsync(ProjectRequiredDTO model)
        {
            var userId = _currentUserService.UserId;

            if (userId != Guid.Empty)
            {
                try
                {
                    var workspace = await _workspaceRepository.GetFirstOrDefaultAsync(userId);
                    if (workspace.Id != Guid.Empty)
                    {
                        var entity = new Project
                        {
                            WorkspaceId = workspace.Id,
                            Title = model.Title,
                            Description = model.Description,
                            Color = model.Color,
                            CreatedAt = DateTime.UtcNow,
                            UpdatedAt = DateTime.UtcNow,
                            ArchivedAt = null
                        };

                        _projectRepository.Create(entity);
                        return new ProjectRequiredDTO
                        {
                            Title = entity.Title,
                        };
                    }
                    else
                    {
                        throw new BadHttpRequestException("Kullanıcı workspace yok", StatusCodes.Status400BadRequest);
                    }
                }catch(Exception e)
                {
                    throw new BadHttpRequestException("Bir hata oluştu", StatusCodes.Status400BadRequest);
                }

            }
            else
            {
                throw new BadHttpRequestException("Kullanıcı doğrulanmadı", StatusCodes.Status400BadRequest);
            }
        }

        public async Task Delete(Guid id)
        {
            var entity = _projectRepository.GetById(id);
            _projectRepository.Delete(entity);
        }

        public async Task<List<Project>> GetAll()
        {
            return await _projectRepository.GetAll();
        }

        public async Task<Project> GetById(Guid id)
        {
            return _projectRepository.GetById(id);

        }

        public async Task<ProjectDetailDTO> GetProjectDetail(Guid id)
        {
            return await _projectRepository.GetProjectDetail(id);
        }

        public Task<ProjectRequiredDTO> UpdateProjectAsync(Guid id, ProjectRequiredDTO model)
        {
            var project = _projectRepository.GetById(id);

            project.Title = model.Title;
            project.Description = model.Description;
            project.Color = model.Color;
            project.UpdatedAt = DateTime.UtcNow;

            _projectRepository.Update(project);

            return Task.FromResult(new ProjectRequiredDTO
            {
                Title = project.Title,
                Description = project.Description,
                Color = project.Color,
            });
        }
    

    }
}
