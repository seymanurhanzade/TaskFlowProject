import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useIsUserAssignedToTask } from "../hooks/useAssignTask";
import { faCheck } from "@fortawesome/free-solid-svg-icons";

interface IsAssignedUserComponentProps {
    taskItemId: string;
    userId: string;
    onAddUser: (userId: string) => void;
}

function IsAssignedUserComponent({ taskItemId, userId, onAddUser }: IsAssignedUserComponentProps) {
    const { data: isAssigned, isLoading } =
        useIsUserAssignedToTask({
            taskItemId,
            userId
        });

    return (
        <button
            type="button"
            className={`btn isUserBtn ${isAssigned ? "btn-success" : "btn-primary"}`}
            disabled={isLoading || isAssigned}
            onClick={() => onAddUser(userId)}
        >
            {isLoading
                ? "Kontrol ediliyor..."
                : isAssigned
                    ? <span> "EKLENDİ" <FontAwesomeIcon icon={faCheck} /></span> 
                    : "EKLE"}
        </button>
    );
}

export default IsAssignedUserComponent;