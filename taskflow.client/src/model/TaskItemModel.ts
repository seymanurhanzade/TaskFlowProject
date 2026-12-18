export interface TaskFilterModel {
    status?: number
    priority?: number,
    
}

export interface TaskRequiredDTO {
    title: string,
    description: string,
    priority: number,
    status: number,
    dueDate: Date,
    scheduledStartAt: Date,
    scheduledEndAt: Date,
    projectId?: string,
    completedAt?: string,
}

export interface TaskRequiredUpdateDTO {
    title?: string,
    description?: string,
    priority?: number,
    status?: number,
    AssignedToUserId?: string,
    dueDate?: Date,
    scheduledStartAt?: Date,
    scheduledEndAt?: Date,
}
export interface TaskItemDetailDTO {
    id: string, 
    title: string,
    description: string,
    priority: number,
    status: number,
    createdByUserId?: string,
    userName?: string,
    surname?: string,
    dueDate?: Date,
    scheduledStartAt?: Date,
    scheduledEndAt?: Date,
    createdAt?: Date,
    completedAt?: Date,
    subItemsList: ListSubTasksDTO[],
    assignedUsersList: ListAssignedUsersDTO[],
}
export interface ListSubTasksDTO {
    id:string;
    title: string,
    description: string,
    priority: number,
    status: number,
    AssignedToUserId?: string,
    dueDate?: Date,
    scheduledStartAt?: Date,
    scheduledEndAt?: Date,
}
export interface ListAssignedUsersDTO {
    userId: string,
    userName: string,
    surName: string,
    avatarUrl: string
}
export interface SubTaskRequiredDTO{
    taskItemId: string;
    title: string;
}