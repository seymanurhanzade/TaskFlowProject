import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faEllipsisVertical,
    faTrash,
    faPen,
} from "@fortawesome/free-solid-svg-icons";
import { Dropdown, DropdownToggle } from "react-bootstrap";


interface DeleteandEditButtonsComponentProps {
    onUpdate: () => void;
    onDelete: () => void;
}
function DeleteandEditButtonsComponent({onDelete, onUpdate}: DeleteandEditButtonsComponentProps) {

  return (
     <>
       <Dropdown onClick={(e)=> e.stopPropagation()}>
           <DropdownToggle variant="success" id="dropdown-basic-start">
               <FontAwesomeIcon icon={faEllipsisVertical} />
           </DropdownToggle>

               <Dropdown.Menu>
                  <Dropdown.Item
                    as="button"
                    type="button"
                    className="delete-icon"
                    onClick={(e) => {
                        e.stopPropagation();
                        onDelete();
                    }}
                >
                    <FontAwesomeIcon icon={faTrash} />
                </Dropdown.Item>

                <Dropdown.Item
                    as="button"
                    type="button"
                    className="update-icon"
                    onClick={(e) => {
                        e.stopPropagation();
                        onUpdate();
                    }}>
                    <FontAwesomeIcon icon={faPen} />
                </Dropdown.Item>
           </Dropdown.Menu>
       </Dropdown>
     </>
  );
}

export default DeleteandEditButtonsComponent;