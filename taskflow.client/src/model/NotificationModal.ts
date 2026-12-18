export interface NotificationRequiredDTO {
    type: string;
    userTag: string;
    relatedEntityType: number;
    stogeKey: string;
    isRead: boolean;
    
}
export interface ListNotificationDTO {
    id:string;
    type: string;
    title: string;
    userTag: string;
    relatedEntityType: number;
    stogeKey: string;
    isRead: boolean;
}