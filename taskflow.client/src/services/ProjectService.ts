import type { ProjectModel, CreateProjectModel, ProjectDetailModal, UpdateProjectModel } from "../model/ProjectModel";
import api from './api';

export const getProject = async (): Promise<ProjectModel[]> => {
    const response = await api.get<ProjectModel[]>("Project");
    console.log(response.data);
    return response.data;
}

export const createProject = async (model: CreateProjectModel): Promise<CreateProjectModel> => {

    const data = await api.post<CreateProjectModel>("Project/project-add", model);
    return data.data;
}

export const deleteProject = async (id: string): Promise<void> => {
     await api.delete<void>(`Project/${id}`);
}

export const getSelectedProject = async (id: string): Promise<ProjectDetailModal> => {
    const response = await api.get<ProjectDetailModal>(`Project/project-detail/${id}`);
    return response.data;
}
export const updateProjects = async ({id, model}: { id: string; model: UpdateProjectModel;}): Promise<UpdateProjectModel> => {
    
    const changeData: UpdateProjectModel = {};

    if (model.title?.trim()) {
        changeData.title = model.title;
    }

    if (model.description?.trim()) {
        changeData.description = model.description;
    }

    const responce = await api.patch<UpdateProjectModel>(`/Projects/${id}`, changeData);
    return responce.data;
} 