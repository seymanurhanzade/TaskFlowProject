import type { ListActivityLogDTO } from "../model/ActivityModel"
import api from "./api"

export const getActivities = async (id: string): Promise<ListActivityLogDTO[]> => {
    const response = await api.get<ListActivityLogDTO[]>(`Activity/Activities/${id}`)
    return response.data
}