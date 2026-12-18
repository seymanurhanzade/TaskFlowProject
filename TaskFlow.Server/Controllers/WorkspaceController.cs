using Microsoft.AspNetCore.Mvc;
using TaskFlow.Server.DataManagement.Bussiness.Abstract;
using TaskFlow.Server.DataManagement.Entity;
using TaskFlow.Server.Model.Responsed;

namespace TaskFlow.Server.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class WorkspaceController : Controller
    {
        private readonly IWorkspaceService _workspaceService;
        private readonly IWorkspaceMemberService _workspaceMemberService;
        public WorkspaceController(IWorkspaceService workspaceService, IWorkspaceMemberService workspaceMemberService)
        {
            _workspaceService = workspaceService;
            _workspaceMemberService = workspaceMemberService;
        }

        [HttpGet]
        public async Task<List<Workspace>> GetAllWorkspace()
        {
            return await _workspaceService.GetWorkspaceAsync();

        }
        [HttpPost("add-member/{id}")]
        public async Task<IActionResult> AddMember(Guid id)
        {
            return await _workspaceMemberService.AddMember(id);

        }
        [HttpGet("get-members")]
        public async Task<List<ListWorkspaceMembersDTO>> GetWorkspaceMembers()
        {
            return await _workspaceMemberService.GetMembers();

        }

        [HttpDelete("delete-member/{id}")]
        public Task Delete(Guid id)
        {
            return _workspaceMemberService.Delete(id);
        }
        // POST: WorkspaceController/Create
        //[HttpPost("workspace-create")]
        //[ValidateAntiForgeryToken]
        //public async Task<IActionResult> CreateWorkspace(WorkspaceAddDTO model)
        //{
        //    try
        //    {
        //        var result = await _workspaceService
        //            .CreateWorkspaceAsync(model);

        //        return Ok(new
        //        {
        //            message = "Workspace başarıyla eklendi.",
        //            workspaceData = result
        //        });
        //    }
        //    catch (Exception ex)
        //    {
        //        return BadRequest(new
        //        {
        //            message = "Workspace eklenemedi.",
        //            detail = ex.Message
        //        });
        //    }
        //}

        // GET: WorkspaceController/Edit/5
        //public ActionResult Edit(int id)
        //{
        //    return View();
        //}

        // POST: WorkspaceController/Edit/5
        //[HttpPost]
        //[ValidateAntiForgeryToken]
        //public ActionResult Edit(int id, IFormCollection collection)
        //{
        //    try
        //    {
        //        return RedirectToAction(nameof(Index));
        //    }
        //    catch
        //    {
        //        return View();
        //    }
        //}

        // GET: WorkspaceController/Delete/5
        //public ActionResult Delete(int id)
        //{
        //    return View();
        //}

        // POST: WorkspaceController/Delete/5
        //[HttpPost]
        //[ValidateAntiForgeryToken]
        //public ActionResult Delete(int id, IFormCollection collection)
        //{
        //    try
        //    {
        //        return RedirectToAction(nameof(Index));
        //    }
        //    catch
        //    {
        //        return View();
        //    }
        //}
    }
}
