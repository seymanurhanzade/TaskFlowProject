import "../style/ProjectDetail.css";
import { useSelectedProject } from "../hooks/useProject";
import { useParams } from "react-router-dom";
import { Col, Row, Spinner} from "react-bootstrap";
import { useState} from "react";
import { useCreateTask, useDeleteTask, useUpdateTask } from "../hooks/useTasks";
import type { TaskRequiredDTO, TaskRequiredUpdateDTO } from "../model/TaskItemModel";
import CreateTaskModalComponent from "../components/CreateTaskModalComponent";
import TaskListComponent from "../components/TaskListComponent";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleCheck } from "@fortawesome/free-solid-svg-icons";
import UpdateTaskModalComponent from "../components/UpdateTaskModalComponent";
import DoughnutChart from "../components/DoughnutChart";
import AssignedMembersListComponent from "../components/AssignedMembersListComponent";
import { useAddUser } from "../hooks/useAssignTask";
import type { AssignedTaskRequiredDTO } from "../model/AssignedModel";
import toast, { Toaster } from "react-hot-toast";
import { useWorkspaceMembers } from "../hooks/useWorkspace";
import UpdateProjectModalComponent from "../components/UpdateProjectModalComponent";
import ActivitiesComponent from "../components/ActivitiesComponent";
import { motion } from "framer-motion";


