import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRightLong, faUserPlus } from "@fortawesome/free-solid-svg-icons";
import type { TaskItemDetailDTO } from "../model/TaskItemModel";
import type { ListWorkspaceMember } from "../model/WorkspaceModel";
import AddUserOnTaskModalComponent from "./AddUserOnTaskModalComponent";
import type { ProjectDetailModal } from "../model/ProjectModel";
import Row from "react-bootstrap/esm/Row";
import Col from "react-bootstrap/esm/Col";

interface AssignedMembersListProps {
    projectDetail: boolean;
    task: TaskItemDetailDTO | undefined;
    projectDetailItems: ProjectDetailModal | undefined;
    taskId: string;
    workspaceMembers: ListWorkspaceMember[] | undefined;
    isAddUserModalOpen: boolean;
    onOpenModal: () => void;
    onCloseModal: () => void;
    onAssignUser: (userId: string) => void;
    
}

function AssignedMembersListComponent({
    task,
    taskId,
    workspaceMembers,
    isAddUserModalOpen,
    onOpenModal,
    onCloseModal,
    onAssignUser,
    projectDetail = false,
    projectDetailItems
}: AssignedMembersListProps) {
    return (
        <div>
            {projectDetail ? (
            <div className="assigned-members-list">
                {projectDetailItems && projectDetailItems.taskItemList.length>0  && projectDetailItems.taskItemList
                .filter(item=> item.assignedUsersList && item.assignedUsersList.length> 0).length > 0 ? (
                projectDetailItems.taskItemList
                .filter(item=> item.assignedUsersList && item.assignedUsersList.length> 0)
                .map((users) => 
                    <div className="user-assigned-detail mt-1 align-items-center" key={users.id}> 
                        <Row className="w-100">
                            <Col sm={12} md={4} lg={4}>
                                <div>
                                    {users.assignedUsersList.map((user)=> (
                                        <div className=" mt-1 d-flex align-items-center" key={user.userId}>
                                            <div className="task-detail-user-avatar">
                                                {user.avatarUrl ? (
                                                    <div className="avatar-detail">
                                                        <div className="avatar">
                                                            <img
                                                                src={user.avatarUrl}
                                                                alt="Üye avatarı"
                                                            />
                                                        </div>
                                                    </div>
                                                ) : (
                                                <div className="avatar-null">
                                                    <div className="avatar-detail">
                                                        <span className="avatar theme-primary">
                                                            {user.userName.charAt(0)}
                                                        </span>
                                                    </div>
                                                </div>
                                                )}
                                            </div>
                                            <div className="user-assigned-name ms-1">
                                            {user.userName}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </Col>
                            <Col sm={12} md={4} lg={4}>
                                <div className="task-name-on-team-icon">
                                    <FontAwesomeIcon icon={faArrowRightLong} />
                                </div>
                            </Col>
                            <Col sm={12} md={4} lg={4}>
                                <div className="task-name-on-team">
                                    {users.title}
                                </div>
                            </Col>
                        </Row>

                    </div>)

                ): (
                    <p className="no-task">
                        Henüz bir atama yok.
                    </p>
                )
                }
            </div>
            ):(
            <div className="assigned-members-list">
                {task?.assignedUsersList?.length ? (
                    task.assignedUsersList.map((user) => (
                        <div>
                            {task.createdByUserId=== user.userId ? (
                            <div className="user-assigned-detail mt-1 d-flex align-items-center"
                            key={user.userId}>
                                <div className="task-detail-user-avatar">
                                    {user.avatarUrl ? (
                                        <div className="avatar-detail">
                                            <div className="avatar">
                                                <img
                                                    src={user.avatarUrl}
                                                    alt="Üye avatarı"
                                                />
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="avatar-null">
                                            <div className="avatar-detail">
                                                <span className="avatar theme-primary">
                                                    {user.userName.charAt(0)}
                                                </span>
                                            </div>
                                        </div>
                                    )}
                                </div>
                                <div className="user-assigned-name">
                                  {user.userName} {user.surName}
                                </div>
                            
                                <span style={{color: "#9f9f9f", marginLeft:3}}>(Oluşturan)</span>
                            </div>
                            ):(
                            <div className="user-assigned-detail mt-1 d-flex align-items-center"
                            key={user.userId}>
                                <div className="task-detail-user-avatar">
                                    {user.avatarUrl ? (
                                        <div className="avatar-detail">
                                            <div className="avatar">
                                                <img
                                                    src={user.avatarUrl}
                                                    alt="Üye avatarı"
                                                />
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="avatar-null">
                                            <div className="avatar-detail">
                                                <span className="avatar theme-primary">
                                                    {user.userName.charAt(0)}
                                                </span>
                                            </div>
                                        </div>
                                    )}
                                </div>
                                <div className="user-assigned-name">
                                  {user.userName} {user.surName}
                                </div>
                            </div>
                            ) }
                            
                        </div>
                      
                    
                    ))
                    ) : (
                        <p className="no-task">
                            Göreve henüz üye atanmamış.
                        </p>
                )}
            </div>
            )}
            
            
            {projectDetail? "":  <button
                type="button"
                className="btn btn-secondary mt-2"
                onClick={onOpenModal}
            >
                <FontAwesomeIcon icon={faUserPlus} />
            </button>}
           

            <AddUserOnTaskModalComponent
                isOpen={isAddUserModalOpen}
                taskItemId={taskId}
                workspaceMembers={workspaceMembers}
                onClose={onCloseModal}
                onAddUser={onAssignUser}
            />
        </div>
    );
}

export default AssignedMembersListComponent;