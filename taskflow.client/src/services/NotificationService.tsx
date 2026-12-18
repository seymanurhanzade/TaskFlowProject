import type { ListNotificationDTO, NotificationRequiredDTO } from '../model/NotificationModal';
import api from './api';

export const getNotification = async (): Promise<ListNotificationDTO[]> => {
    const result = await api.get<ListNotificationDTO[]>("/Notification");
    return result.data;
} 

export const sendNotification = async (model: NotificationRequiredDTO): Promise<NotificationRequiredDTO> => {

  console.log("service data2: ", model);
    const responce = await api.post<NotificationRequiredDTO>("/Notification", model);
    return responce.data;

}
