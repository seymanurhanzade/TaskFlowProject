import type { ListTaskItemsDTO } from '../model/ProjectModel';
import type { TaskRequiredDTO, TaskFilterModel, TaskRequiredUpdateDTO, SubTaskRequiredDTO, TaskItemDetailDTO } from '../model/TaskItemModel';
import api from './api';

export const getTasks = async (): Promise<ListTaskItemsDTO[]> => {
    const result = await api.get<ListTaskItemsDTO[]>("/Tasks");
    return result.data;
} 

export const getFilterTasks = async (filter: TaskFilterModel): Promise<ListTaskItemsDTO[]> => {
    const result = await api.post<ListTaskItemsDTO[]>("/Tasks/filter", filter);
    return result.data;
}

export const createTasks = async (model: TaskRequiredDTO): Promise<TaskRequiredDTO> => {

  console.log("service data2: ", model);
    const responce = await api.post<TaskRequiredDTO>("/Tasks", model);
    return responce.data;
}

export const updateTasks = async ({id, model}: { id: string; model: TaskRequiredUpdateDTO;}): Promise<TaskRequiredUpdateDTO> => {
    
    console.log("service", model);
    const responce = await api.patch<TaskRequiredUpdateDTO>(`/Tasks/${id}`, model);
    return responce.data;
} 

export const deleteTask = async (id: string): Promise<void> => {
    await api.delete(`/Tasks/${id}`);
}

export const getTaskDetail= async (id:string): Promise<TaskItemDetailDTO>=> {
    const result = await api.get<TaskItemDetailDTO>(`/Tasks/task-detail/${id}`);
    return result.data;
}

export const createSubTasks = async (model: SubTaskRequiredDTO): Promise<SubTaskRequiredDTO> => {
    console.log("service data2: ", model);
    const responce = await api.post<SubTaskRequiredDTO>("/SubTaskItem", model);
    return responce.data;
}

export const deleteSubTask= async(id:string): Promise<void> => {
    await api.delete(`/SubTaskItem/${id}`);
}