const ProjectDetailComponent = () => {
    const params = useParams();
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [selectTaskId, setSelectTaskId] = useState("");
    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
     const [isUpdateProjectModalOpen, setIsUpdateProjectModalOpen] = useState(false);
     const [selectTaskData, setSelectTaskData] = useState<TaskRequiredUpdateDTO | undefined>();
    const [allShowTasks, setAllShowTasks] = useState(false);
    const [isAddUserModalOpen, setIsAddUserModalOpen] = useState(false);
    
    const {
    data: selectedProject,
    isLoading: projectLoading,
    isError: projectError} = useSelectedProject(params.id ?? "null");

    const{ 
        data: workspaceMembers
    }= useWorkspaceMembers();

    
    if(projectLoading) {
        <Spinner animation="border" role="status">
            <span className="visually-hidden">Loading...</span>
        </Spinner>
    }
    if(projectError ) {
        <div>Bir hata oluştu...</div>
    }

    const mutationCreateTask = useCreateTask();

    const createTaskSubmit = (data:TaskRequiredDTO) => {
        mutationCreateTask.mutate({
        title: data.title,
        description: data.description,
        priority: data.priority,
        status: data.status,
        dueDate: new Date(data.dueDate),
        scheduledStartAt: new Date(data.scheduledStartAt),
        scheduledEndAt: new Date(data.scheduledEndAt),
        projectId: String(params.id)
        
        }, { onSuccess: () => {setIsCreateModalOpen(false), toast.success('Görevin eklendi!')},onError:(error)=> {console.log("error", error)} })
    }

    const deleteTaskMutation = useDeleteTask();
    const deleteHandle = (id: string) => {
        deleteTaskMutation.mutate(id, {onSuccess: ()=>  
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
            }), onError:()=> {toast.error("This didn't work.")}
        });
    }
     const handleFindDataforUpdate= (taskId: string)=> {
        const selectedData= selectedProject?.taskItemList?.find(t=> t.id=== taskId);
        setSelectTaskData({
            title:selectedData?.title,
            description:selectedData?.description,
            dueDate:selectedData?.dueDate,
            scheduledStartAt:selectedData?.scheduledStartAt,
            scheduledEndAt:selectedData?.scheduledEndAt
        })
    }
    const updateTaskMutation = useUpdateTask();
        const updateTaskSubmit = (data:TaskRequiredUpdateDTO)  => {
       
        updateTaskMutation.mutate({
            id: selectTaskId,
            model: data
        },
        {
            onSuccess: () => {
                setIsUpdateModalOpen(false);
                toast.success('Güncelleme başarılı!')
            }
        });
    };
    const useAddUserOnTaskMutation = useAddUser()
    const handleAddUser = (data: AssignedTaskRequiredDTO) => {
        useAddUserOnTaskMutation.mutate({
            userId: data.userId,
            taskItemId: selectTaskId
        }, {onSuccess:()=> toast.success('Göreve üye atandı!'),});        
    }
    const handleChangeStatus = (taskId: string , status: number) => {
        console.log("statusverileri, ", status)
        if(status > 0) {
            updateTaskMutation.mutate({id : taskId, model: {status}}, {onError: () => alert("Durum güncellenirken bir hata oluştu!")})
        }
    }

    const handleChangePriority = (taskId: string , priority: number) => {
        updateTaskMutation.mutate({id : taskId, model: {priority}}, { onError: () => alert("Öncelik güncellenirken bir hata oluştu!")})
    }

      return (
        <motion.div className="project-detail"  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
         <Toaster  
            position="top-right"
            reverseOrder={true}
        />
            {selectedProject?  (
            
                <div>
               
                <div>
            
                <div className="project-header">
                    <div className="project-header-left">

                        <div className="project-title-area">

                        <div className="breadcrumb">
                            Projeler
                            <span>/</span>
                            {selectedProject.title}
                        </div>

                        <h1>{selectedProject.title}</h1>

                        <p>
                            {selectedProject.description}
                        </p>
                        </div>

                    </div>


                    <div className="project-header-actions">

                        <button className="btn-primary" onClick= {()=> setIsCreateModalOpen(true)}>
                        + Görev Ekle
                        </button>

                        <button className="more-button" onClick={()=> setIsUpdateProjectModalOpen(true)}>
                        ⋮
                        </button>
                    </div>
                </div>
                    <div className="project-content">
                    
                        <main className="project-main">
                                 <div> 
                                    <div className="tab-icerik mt-3">
                                        <div className="tasks-card">
                                            <div className="task-card-status-style">
                                                <div className="div-tamamlandi mb-2"><FontAwesomeIcon icon={faCircleCheck} />TAMAMLANDI</div>
                                                
                                                <TaskListComponent
                                                tasks={selectedProject.taskItemList && selectedProject.taskItemList.length>0 ? selectedProject.taskItemList.filter(task => task.status===3).slice(0,3) : null}
                                                onChangePriority={handleChangePriority}
                                                onChangeStatus={handleChangeStatus}
                                                onDelete={deleteHandle}
                                                onUpdate={(taskId) => { setSelectTaskId(taskId); setIsUpdateModalOpen(true);handleFindDataforUpdate(taskId)}}
                                                taskcomponent= {false}
                                                >
                                            </TaskListComponent>
                                            {selectedProject?.taskItemList && selectedProject.taskItemList.filter(task => task.status===3).length > 3 && (
                                                <button
                                                    type="button"
                                                    className="btn btn-link p-0"
                                                    onClick={() => setAllShowTasks(prev => !prev)}
                                                >
                                                    {allShowTasks
                                                        ? "Daha az göster"
                                                        : "+ Daha fazla göster"}
                                                </button>
                                            )}
                                            </div>

                                             <div className="task-card-status-style">
                                                <div className="div-devam-ediyor mb-2"><FontAwesomeIcon icon={faCircleCheck} />Devam Ediyor</div>
                                                
                                                <TaskListComponent
                                                tasks={selectedProject.taskItemList && selectedProject.taskItemList.length>0 ? selectedProject.taskItemList.filter(task => task.status===2).slice(0,3) : null}
                                                onChangePriority={handleChangePriority}
                                                onChangeStatus={handleChangeStatus}
                                                onDelete={deleteHandle}
                                                onUpdate={(taskId) => { setSelectTaskId(taskId); setIsUpdateModalOpen(true); handleFindDataforUpdate(taskId) }}
                                                taskcomponent= {false}
                                                >
                                            </TaskListComponent>
                                            {selectedProject.taskItemList && selectedProject.taskItemList.filter(task => task.status===2).length > 3 && (
                                                <button
                                                    type="button"
                                                    className="btn btn-link p-0"
                                                    onClick={() => setAllShowTasks(prev => !prev)}
                                                >
                                                    {allShowTasks
                                                        ? "Daha az göster"
                                                        : "+ Daha fazla göster"}
                                                </button>
                                            )}
                                            </div>
                                            <div className="task-card-status-style">
                                                <div className="div-planlandi mb-2"><FontAwesomeIcon icon={faCircleCheck} />Planlandı</div>
                                                
                                            <TaskListComponent
                                                tasks={selectedProject.taskItemList && selectedProject.taskItemList.length>0 ? selectedProject.taskItemList.filter(task => task.status===1).slice(0,3) : null}
                                                onChangePriority={handleChangePriority}
                                                onChangeStatus={handleChangeStatus}
                                                onDelete={deleteHandle}
                                                onUpdate={(taskId) => { setSelectTaskId(taskId); setIsUpdateModalOpen(true); handleFindDataforUpdate(taskId) }}
                                                taskcomponent= {false}
                                                >
                                            </TaskListComponent>
                                            {selectedProject.taskItemList && selectedProject.taskItemList.filter(task => task.status===1).length > 3 && (
                                                <button
                                                    type="button"
                                                    className="btn btn-link daha-fazla-goster p-0"
                                                    onClick={() => setAllShowTasks(prev => !prev)}
                                                >
                                                    {allShowTasks
                                                        ? "Daha az göster"
                                                        : "+ Daha fazla göster"}
                                                </button>
                                            )}
                                            </div>
                                        </div>
                                    
                                    </div>
                             </div>
                        </main>
                    </div>


                    <div className="task-cards-list detail-down-cards mt-4">
                    <Row>
                        <Col><DoughnutChart></DoughnutChart></Col>
                        <Col>
                            <div className="detail-down-cards-card card">
                                <div className="card-body">
                                <h5 className="card-title">Proje Ekibi</h5>
                                
                                   <AssignedMembersListComponent 
                                   task={undefined} 
                                   onAssignUser={(userId) =>
                                        handleAddUser({
                                            userId,
                                            taskItemId: selectTaskId
                                        })} 
                                   isAddUserModalOpen={isAddUserModalOpen}
                                   taskId={selectTaskId}
                                   workspaceMembers={workspaceMembers && workspaceMembers.length >0 ? workspaceMembers : undefined}  
                                   onCloseModal={()=> setIsAddUserModalOpen(false)}
                                   onOpenModal={()=> setIsAddUserModalOpen(true)}
                                   projectDetail={true}
                                   projectDetailItems={selectedProject}
                                     />
                                </div>
                            </div>
                        </Col>
                        <Col>
                            <div className="detail-down-cards-card card">
                                <div className="card-body">
                                <h5 className="card-title">Aktiviteler</h5>
                                <ActivitiesComponent id={params ? params.id: undefined} ></ActivitiesComponent>
                               
                                </div>
                            </div>
                        </Col>
                    </Row>
                    </div>
                    
                </div>                                    
                </div>
            ): (
            <div>
                <div>
                <p>Proje yüklenirken bir sorun oldu, lütfen tekrar deneyin</p>
                </div>
            
            
            </div>)}
                
        <CreateTaskModalComponent
                isModalOpen= {isCreateModalOpen}
                onClose= {() => setIsCreateModalOpen(false)}
                handleSubmit = {createTaskSubmit}
                selectedDateDatas= {null}
                >
         </CreateTaskModalComponent>
         <UpdateTaskModalComponent
                isModalOpen= {isUpdateModalOpen}
                onClose= {() => setIsUpdateModalOpen(false)}
                handleSubmit = {updateTaskSubmit}
                tasks={selectTaskData? selectTaskData : undefined}
                >
         </UpdateTaskModalComponent>
          <UpdateProjectModalComponent
                isModalOpen= {isUpdateProjectModalOpen}
                onClose= {() => setIsUpdateModalOpen(false)}
                handleSubmit = {updateTaskSubmit}
                >
         </UpdateProjectModalComponent>

        </motion.div>
      );
};

export default ProjectDetailComponent;