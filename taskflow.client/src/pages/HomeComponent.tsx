import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faListCheck,
    faCircleCheck,
    faClock,
    faTriangleExclamation,
    faArrowRight,
    faFolder,
    faBell,
    faCheck,
    faXmark,
} from "@fortawesome/free-solid-svg-icons";
import { getUserName, logout } from "../hooks/authStorage";
import { useTasks } from "../hooks/useTasks";
import { useProject } from "../hooks/useProject";
import { taskPriorityEnum } from "../model/enums/dataEnums";
import { Container, Navbar, Offcanvas, ProgressBar } from "react-bootstrap";
import type { NotificationRequiredDTO } from "../model/NotificationModal";
import { useState } from "react";
import { sendNotificationMutation, useNotification } from "../hooks/useNotification";
import { useNavigate } from "react-router-dom";
import NotificationComponent from "../components/NotificationComponent";
import { useAddMemberInWorkspace } from "../hooks/useWorkspace";
import { motion } from "framer-motion";


function HomeComponent() {
    const userName = getUserName();
    const [isModal,setIsModal] = useState(false);
    const [isNotificationType, setNotificationType] = useState(Number);
    const {
        data: tasks
    }= useTasks();

    const {
        data : projects
    } = useProject();
    const {
        data: notifications
    }= useNotification();

    const buHaftaninGorevleri = tasks && tasks.length >0 ? tasks.filter((task) => {
        const taskCreatedAt =new Date(task.createdAt);
        const dateNow = new Date();
        const gunFarki = taskCreatedAt.getDate() === 0 ? 6 : dateNow.getDate() - 1;
        const buHaftaBaslangic = new Date(dateNow);
        buHaftaBaslangic.setDate(dateNow.getDate() - gunFarki);
        buHaftaBaslangic.setHours(0,0,0,0);

        return taskCreatedAt >= buHaftaBaslangic;
    }): [];
    const tamamlananGorevSayisi = tasks && tasks.length>0 ? tasks.filter(task => task.completedAt !== null).length: 0;
    const toplamGorevSayisi = tasks ? tasks.length: 0;
    const haftalikYuzde = tamamlananGorevSayisi > 0 ? Math.round((tamamlananGorevSayisi/toplamGorevSayisi)*100): 0;
 

    const sendNotification = sendNotificationMutation();
    const handleSubmit = (notificationDatas: NotificationRequiredDTO) => {
        sendNotification.mutate(notificationDatas, {onSuccess: () => {setIsModal(false), alert("Gönderildi")}, onError:(error:any) => {alert( error.response.data.message)}});
    }
    
    const navigate = useNavigate();
    const handleLogout = () => {
        logout();
        navigate("/login");
    }

    const addMember = useAddMemberInWorkspace();
    const handleSendIdForAddMember = (id: string) => {
        addMember.mutate(id, {onSuccess: ()=> {"Başarılı."}});
    }

    const makeIsReadTrue =()=> {

    }
  return (
      <motion.div className="home-page" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
        <NotificationComponent
            isModal={isModal}
            handleSubmit={handleSubmit}
            onClose= {() => setIsModal(false)}
            isNotificationType= {isNotificationType}
        ></NotificationComponent>
          <div className="home-header">
              <div>
                  <p className="home-welcome">Hoş geldin 👋</p>
                  
                    <h1>Merhaba, {userName }</h1>
                  
                  
                  <p className="home-subtitle">
                      Bugün harika işler başarmaya hazır mısın?
                  </p>
              </div>
              <div className="home-buttons">
                <div className="uye-ekle">
                    <button type="submit" className="black-button" onClick={()=> {setIsModal(true), setNotificationType(0)}}>
                        Üye Ekle
                    </button>
                </div>
                <Navbar key="false" expand={false} className="bg-body-tertiary">
                  <Container fluid>
                   <Navbar.Toggle
                        aria-controls="offcanvasNavbar-expand-sm"
                        className="border-0 shadow-none notification-btn">
                        <FontAwesomeIcon icon={faBell} size="xl" />
                    </Navbar.Toggle>
                    <div className="notf-length">
                        {notifications? notifications.filter((item) => item.isRead === false).length : "0"}
                </div>
                    <Navbar.Offcanvas
                      id="offcanvasNavbar-expand-sm"
                      aria-labelledby="offcanvasNavbarLabel-expand-sm"
                      placement="end">
                      
                      <Offcanvas.Header closeButton>
                        <Offcanvas.Title id="offcanvasNavbarLabel-expand-sm" onClick={()=> makeIsReadTrue()}>
                          Bildirimler
                        </Offcanvas.Title>
                      </Offcanvas.Header>
                      <Offcanvas.Body className="p-0">
                         {notifications ? notifications.map((items) => (
                            <div key={items.id} style={items.isRead === false ?{backgroundColor:'#ecf4ff'}: {fontWeight:400}}>
                                <div className="window-notifications">
                                    <div className="notification-items" style={items.isRead === false ?{fontWeight:600}: {fontWeight:400}}>
                                        {items.title}
                                        {items.type==="Team" ? (
                                        <div className="mt-2" style={items.isRead === false ? {display:"block"}: {display:"none"}}>
                                            <button type="submit" className="btn me-2" onClick={()=> handleSendIdForAddMember(items.id)}><FontAwesomeIcon icon={faCheck} /></button>
                                            <button className="btn"><FontAwesomeIcon icon={faXmark} /></button>

                                        </div>): ""}
                                    
                                        
                                    </div>
                                </div>
                            </div>
                         
                         )): (<div>Bildirimleriniz burada gözükür.</div>)}
                      </Offcanvas.Body>
                     
                    </Navbar.Offcanvas>
                  </Container>
                </Navbar>
                  <div className="logout">
                        <button type="submit" className="logout-button" onClick={handleLogout}>
                            Çıkış
                        </button>
                  </div>
              </div>
          </div>

          <div className="statistics">
              <div className="stat-card">
                  <div className="stat-icon purple">
                      <FontAwesomeIcon icon={faListCheck} />
                  </div>

                  <div>
                      <span>Toplam Görev</span>
                      <strong>{toplamGorevSayisi}</strong>
                  </div>
              </div>


              <div className="stat-card">
                  <div className="stat-icon green">
                      <FontAwesomeIcon icon={faCircleCheck} />
                  </div>

                  <div>
                      <span>Tamamlanan</span>
                      <strong>{tamamlananGorevSayisi}</strong>
                  </div>
              </div>


              <div className="stat-card">
                  <div className="stat-icon orange">
                      <FontAwesomeIcon icon={faClock} />
                  </div>

                  <div>
                      <span>Devam Eden</span>
                      <strong>{tasks && tasks.length>0 ? tasks.filter(item => item.status ===2).length : "0"}</strong>
                  </div>
              </div>


              <div className="stat-card">
                  <div className="stat-icon red">
                      <FontAwesomeIcon icon={faTriangleExclamation} />
                  </div>

                  <div>
                      <span>Geciken</span>
                      <strong>{tasks && tasks.length>0 ? tasks.filter(item => item.status ===4).length : "0"}</strong>
                  </div>
              </div>

          </div>


          {/* Main Grid */}
          <div className="home-grid">

              {/* Recent Tasks */}
              <div className="home-card tasks-card">

                  <div className="card-header">
                      <div>
                          <h2>Haftanın Görevleri</h2>
                      </div>

                      <a href="/tasks">
                          Tümünü Gör
                          <FontAwesomeIcon icon={faArrowRight} />
                      </a>
                  </div>


                  <div className="task-list">
                  {buHaftaninGorevleri && buHaftaninGorevleri.length > 0 ? 
                        (buHaftaninGorevleri.sort((a,b) =>(new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())).slice(0,5)
                        .map((item) =>(
                            <div className="task-row">
                              <div className="task-checkbox"></div>

                              <div className="task-info">
                                  <strong>{item.title}</strong>
                                  <span>TaskFlow</span>
                              </div>

                              <span className={item.priority ===1 ? "task-priority dusuk": item.priority===2 ? "task-priority orta": item.priority===3 ? "task-priority yuksek": item.priority===4 ? "task-priority acil" :"task-priority"}>
                                  {taskPriorityEnum[item.priority]}
                              </span>

                              <span className="task-date">
                                  {new Date(item.scheduledEndAt).toLocaleDateString("tr-TR")}
                              </span>
                          </div>
                        )))
                  : (
                    <div>
                    Göreviniz yok.
                    </div>
                  )}
                  </div>
              
              </div>


              {/* Projects */}
              <div className="home-card projects-card">

                  <div className="card-header">
                      <div>
                          <h2>Projelerim</h2>
                          <p>Aktif projelerin</p>
                      </div>

                      <a href="/projects">
                          Tümünü Gör
                          <FontAwesomeIcon icon={faArrowRight} />
                      </a>
                  </div>


                  <div className="project-list">
                  {projects && projects.length >0 ? (projects.slice(0,5).map((projects) => (
                      <div className="project-item">

                          <div className="project-icon purple">
                              <FontAwesomeIcon icon={faFolder} />
                          </div>
                          
                            <div className="project-content" key={projects.id}>
                                <div className="project-title">
                                    <strong>{projects.title}</strong>
                                    <span>{}</span>
                                </div>

                                <div className="progress">
                                    <div
                                        className="progress-bar purple-progress"
                                        style={{ width: "60%" }}
                                    ></div>
                                </div>

                                <span className="project-tasks">
                                    10 görev
                                </span>
                            </div>
                      </div>

                  ))
                            
                  ): (
                        <div>Projeniz bulunmamakta.</div>
                  )}
                     
                  </div>


              </div>

          </div>

          <div className="bottom-section">

              <div className="progress-summary">

                  <div>
                      <h2>Haftalık İlerleme</h2>
                      <p>Bu haftaki görev performansın</p>
                  </div>

                  <strong>{`${haftalikYuzde}%`}</strong>

                  <div className="big-progress">
                     <ProgressBar now={haftalikYuzde}/>;
                  </div>

                  <span>
                      {tamamlananGorevSayisi} görev tamamlandı
                  </span>

              </div>


              <div className="quick-info">


                  <div className="today-info">
                      <strong>{projects?.length}</strong>
                      <span>projen var</span>
                  </div>

                  <div className="today-info">
                      <strong>{tamamlananGorevSayisi}</strong>
                      <span>görev tamamlandı</span>
                  </div>

              </div>

          </div>

      </motion.div>
  );
}

export default HomeComponent;