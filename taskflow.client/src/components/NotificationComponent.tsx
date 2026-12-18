import { useState } from "react";
import type { NotificationRequiredDTO } from "../model/NotificationModal";
import { Modal } from "react-bootstrap";
import { notificationTypeEnum } from "../model/enums/dataEnums";

interface NotificationPrompComponent {
    handleSubmit: (data: NotificationRequiredDTO) => void;
    isModal: boolean,
    onClose: () => void,
    isNotificationType: number
}
function NotificationComponent({handleSubmit, isModal, onClose, isNotificationType}: NotificationPrompComponent) {
    const [datan, setDatan] = useState<NotificationRequiredDTO>({ type: notificationTypeEnum[isNotificationType], userTag: "", relatedEntityType: 0, stogeKey: "", isRead: false });
    const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = event.target;
        setDatan((prevData) => ({
            ...prevData,
            [name]: value
        }));
    };
    const handleForm = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        handleSubmit(datan);
    }
    return (
        <Modal
            show={isModal}
            onHide={onClose}
            centered>
            <Modal.Header closeButton>
                <Modal.Title>Yeni Üye</Modal.Title>
            </Modal.Header>
                   
            <Modal.Body>      
                <div>
                <span style={{color: "#00000070"}}>Başında <b>#</b>  olmadan kullanıcı tag'ını giriniz.</span> 
                    <form onSubmit={handleForm}>
                         <div className="input-group mb-3">
                          <input type="text" className="form-control" placeholder="#AB1234" aria-label="#AB1234" name="userTag" value={datan.userTag} onChange={handleInputChange}/>
                        </div>
                        <button type="submit" className="btn btn-primary">Ekle</button>
                    </form>
                </div>
            </Modal.Body>

            <Modal.Footer>
                <button type="button" className="btn btn-secondary" onClick={onClose}>
                    İptal
                </button>
            </Modal.Footer>
                    
        </Modal>
  
  );
}

export default NotificationComponent;