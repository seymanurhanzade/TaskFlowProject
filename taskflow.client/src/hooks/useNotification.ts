// export const useTasks = () => {

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getNotification, sendNotification } from "../services/NotificationService";

export const useNotification = () => {
    return useQuery({
        queryKey: ["Notifications"],
        queryFn: getNotification
    });
};

export const sendNotificationMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: sendNotification,

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey:["Notifications"]
            })
        }
    })
}