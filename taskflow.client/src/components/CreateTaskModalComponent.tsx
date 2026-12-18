import { useEffect, useState } from "react";
import Modal from "react-bootstrap/Modal";
import type React from "react";
import type { TaskRequiredDTO } from "../model/TaskItemModel";

interface CreateTaskModalComponentProps {
    isModalOpen: boolean;
    onClose: () => void;
    // projectId?: string;
    handleSubmit: (data: TaskRequiredDTO) => void;
    selectedDateDatas: {start: Date, end: Date} | null;
}

function CreateTaskModalComponent({
    isModalOpen,
    onClose,
    // projectId,
    handleSubmit,
    selectedDateDatas
}: CreateTaskModalComponentProps) {

    const [data, setData] = useState<TaskRequiredDTO>({
        title: "",
        description: "",
        status: Number(),
        priority: Number(),
        dueDate: new Date(),
        scheduledStartAt:  new Date(),
        scheduledEndAt:  new Date(),
        completedAt: ""
    })
    const formatToDateTimeLocal = (date: Date): string => {
        const tzOffset = date.getTimezoneOffset() * 60000; 
        const localISOTime = new Date(date.getTime() - tzOffset).toISOString().slice(0, 16);
    return localISOTime;
};
      useEffect(() => {
        if (isModalOpen) {
            
            // let startStr = "";
            // let endStr = "";

            if (selectedDateDatas) {
                console.log("modal: ",selectedDateDatas.start,selectedDateDatas.end, selectedDateDatas)
                const start = new Date(selectedDateDatas.start);
                console.log("start: ", start.getHours(), " //// ", start.getMinutes())
                // Eğer doğrudan ay görünümünden tıklandıysa gelen saat 00:00'dır, mesai saatine çekelim
                if (start.getHours() === 0 && start.getMinutes() === 0) {
                    start.setHours(9, 0, 0);
                }

                const end = new Date(selectedDateDatas.end);
                // Bitiş saati başlangıçla aynı veya gece yarısı kalmışsa 1 saat sonrasını ata
                if (end.getHours() === 0 && end.getMinutes() === 0) {
                    end.setHours(9,0,0);
                }

                // startStr = formatToDateTimeLocal(start);
                // endStr = formatToDateTimeLocal(end);
            }
 
            // State'i sıfırlayıp takvimden gelen varsayılan değerleri atıyoruz
            setData({
                title: "",
                description: "",
                status: 0,
                priority: 0,
                dueDate: selectedDateDatas && selectedDateDatas.end ? new Date(selectedDateDatas.end) : new Date(), 
                scheduledStartAt: selectedDateDatas && selectedDateDatas.start ? new Date(selectedDateDatas.start) : new Date(), 
                scheduledEndAt: selectedDateDatas && selectedDateDatas.end ? new Date(selectedDateDatas.end) : new Date(), 
                completedAt: ""
            });
           console.log("sss", data.dueDate);
        }
    }, [isModalOpen, selectedDateDatas]);
    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;

        setData(prev => ({
        ...prev,
        [name]: ["dueDate", "scheduledStartAt", "scheduledEndAt"].includes(name)
            ? value ? new Date(value) : null
            : ["status", "priority"].includes(name)
                ? Number(value) : value
    }));
    };

    const submitForm = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        handleSubmit(data);
    };
    
    return (
        <Modal show={isModalOpen} onHide={onClose} centered>
            <Modal.Header closeButton>
                <Modal.Title>Yeni Görev</Modal.Title>
            </Modal.Header>

            <Modal.Body>
                <form onSubmit={submitForm}>
                    <div className="mb-3">
                        <label className="form-label">Görev</label>
                        <input
                            type="text"
                            className="form-control"
                            name="title"
                            value={data.title}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Açıklama</label>
                        <textarea
                            className="form-control"
                            rows={3}
                            name="description"
                            value={data.description}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Teslim Tarihi</label>
                        <input
                            type="datetime-local"
                            className="form-control"
                            name="dueDate"
                            value={formatToDateTimeLocal(data.dueDate)}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Başlangıç Tarihi</label>
                        <input
                            type="datetime-local"
                            className="form-control"
                            name="scheduledStartAt"
                            value={formatToDateTimeLocal(data.scheduledStartAt)}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Bitiş Tarihi</label>
                        <input
                            type="datetime-local"
                            className="form-control"
                            name="scheduledEndAt"
                             value={formatToDateTimeLocal(data.scheduledEndAt)}
                            onChange={handleChange}
                        />
                    </div>

                    <button type="submit" className="btn btn-primary">
                        Kaydet
                    </button>
                </form>
            </Modal.Body>

            <Modal.Footer>
                <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={onClose}
                >
                    İptal
                </button>
            </Modal.Footer>
        </Modal>
    );
}

export default CreateTaskModalComponent;
