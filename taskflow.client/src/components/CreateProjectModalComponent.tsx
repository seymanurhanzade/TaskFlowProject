import Modal from "react-bootstrap/esm/Modal";
import type React from "react";
import type { CreateProjectModel } from "../model/ProjectModel";
import { useState } from "react";


interface CreateProjectModalComponentPromp{
    isModalOpen: boolean;
    onClose: () => void;
    handleSubmit : (data: CreateProjectModel) => void;
}
function CreateProjectModalComponent({   
    isModalOpen,
    onClose,
    handleSubmit
}: CreateProjectModalComponentPromp) {

    const [dataProject, setDataProject] = useState<CreateProjectModel>({
        title: "",
        description: "",
        color: "#000000"
    })

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const {name,value} = e.target;

        setDataProject(prev => ({
        ...prev, [name]: value
        }))
    }
    const submitForm = (e: React.ChangeEvent<HTMLFormElement>) => {
        e.preventDefault();
        handleSubmit(dataProject);
    }
  return (

    <>
        <Modal
            show={isModalOpen}
            onHide={onClose}
            centered>
            <Modal.Header closeButton>
                <Modal.Title>Yeni Proje</Modal.Title>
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
                            value={dataProject?.title}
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
                            value={dataProject?.description}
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

export default CreateProjectModalComponent;