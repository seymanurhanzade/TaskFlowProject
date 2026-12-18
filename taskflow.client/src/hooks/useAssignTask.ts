import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { AddUserToTask, getAssignedTasks, isUserAssignedToTask } from "../services/AssignedOnTasksService";
import type { AssignedTaskRequiredDTO } from "../model/AssignedModel";

export const useAddUser = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: AddUserToTask,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["Users"]
            }),
             queryClient.invalidateQueries({
                queryKey: ["isUserAssignedToTask"]
            });
            queryClient.invalidateQueries({
                queryKey: ["TaskDetail"]
            });
            queryClient.invalidateQueries({
                queryKey: ["Projects"]
            });
        }
    })
}

export const useIsUserAssignedToTask = (modal: AssignedTaskRequiredDTO) => {
    return useQuery({
        queryKey: ["isUserAssignedToTask", modal],
        queryFn: () => isUserAssignedToTask(modal),
        enabled: !!modal.taskItemId && !!modal.userId,
    });
}; 

export const useAssignedTasks = () => {

    return useQuery({
        queryKey: ["AssignedTasks"],
        queryFn: getAssignedTasks
    });
};