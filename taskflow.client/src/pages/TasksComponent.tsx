import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {faPlus} from "@fortawesome/free-solid-svg-icons";

import "../style/Tasks.css";
import { useTasks, useDeleteTask, useCreateTask, useUpdateTask } from "../hooks/useTasks";
import React, { useState } from "react";
import type { TaskRequiredDTO, TaskRequiredUpdateDTO } from "../model/TaskItemModel";
import TaskListComponent from "../components/TaskListComponent";
import UpdateTaskModalComponent from "../components/UpdateTaskModalComponent";
import CreateTaskModalComponent from "../components/CreateTaskModalComponent";
import { Col, Row } from "react-bootstrap";
import DeleteModalComponent from "../components/DeleteModalComponent";
import { useWorkspaceMembers } from "../hooks/useWorkspace";
import type { AssignedTaskRequiredDTO } from "../model/AssignedModel";
import { useAddUser } from "../hooks/useAssignTask";
import toast, { Toaster } from "react-hot-toast";
import AddUserOnTaskModalComponent from "../components/AddUserOnTaskModalComponent";
import { motion } from "framer-motion";

function TasksComponent() {
    const {
        data: tasks,
        isLoading,
        isError,
        error
    } = useTasks();

    const{ 
        data: workspaceMembers
    }= useWorkspaceMembers();
  

    const [selectTaskId, setSelectTaskId] = useState("");
    const [selectTaskData, setSelectTaskData] = useState<TaskRequiredUpdateDTO | undefined>();
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [isAddUserModalOpen, setIsAddUserModalOpen] = useState(false);
    const [selectedStatus, setSelectedStatus] = useState<number>(0);
    const [selectedPriority, setSelectedPriority] = useState<number>(0);

    const createProjectMutation = useCreateTask();
    const createTaskSubmit = (data: TaskRequiredDTO) => {
        createProjectMutation.mutate(data, { onSuccess: () => {setIsCreateModalOpen(false); toast.success('Görevin eklendi!')},onError:(error)=> {console.log("error", error)} })
    }

    const deleteTaskMutation = useDeleteTask();
    const deleteHandle = () => {
        deleteTaskMutation.mutate(selectTaskId, {onSuccess:()=> {
            setIsDeleteModalOpen(false);  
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
    }});
    }
    const handleFindDataforUpdate= (taskId: string)=> {
        const selectedData= tasks?.find(t=> t.id=== taskId);
        setSelectTaskData({
            title:selectedData?.title,
            description:selectedData?.description,
            dueDate:selectedData?.dueDate,
            scheduledStartAt:selectedData?.scheduledStartAt,
            scheduledEndAt:selectedData?.scheduledEndAt
        })
    }
    const updateTaskMutation = useUpdateTask();
    const updateTaskSubmit = (updateData: TaskRequiredUpdateDTO) => {
        updateTaskMutation.mutate({
            id: selectTaskId,
            model: updateData
        },{onSuccess: () => {setIsUpdateModalOpen(false); toast.success('Görev güncellendi!')}, onError:()=>{toast.error("Bir hata oluştur. Daha sonra tekrar deneyin.")}});
    };

    const useAddUserOnTaskMutation = useAddUser()
    const handleAddUser = (data: AssignedTaskRequiredDTO) => {
        useAddUserOnTaskMutation.mutate({
            userId: data.userId,
            taskItemId: selectTaskId
        }, {onSuccess:()=> toast.success('Göreve üye atandı!'),});        
    }
 
    if (isLoading) {
        return <div>Loading...</div>;
    }

    if (isError) {
        return <div>Error: {error.message}</div>;
    }

    const listByStatus= (e : React.ChangeEvent<HTMLSelectElement>) => {
        setSelectedStatus(Number(e.target.value));
    }
    const handleChangeStatus = (taskId: string , status: number) => {
        if(status > 0) {
            updateTaskMutation.mutate({id : taskId, model: {status}}, { onError: () => alert("Durum güncellenirken bir hata oluştu!")})
        }
    }
    const listByPriority = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setSelectedPriority(Number(e.target.value))
    }
    const handleChangePriority = (taskId: string , priority: number) => {
        updateTaskMutation.mutate({id : taskId, model: {priority}}, { onError: () => alert("Öncelik güncellenirken bir hata oluştu!")})
    }
    const filteredTasks = tasks?.filter(task => {
        const matchesStatus = selectedStatus ===0 || task.status === selectedStatus;
        const matchesPriority = selectedPriority === 0 || task.priority === selectedPriority;

        return matchesStatus && matchesPriority;
    })
    
    return (
        <motion.div className="tasks-page" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
        <Toaster  
            position="top-right"
            reverseOrder={true}
        />

            <div className="tasks-header">
                <div>
                    <h1>Görevlerim</h1>
                    <p>
                        Tüm görevlerini buradan yönetebilirsin.
                    </p>
                </div>

                <button className="tasks-add-btn" onClick={() => setIsCreateModalOpen(true)}>
                    <FontAwesomeIcon icon={faPlus} />
                    Yeni Görev
                </button>

                
            </div>
            
            <div className="tasks-toolbar">
                <select className="task-filter" value={selectedStatus} onChange={listByStatus} >
                    <option value={0}>Tüm Durumlar</option>
                    <option value={1}>Planlandı</option>
                    <option value={2}>Devam Ediyor</option>
                    <option value={3}>Tamamlandı</option>
                </select>


                <select className="task-filter" value={selectedPriority} onChange={listByPriority} >
                    <option value={0}>Tüm Öncelikler</option>
                    <option value={1}>Düşük</option>
                    <option value={2}>Orta</option>
                    <option value={3}>Yüksek</option>
                    <option value={4}>Acil</option>
                </select>

            </div>


            <div className="tasks-card">
                <Row className="tasks-table-header task-name-column align-items-center row-task-table-title g-0">
                    <Col xs={1} className="checkbox">
                        <input type="checkbox" aria-label="Tüm görevleri seç" />
                    </Col>
                    <Col><span>Görev</span></Col>
                    <Col><span>Proje</span></Col>
                    <Col><span>Öncelik</span></Col>
                    <Col><span>Durum</span></Col>
                    <Col><span>Bitiş Tarihi</span></Col>
                    
                    <Col xs={1}></Col>
                </Row>
                <TaskListComponent
                    tasks={tasks && tasks.length > 0 ? filteredTasks && filteredTasks.length> 0 ? filteredTasks : null : null}
                    onChangePriority={handleChangePriority}
                    onChangeStatus={handleChangeStatus}
                    onDelete={(taskId)=> { setSelectTaskId(taskId); setIsDeleteModalOpen(true)}} 
                    onUpdate={(taskId) => { setSelectTaskId(taskId); setIsUpdateModalOpen(true); handleFindDataforUpdate(taskId)}}
                    taskcomponent= {true}
                    >
                </TaskListComponent>
               
            </div>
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
                tasks= {selectTaskData? selectTaskData: undefined}
                >
            </UpdateTaskModalComponent>

            <DeleteModalComponent
                setIsModalOpen={isDeleteModalOpen}
                deleteSubmit={()=> deleteHandle()}
                onClose= {()=> setIsDeleteModalOpen(false)}
                description= "Görevi silmek istediğinize emin misiniz?"
              ></DeleteModalComponent>

            <AddUserOnTaskModalComponent
                isOpen= {isAddUserModalOpen}
                taskItemId= {selectTaskId}
                workspaceMembers= {workspaceMembers && workspaceMembers.length >0 ? workspaceMembers : undefined}
                onClose= {() => setIsAddUserModalOpen(false)}
                onAddUser= {(userId) =>
                    handleAddUser({
                        userId,
                        taskItemId: selectTaskId
                    })}
                >
            </AddUserOnTaskModalComponent>
        </motion.div>
    );
}

export default TasksComponent;

