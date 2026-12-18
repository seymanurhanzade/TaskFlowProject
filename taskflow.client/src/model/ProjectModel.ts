export interface ProjectModel {
    id: '',
    workspaceId: '',
    title: string,
    description: string,
    color: string,
    status: string,
    createdAt: Date,
    UpdatedAt?: Date,
    ArchivedAt?: Date
}
export interface CreateProjectModel {
    title: string,
    description: string,
    color: string,
}
export interface ListSubTasksDTO {
    id: string;
    title: string;
    isCompleted: boolean;
    position: number;
    createdAt: string;
    completedAt: string | null;
}
export interface ListAssignedUsersDTO {
    userId: string,
    userName: string,
    surName: string,
    avatarUrl: string
}
export interface ListTaskItemsDTO {
    id: '',
    title: string,
    description: string,
    projectId?: string,
    projectName?: string,
    position: number,
    priority: number,
    status: number,
    assignedToUserId?: '',
    dueDate: Date,
    scheduledStartAt: Date,
    scheduledEndAt: Date,
    estimatedDuration: Date,
    createdAt: Date,
    completedAt?: Date,
    subItemsList: ListSubTasksDTO[];
    assignedUsersList: ListAssignedUsersDTO[];
}
export interface ProjectDetailModal {
    id: '',
    workspaceId: '',
    title: string,
    description: string,
    color: string,
    status: number,
    createdAt: Date,
    UpdatedAt?: Date,
    ArchivedAt?: Date,
    taskItemList : ListTaskItemsDTO[]
}
export interface UpdateProjectModel {
    title?: string,
    description?: string,
    color?: string,
}
