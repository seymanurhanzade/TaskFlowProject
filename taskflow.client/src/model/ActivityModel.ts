export interface ListActivityLogDTO{
    Id: string,
    action: string,
    metaData: string,
    entityType: string,
    entityId: string,
    entityName: string,
    userId: string,
    workspaceId: string,
    createdAt: Date
}