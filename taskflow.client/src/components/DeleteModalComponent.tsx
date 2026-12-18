import { Modal } from "react-bootstrap";

interface DeleleModalComponentPromp {
    deleteSubmit : () => void,
    setIsModalOpen : boolean,
    onClose: () => void,
    description: string
}
function DeleteModalComponent({deleteSubmit, setIsModalOpen, onClose, description}:DeleleModalComponentPromp) {
     const handleDelete = () => {
        deleteSubmit();
    };
    return (
    <>
        <Modal
            show={setIsModalOpen}
            onHide={onClose}
            centered>
            <Modal.Header closeButton>
            </Modal.Header>
            {/* <form onSubmit={deleteSubmit} > */}
                <Modal.Body>
                    <div className="mb-3">
                    {description}
                    </div>

                </Modal.Body>

                <Modal.Footer>
                    <button type="button" className="btn btn-secondary" onClick={onClose}>
                        İptal
                    </button>

                    <button type="submit" onClick={handleDelete} className="btn btn-danger">Sil</button>
                </Modal.Footer>
            {/* </form> */}
        </Modal>
    </>
)}

export default DeleteModalComponent;