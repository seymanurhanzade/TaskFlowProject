import type { AssignedTaskRequiredDTO } from "../model/AssignedModel";
import type { ListTaskItemsDTO } from "../model/ProjectModel";
import api from "./api";

export const AddUserToTask = async  (modal: AssignedTaskRequiredDTO) : Promise<AssignedTaskRequiredDTO> => {
    const response = await api.post<AssignedTaskRequiredDTO>("/AssignedTasks", modal);
    return response.data;
}

export const isUserAssignedToTask = async  (modal: AssignedTaskRequiredDTO): Promise<boolean> => {
    const response = await api.get<boolean>(`/AssignedTasks/${modal.taskItemId}/${modal.userId}`
    );
    return response.data;
};

export const getAssignedTasks = async (): Promise<ListTaskItemsDTO[]> => {
    const result = await api.get<ListTaskItemsDTO[]>("/AssignedTasks/AssignedTaskItems");
    console.log("service: ", result.data);
    return result.data;
} 