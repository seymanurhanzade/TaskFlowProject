import { useMutation } from "@tanstack/react-query"
import { login, register } from "../services/AccountService"
import { saveToken } from "./authStorage"


export const useLogin = () => {
    return useMutation({
        mutationFn: login,

        onSuccess: (data) => {
            saveToken(data)

        }
    }) 
}

export const useRegister = () => {
    return useMutation({
        mutationFn: register
    })
}