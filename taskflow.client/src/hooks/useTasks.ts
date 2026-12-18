import {  useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createTasks, deleteTask, getTasks, updateTasks, getTaskDetail, createSubTasks, deleteSubTask } from "../services/TaskService";



export const useTasks = () => {

    return useQuery({
        queryKey: ["Tasks"],
        queryFn: getTasks
    });
};

export const useTaskDetail= (id:string) => {
    return useQuery({
        queryKey: ["TaskDetail", id],
        queryFn: () => getTaskDetail(id),
        enabled: !!id
    }); 
}

export const useCreateTask = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: createTasks,

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey:["Tasks"]
            })
            queryClient.invalidateQueries({
                queryKey: ["Projects"]
            })
            queryClient.invalidateQueries({
                queryKey: ["Activities"]
            });
        }
    })
}

export const useUpdateTask = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: updateTasks,

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey:["Tasks"]
            })
            queryClient.invalidateQueries({
                queryKey: ["Projects"]
            });
            queryClient.invalidateQueries({
                queryKey: ["TaskDetail"]
            });
        },
        
    })
}

export const useDeleteTask = () => {
    const queryClient = useQueryClient();
    

    return useMutation({
        mutationFn: deleteTask,

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["Tasks"]
            });
        }
    });
};


export const useCreateSubTask = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: createSubTasks,

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey:["TaskDetail"]
            }),
             queryClient.invalidateQueries({
                queryKey:["Activities"]
            })
        }
    })
}

    export const useDeleteSubTask= ()=> {
        const queryClient = useQueryClient();

        return useMutation({
            mutationFn: deleteSubTask,
            onSuccess:()=> {
                queryClient.invalidateQueries({
                    queryKey: ["TaskDetail"]
                }),
                queryClient.invalidateQueries({
                    queryKey: ["Activities"]
                })
            }
        })
    }