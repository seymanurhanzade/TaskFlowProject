import Modal from "react-bootstrap/esm/Modal";
import type React from "react";
import type { UpdateProjectModel } from "../model/ProjectModel";
import { useState } from "react";


interface UpdateProjectModalComponentProps{
    isModalOpen: boolean;
    onClose: () => void;
    handleSubmit : (data: UpdateProjectModel) => void;
}
function UpdateProjectModalComponent({   
    isModalOpen,
    onClose,
    handleSubmit,
}: UpdateProjectModalComponentProps) {

    const [updateData, setUpdateData] = useState<UpdateProjectModel>({
        title: "",
        description: "",
        color: ""
    })

    const handleChange = (e: React.ChangeEvent<HTMLInputElement |HTMLTextAreaElement>) => {
        const {name,value} =e.target;
        setUpdateData(prev => ({
            ...prev, [name]: value
        }))
    }

    const submitForm = (e: React.ChangeEvent<HTMLFormElement>) => {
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

export default UpdateProjectModalComponent;