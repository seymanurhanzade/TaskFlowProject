import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faCalendar, faCaretRight, faCircleCheck, faCircleDot, faDiagramNext, faRightLong, faTrash, faUsers} from "@fortawesome/free-solid-svg-icons";
import DeleteandEditButtonsComponent from "./DeleteandEditButtonsComponent";
import type { ListTaskItemsDTO } from "../model/ProjectModel";
import { Col, Modal, Row, Spinner } from "react-bootstrap";
import React, { useState } from "react";
import { useCreateSubTask, useDeleteSubTask, useTaskDetail } from "../hooks/useTasks";
import type { SubTaskRequiredDTO } from "../model/TaskItemModel";
import toast, { Toaster } from 'react-hot-toast';
import AssignedMembersListComponent from "./AssignedMembersListComponent";
import { useAddUser, useAssignedTasks } from "../hooks/useAssignTask";
import type { AssignedTaskRequiredDTO } from "../model/AssignedModel";
import { useWorkspaceMembers } from "../hooks/useWorkspace";
import ActivitiesComponent from "./ActivitiesComponent";

interface TaskListComponentProps {
    tasks: ListTaskItemsDTO[] | null ;
    
    onChangePriority: (taskId: string, priority: number) => void;
    onChangeStatus: (taskId: string, status: number) => void;
    onDelete: (taskId: string) => void;
    onUpdate: (taskId: string) => void;
    taskcomponent: boolean
}


