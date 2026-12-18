import { useQuery } from "@tanstack/react-query"
import { getActivities } from "../services/ActivityService"

export const useActivity = (id:string) => {
    return useQuery({
        queryKey: ["Activities", id],
        queryFn: ()=> getActivities(id),
        enabled: !!id
    })
}