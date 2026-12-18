import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { addMember, deleteMember, getWorkspaceMembers } from "../services/WorkspaceService";

export const useWorkspaceMembers = () => {
    return useQuery({
        queryKey: ["WorkspaceMembers"],
        queryFn: getWorkspaceMembers
    })
}


export const useAddMemberInWorkspace = ()=> {
    const queryClient= useQueryClient();
    return useMutation({
        mutationFn: addMember,
        onSuccess:()=> {
            queryClient.invalidateQueries({
                queryKey:["WorkspaceMembers"]
            }),
            queryClient.invalidateQueries({
                queryKey:["Notifications"]
            })
        }
    })
}

export const useDeleteMember = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: deleteMember,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey:["WorkspaceMembers"]
            })
        }
    })
}