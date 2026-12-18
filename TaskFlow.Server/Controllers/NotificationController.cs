using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using TaskFlow.Server.DataManagement.Bussiness.Abstract;
using TaskFlow.Server.DataManagement.Entity;
using TaskFlow.Server.Model.Required;

namespace TaskFlow.Server.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class NotificationController : Controller
    {
        private readonly INotificationService _notificationService;
        public NotificationController(INotificationService notificationService)
        {
            _notificationService = notificationService;
        }
        //public ActionResult Index()
        //{
        //    return View();
        //}

        //public ActionResult Details(int id)
        //{
        //    return View();
        //}
        [HttpGet]
        public async Task<List<Notification>> GetAll()
        {
           return await _notificationService.GetAll();
           
        }

        [HttpPost]
        public async Task<IActionResult> Create(NotificationRequiredDTO modal)
        {
            return await _notificationService.CreateNotification(modal);
        }


        //public ActionResult Edit(int id)
        //{
        //    return View();
        //}

    }
}
