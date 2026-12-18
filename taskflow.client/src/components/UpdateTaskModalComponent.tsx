import Modal from "react-bootstrap/esm/Modal";
import type { TaskRequiredUpdateDTO } from "../model/TaskItemModel";
import type React from "react";
import { useEffect, useState } from "react";


interface UpdateTaskModalComponentPromp{
    isModalOpen: boolean;
    onClose: () => void;
    handleSubmit : (data: TaskRequiredUpdateDTO) => void;
   tasks: TaskRequiredUpdateDTO| undefined;
}
function UpdateTaskModalComponent({   
    isModalOpen,
    onClose,
    handleSubmit,
    tasks
}: UpdateTaskModalComponentPromp) {
    const [updateData, setUpdateData] = useState<TaskRequiredUpdateDTO>({
        title: "",
        description: tasks?.description,
        status: Number(),
        priority: Number(),
        dueDate: new Date(),
        scheduledStartAt: new Date(),
        scheduledEndAt: new Date()
    })
    useEffect(() => {
    if (isModalOpen && tasks) {
        setUpdateData({
            title: tasks.title,
            description: tasks.description,
            status: tasks.status,
            priority: tasks.priority,
            dueDate: tasks.dueDate ? new Date(tasks.dueDate) : new Date(),
            scheduledStartAt: tasks.scheduledStartAt
                ? new Date(tasks.scheduledStartAt)
                : new Date(),
            scheduledEndAt: tasks.scheduledEndAt
                ? new Date(tasks.scheduledEndAt)
                : new Date()
        });
    }
}, [isModalOpen, tasks]);
    
      
    const formatToDateTimeLocal = (date: Date): string => {
        const tzOffset = date.getTimezoneOffset() * 60000; 
        const localISOTime = new Date(date.getTime() - tzOffset).toISOString().slice(0, 16);
        return localISOTime;
    };

    const handleChange = (e:React.ChangeEvent<HTMLInputElement|HTMLTextAreaElement>) => {
        const {name,value} = e.target;

        setUpdateData(prev => ({
            ...prev, [name]: ["dueDate", "scheduledStartAt", "scheduledEndAt"].includes(name) 
                ? value ? new Date(value): null 
                : ["status","priority"].includes(name) ? Number(value): value
        }))
    }

    const submitForm = (e:React.ChangeEvent<HTMLFormElement>) => {
        e.preventDefault();
        handleSubmit(updateData);
    }


  return (
    <>
        <Modal
            show={isModalOpen}
            onHide={onClose}
            centered>
            <Modal.Header closeButton>
                <Modal.Title>Görev Detayları</Modal.Title>
            </Modal.Header>
                   
            <Modal.Body>                          
                 <form onSubmit={submitForm} >
                    <div className="mb-3">
                        <label className="form-label">
                            Görev
                        </label>

                        <input
                            type="text"
                            className="form-control"
                            placeholder="Görev adını girin"
                            name="title"
                            value={updateData?.title}
                            onChange={handleChange}/>
                    </div>

                    <div className="mb-3">
                        <label className="form-label">
                            Açıklama
                        </label>
                        <textarea
                            className="form-control"
                            rows={3}
                            placeholder="Görev açıklaması"
                            name="description"
                            value={updateData?.description}
                            onChange={handleChange}/>
                    </div>
                    <div className="mb-3">
                        <label className="form-label">
                            Teslim Tarihi
                        </label>

                        <input
                            type="datetime-local"
                            className="form-control"
                            name="dueDate"
                            value={updateData.dueDate ? formatToDateTimeLocal(updateData.dueDate): ""}
                            onChange={handleChange}/>
                    </div>
                    <div className="mb-3">
                        <label className="form-label">
                            Başlangıç Tarihi
                        </label>

                        <input
                            type="datetime-local"
                            className="form-control"
                            name="scheduledStartAt"
                            value={updateData.scheduledStartAt ? formatToDateTimeLocal(updateData.scheduledStartAt): ""}
                            onChange={handleChange}/>
                    </div>
                    <div className="mb-3">
                        <label className="form-label">
                            Bitiş Tarihi
                        </label>
                        <input 
                            type="datetime-local" 
                            className="form-control"
                            name="scheduledEndAt"
                            value={updateData.scheduledEndAt ? formatToDateTimeLocal(updateData.scheduledEndAt): ""}
                            onChange={handleChange}/>
                    </div>
                    <button type="submit" className="btn btn-primary">
                        Kaydet
                    </button>
                </form>
            </Modal.Body>

            <Modal.Footer>
                <button type="button" className="btn btn-secondary" onClick={onClose}>
                    İptal
                </button>
            </Modal.Footer>
                    
        </Modal>
    </>
  );
}

export default UpdateTaskModalComponent;