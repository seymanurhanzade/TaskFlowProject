import type { ListWorkspaceMember } from "../model/WorkspaceModel";
import api from "./api"

export const getWorkspaceMembers = async (): Promise<ListWorkspaceMember[]>=> {
    const response = await api.get<ListWorkspaceMember[]>(`Workspace/get-members`);
    console.log(response.data)
    return response.data;
}

export const addMember = async (id:string) => {
    console.log(id);
    const response = await api.post(`Workspace/add-member/${id}`);
    return response;
}

export const deleteMember = async (id:string) => {
    const response = await api.delete(`Workspace/delete-member/${id}`)
    return response;
}
