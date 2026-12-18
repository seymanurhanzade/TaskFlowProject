
import Modal from "react-bootstrap/Modal";
import { Row, Col } from "react-bootstrap";
import IsAssignedUserComponent from "./IsAssignedUserComponent";
import type { ListWorkspaceMember } from "../model/WorkspaceModel";


interface AddUserOnTaskModalComponentProps {
    isOpen: boolean;
    onClose: () => void;
    workspaceMembers: ListWorkspaceMember[] | undefined;
    taskItemId: string;
    onAddUser: (userId: string) => void;
}

function AddUserOnTaskModalComponent({
    isOpen,
    onClose,
    workspaceMembers,
    taskItemId,
    onAddUser
}: AddUserOnTaskModalComponentProps) {

    return (
        <Modal
            show={isOpen}
            onHide={onClose}
            size="lg"
            centered
        >
            <Modal.Header closeButton>
                <Modal.Title>Göreve Üye Ata</Modal.Title>
            </Modal.Header>

            <Modal.Body>
                {workspaceMembers && workspaceMembers.length > 0 ? (
                    workspaceMembers.map((items) => (
                        <div className="member-items" key={items.userId}>
                            <div className="member-items-detail">
                                <Row>
                                    <Col xs={12} md={6} xl={1}>
                                        <div className="user-avatar">
                                            {items.listMemberUsers.avatarUrl ? (
                                                <div className="avatar-detail">
                                                    <div className="avatar">
                                                        <img
                                                            src={items.listMemberUsers.avatarUrl}
                                                            alt="Üye avatarı"
                                                        />
                                                    </div>
                                                </div>
                                            ) : (
                                                <div className="avatar-null">
                                                    <div className="avatar-detail">
                                                        <span className="avatar theme-primary">
                                                            {items.listMemberUsers.userName.charAt(0)}
                                                        </span>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    </Col>

                                    <Col xs={12} md={6} xl={3}>
                                        {items.listMemberUsers.userName}{" "}
                                        {items.listMemberUsers.surname}
                                    </Col>

                                    <Col xs={12} md={6} xl={6}>
                                        {items.listMemberUsers.email}
                                    </Col>

                                    <Col>
                                        <IsAssignedUserComponent
                                            taskItemId={taskItemId}
                                            userId={items.userId}
                                            onAddUser={onAddUser}
                                        />
                                    </Col>
                                </Row>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="member-items">
                        <div className="member-items-detail">
                            <Row>
                                <Col>
                                    <div style={{ color: "#636363" }}>
                                        Üye bulunamadı.
                                    </div>
                                </Col>
                            </Row>
                        </div>
                    </div>
                )}
            </Modal.Body>

            <Modal.Footer>
                <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={onClose}
                >
                    Kapat
                </button>
            </Modal.Footer>
        </Modal>
    );
}

export default AddUserOnTaskModalComponent;
