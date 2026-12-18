import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createProject, deleteProject, getProject, getSelectedProject, updateProjects } from "../services/ProjectService"
import type { CreateProjectModel } from "../model/ProjectModel";

export const useProject = () => {
    return useQuery({
        queryKey: ["Projects"],
        queryFn: getProject
    });
}

export const useCreateProject = () => {

    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (model: CreateProjectModel) => createProject(model),
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["Projects"]
            });
            queryClient.invalidateQueries({
                queryKey:["Tasks"]
            })

        }
    });
}
export const useUpdateProject = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: updateProjects,

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["Projects"]
            });
            queryClient.invalidateQueries({
                queryKey:["Tasks"]
            })
        },
        
    })
}
export const useDelete = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: deleteProject,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["Projects"]
            });
            queryClient.invalidateQueries({
                queryKey:["Tasks"]
            })
        }
    })
}
export const useSelectedProject = (id: string) => {
    return useQuery({
        queryKey: ["Projects", id],
        queryFn: () => getSelectedProject(id),
    });
}