const TaskListComponent = ({
    tasks,
    
    onChangePriority,
    onChangeStatus,
    onDelete,
    onUpdate,
    taskcomponent
}: TaskListComponentProps) => {
    const [isAddUserModalOpen, setIsAddUserModalOpen] = useState(false);
    const [taskDetailShow, setTaskDetailShow] = useState(false);
    const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);
    const [subTaskData, setSubTaskData]= useState<SubTaskRequiredDTO>({taskItemId:"",title:""});
    const{
        data: taskDetail,
        isLoading,
        isError,
        error
    }= useTaskDetail(selectedTaskId || "");
     const{ 
        data: workspaceMembers
    }= useWorkspaceMembers();
          const{ 
        data: assignedTasks
    }= useAssignedTasks();
    const deleteSubTask= useDeleteSubTask();
    const handleDeleteSubTask = (id:string) => {
       deleteSubTask.mutate(id, {onSuccess:()=> {
         toast.success('Görev silindi.', {
          style: {
            border: '1px solid #FF0000',
            padding: '16px',
            color: '#FF0000',
          },
          iconTheme: {
            primary: '#713200',
            secondary: '#FFFAEE',
          },
        });
       }})
    }
    console.log("atanan detay id", selectedTaskId)
    const useAddUserOnTaskMutation = useAddUser()
    const handleAddUser = (data: AssignedTaskRequiredDTO) => {
        if(selectedTaskId)
        useAddUserOnTaskMutation.mutate({
            userId: data.userId,
            taskItemId: selectedTaskId
        }, {onSuccess:()=> {toast.success('Göreve üye atandı!'); setIsAddUserModalOpen(false)}});        
    }
    const createSubTask = useCreateSubTask();
    const handleCreateSubTask =(e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if(selectedTaskId){
        createSubTask.mutate({
            taskItemId: selectedTaskId,
            title: subTaskData.title}, {
                onSuccess: ()=>  {setSubTaskData((prev) => ({ ...prev, title: "" }));
                toast.success('Görevin eklendi!')
        }})
        }
       
    }
   
    if(isLoading) {
        <Spinner animation="border" role="status">
            <span className="visually-hidden">Loading...</span>
        </Spinner>
    }
    if(isError) {
        <div>Bir hata oluştu... {error.message}</div>
    }


    const getPriorityClass = (priority: number) => {
        switch (priority) {
            case 1:
                return "task-filter task-priority dusuk";
            case 2:
                return "task-filter task-priority orta";
            case 3:
                return "task-filter task-priority yuksek";
            case 4:
                return "task-filter task-priority acil";
            default:
                return "task-filter task-priority";
        }
    };

    const getStatusClass = (status: number) => {
        switch (status) {
            case 1:
                return "task-filter task-status planlandi";
            case 2:
                return "task-filter task-status devam-ediyor";
            case 3:
                return "task-filter task-status tamamlandi";
            default:
                return "task-filter task-status";
        }
    };

    return (
        
        <div>
        
            {/* Görevler */}
            {tasks && tasks.length > 0 ? (
                tasks.map((task) => (
                <a key={task.id} className="text-decoration-none" onClick={() => {setTaskDetailShow(true); setSelectedTaskId(task.id);}}>
                    <Row className="tasks-table-header task-name-column align-items-center row-tasks-list g-0">
                        <Col xs={1} className="checkbox">
                            <input
                                type="checkbox"
                                aria-label={`${task.title} görevini seç`}
                            />
                        </Col>

                        <Col>
                            <div className="task-title">
                                <strong>{task.title}</strong>
                                <span>{task.description}</span>
                            </div>
                        </Col>

                        <Col>
                            <span className="project-name">
                                {task.projectName ?? "—"}
                            </span>
                        </Col>

                        <Col>
                            <select
                                className={getPriorityClass(task.priority)}
                                value={task.priority}
                                onClick={(e) => e.stopPropagation()}
                                onChange={(e) =>
                                    onChangePriority(task.id, Number(e.target.value))
                                }
                                aria-label={`${task.title} önceliği`}
                            >
                                <option value={1}>Düşük</option>
                                <option value={2}>Orta</option>
                                <option value={3}>Yüksek</option>
                                <option value={4}>Acil</option>
                            </select>
                        </Col>

                        <Col>
                            {task.status === 3 ? (
                                <div className={getStatusClass(task.status)}>
                                    TAMAMLANDI{" "}
                                    <FontAwesomeIcon icon={faCircleCheck} />
                                </div>
                            ) : (
                                <select
                                    className={getStatusClass(task.status)}
                                    value={task.status}
                                    onClick={(e) => e.stopPropagation()}
                                    onChange={(e) =>
                                        onChangeStatus(task.id, Number(e.target.value))
                                    }
                                    aria-label={`${task.title} durumu`}
                                >
                                    <option value={1}>Planlandı</option>
                                    <option value={2}>Devam Ediyor</option>
                                    <option value={3}>Tamamlandı</option>
                                </select>
                            )}
                        </Col>

                        <Col>
                            <span className="task-deadline">
                                <FontAwesomeIcon icon={faCalendar} />
                                {" "}
                                {new Date(task.scheduledEndAt).toLocaleDateString(
                                    "tr-TR"
                                )}
                            </span>
                        </Col>
                         {/* <Col xs={1}>
                           <button type="submit" className="btn btn-secondary" onClick={(e)=> {e.stopPropagation(); onAddUser(task.id)}}><FontAwesomeIcon icon={faUserPlus} /></button>
                        </Col> */}
                        <Col xs={1}>
                            <DeleteandEditButtonsComponent
                                onDelete={() =>  onDelete(task.id)}
                                onUpdate={() => onUpdate(task.id)}
                            />
                        </Col>
                    </Row>
                </a>
                    
                ))
            ) : (
              
                        <Row className="tasks-table-header task-name-column align-items-center row-tasks-list g-0 no-task" >
                            <Col xs={1} className="checkbox">
                                <input
                                    type="checkbox"
                                    aria-label=""
                                />
                            </Col>

                            <Col>
                                <div className="task-title">
                                    <strong>Kullanıcı kayıt ve giriş sisteminin geliştirilmesi</strong>
                                    <span>Uygulamada kullanıcıların hesap oluşturabilmesi, giriş yapabilmesi ve oturumlarını güvenli şekilde yönetebilmesi için kimlik doğrulama sisteminin geliştirilmesi.</span>
                                </div>
                            </Col>

                            <Col>
                                <span className="project-name">
                                    Proje İsmi
                                </span>
                            </Col>

                            <Col>
                                <div className="task-filter task-priority orta">Orta</div>
                            </Col>

                            <Col>
                                <div className="task-filter task-status planlandi">Planlandı</div>
                            </Col>

                            <Col>
                                <span className="task-deadline">
                                  15.12.2027
                                </span>
                            </Col>
                        
                            <Col xs={1}>
                            </Col>
                        </Row>
                        
                   
            )}
            {taskcomponent && (
             <div>
                 <h6 className="assigned-task-baslik">Atandığın Görevler</h6>
            {assignedTasks && assignedTasks.length > 0 ? (
                assignedTasks.map((items) => (
                <a key={items.id} className="text-decoration-none" onClick={() => {setTaskDetailShow(true); setSelectedTaskId(items.id);}}>

                    <Row className="tasks-table-header task-name-column align-items-center row-tasks-list g-0">
                        <Col xs={1} className="checkbox">
                            <input
                                type="checkbox"
                                aria-label={`${items.title} görevini seç`}
                            />
                        </Col>

                        <Col>
                            <div className="task-title">
                                <strong>{items.title}</strong>
                                <span>{items.description}</span>
                            </div>
                        </Col>

                        <Col>
                            <span className="project-name">
                                {items.projectName ?? "—"}
                            </span>
                        </Col>

                        <Col>
                        {items.priority === 1 ? (
                                <div className="task-filter task-priority dusuk">
                                    Düşük
                                </div>
                            ) : ( items.priority=== 2 ?(
                                    <div className="task-filter task-priority orta">
                                        Orta
                                    </div>
                                ): ( items.priority===3 ? (
                                    <div className="task-filter task-priority yuksek">
                                        Yüksek
                                    </div>
                                
                                ): (items.priority ===4 ? (
                                    <div className="task-filter task-priority dusukacil">
                                        Acil
                                    </div>
                                
                                ):(<div className="task-filter task-priority">
                                    -
                                </div>)))

                                
                            )}
                         
                        </Col>

                        <Col>
                            {items.status === 3 ? (
                                <div className="task-filter task-status tamamlandi">
                                    TAMAMLANDI{" "}
                                    <FontAwesomeIcon icon={faCircleCheck} />
                                </div>
                            ) : ( items.status ===2 ? (
                                <div className="task-filter task-status devam-ediyor">
                                    Devam Ediyor
                                </div>):(
                                <div className="task-filter task-status planlandi">
                                    Planlandı
                                </div>
                                )
                               
                            )}
                        </Col>

                        <Col>
                            <span className="task-deadline">
                                <FontAwesomeIcon icon={faCalendar} />
                                {" "}
                                {new Date(items.scheduledEndAt).toLocaleDateString(
                                    "tr-TR"
                                )}
                            </span>
                        </Col>
                       
                    </Row>
                </a>
                    
                ))
            ) : (
                <Row>
                    <Col xs={12} className="ps-5 pb-2 no-task">
                           Atandığınız görevler burada gözükür
                    </Col>
                </Row>
            )}
             
             </div>
            
            
            )}
             <Modal show={taskDetailShow} onHide={()=>setTaskDetailShow(false)} dialogClassName="modal-xl" >
                <Modal.Header closeButton style={{padding: "8px 15px"}}>
                  <Modal.Body style={{color:"#6f6f6f", padding:0}}>Görev/Görev Detayı</Modal.Body>
                </Modal.Header>
                <Modal.Body>
                    <div className="task-detail-content" key={taskDetail?.id}>
                        <div className="task-detail-title mb-2">
                            <b>{taskDetail?.title}</b>
                        </div>
                        <div className="task-detail-description">
                            <p>{taskDetail?.description}</p>
                        </div>
                        <div  className="task-detail-table">
                            <Row className="mb-2">
                                <Col xs={12} md={6} lg={6}>
                                    <Row className="mb-2">
                                        <Col xs={3}>
                                          <FontAwesomeIcon icon={faCircleDot} /> Durum
                                        </Col>
                                        <Col xs={9}>
                                            {taskDetail?.status === 3 ? (
                                        
                                               <button type="button" disabled className="btn btn-tamamlandi btn-task-detail">Tamamlandı</button>
                                            ):(taskDetail?.status ===2 ? (
                                               <button type="button"  className="btn btn-devam-ediyor btn-task-detail">Devam Ediyor&nbsp;&nbsp;<FontAwesomeIcon icon={faCaretRight} /></button>
                                            ):(
                                               <button type="button"  className="btn btn-planlandi btn-task-detail">Planlandı&nbsp;&nbsp;<FontAwesomeIcon icon={faCaretRight} /></button>
                                            ))}
                                        </Col>
                                    </Row>
                                    <Row className="mb-2">
                                        <Col xs={3}>
                                          <FontAwesomeIcon icon={faCalendar} /> Tarih
                                        </Col>
                                        <Col xs={9}>
                                           {taskDetail?.scheduledStartAt? (new Date(taskDetail.scheduledStartAt).toLocaleString("tr-TR",{
                                            day: "2-digit",
                                            month: "long",
                                            year: "numeric",
                                            hour: "numeric",
                                            minute: "2-digit",
                                        })): ("-")}
                                          &nbsp; <FontAwesomeIcon icon={faRightLong} />&nbsp;
                                           {taskDetail?.scheduledEndAt? (new Date(taskDetail.scheduledEndAt).toLocaleString("tr-TR",{
                                            day: "2-digit",
                                            month: "long",
                                            year: "numeric",
                                            hour: "2-digit",
                                            minute: "2-digit",
                                        })): ("-")}
                                        </Col>
                                    </Row>
                                    <Row className="mb-2">
                                        <Col xs={3}>
                                          <FontAwesomeIcon icon={faCalendar} /> Tamamlandı
                                        </Col>
                                        <Col xs={9}>
                                         {taskDetail?.completedAt? (new Date(taskDetail.completedAt).toLocaleString("tr-TR",{
                                            day: "2-digit",
                                            month: "long",
                                            year: "numeric",
                                            hour: "2-digit",
                                            minute: "2-digit",
                                    
                                        })): ("-")}
                                        </Col>
                                    </Row>
                                    <Row className="mb-2 olusturma-tarihi">
                                        <Col xs={3}>
                                          <FontAwesomeIcon icon={faCalendar} /> Oluşturma
                                        </Col>
                                        <Col xs={9}>
                                        {taskDetail?.createdAt? (new Date(taskDetail.createdAt).toLocaleString("tr-TR",{
                                            day: "2-digit",
                                            month: "long",
                                            year: "numeric",
                                            hour: "2-digit",
                                            minute: "2-digit",
                                    
                                        })): ("-")}
                                        </Col>
                                    </Row>
                                </Col>
                                <Col xs={12} md={6} lg={6}>
                                <div>
                                    <FontAwesomeIcon icon={faUsers} /> <b>Atanan Üyeler</b> 
                                     <AssignedMembersListComponent 
                                    task={taskDetail} 
                                    taskId={selectedTaskId ?? ""}
                                    workspaceMembers={workspaceMembers && workspaceMembers.length >0 ? workspaceMembers : undefined}  
                                    isAddUserModalOpen={isAddUserModalOpen}
                                    onOpenModal={()=> setIsAddUserModalOpen(true)}
                                    onAssignUser={(userId) =>
                                        handleAddUser({
                                            userId,
                                            taskItemId: selectedTaskId ?? ""
                                    })} 
                                    
                                    onCloseModal={()=> setIsAddUserModalOpen(false)}
                                    projectDetail={false}
                                    projectDetailItems={undefined}
                                     />
                                </div>
                                    
                                </Col>
                            </Row>
                        </div>
                        <div className="task-detail-down mt-3 pt-3">
                            <Toaster
                                position="top-right"
                                reverseOrder={true}/>
                            <Row>
                                <Col xs={12} md={6} lg={6}>
                                    <div>
                                        <h6><FontAwesomeIcon icon={faDiagramNext} />  Alt Görevler</h6>
                                            
                                            {taskDetail && taskDetail.subItemsList && taskDetail.subItemsList.length>0 ? (
                                                <div>
                                                {taskDetail.subItemsList.map((items)=> (
                                                    <div>
                                                        <div className="sub-task-list">
                                                            <ul className="p-0 mb-1">
                                                              <li className="list-group-item d-flex justify-content-between align-items-center">
                                                                    <div>
                                                                        <span><FontAwesomeIcon icon={faBars} /></span>{items.title}
                                                                    </div>
                                                                    <div>
                                                                        <a type="button" className="btn" onClick={()=> handleDeleteSubTask(items.id)}><FontAwesomeIcon icon={faTrash} /></a>
                                                                    </div>
                                                              </li>
                                                            </ul>

                                                        </div>
                                                    </div>
                                                ))}
                                                </div>
                                            ): (
                                                <div>
                                                    <span className="no-task">
                                                        <p>Alt görev ekleyebilirsiniz.</p>
                                                    </span>
                                                </div>
                                            )}
                                            <div>
                                                <form onSubmit={handleCreateSubTask}>
                                                    <div className="mb-3">
                                                        <input type="text" className="form-control" id="subtask" aria-describedby="altgorev" placeholder="Görev başlığı" name="title" value={subTaskData.title} onChange={(e)=> setSubTaskData({...subTaskData, title:e.target.value})} />
                                                    </div>
                                                    <div className="mb-3">
                                                        <button type="submit" className="btn sub-task-create-button">Ekle</button>
                                                    </div>
                                                </form>
                                            </div>
                                        </div>
                               
                                </Col>
                                <Col xs={12} md={6} lg={6}>
                                <h6 className="card-title"><FontAwesomeIcon icon={faDiagramNext} />Proje Ekibi</h6>
                                    <div className="detail-down-cards-card card mt-2">
                                        <div className="card-body">
                                            <ActivitiesComponent id={selectedTaskId ? selectedTaskId : ""} ></ActivitiesComponent>
                                        </div>
                                    </div>
                                </Col>
                            </Row>
                        </div>
                    </div>
                </Modal.Body>
                <Modal.Footer>
                 
                </Modal.Footer>
             </Modal>
        </div>
    );
};

export default TaskListComponent;