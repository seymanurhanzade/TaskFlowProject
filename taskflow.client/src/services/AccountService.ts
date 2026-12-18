import type { LoginModel, LoginRefreshModel, RegisterModel } from "../model/AccountModel";
import api from './api';


export const login = async (model: LoginModel): Promise<LoginRefreshModel> => {

    try{
        const response = await api.post<LoginRefreshModel>("Account/auth/login", model);
        console.log("giriş: ", response.data);
        return response.data;
    }catch(error) {
        console.log(error);
        throw error;
    }
       
    
}

export const register = async (model: RegisterModel): Promise<RegisterModel> => {

    try{
        const response = await api.post<RegisterModel>("Account/auth/register", model);
        console.log("kayıt: ", response.data);
        return response.data;
    }catch(error){
        throw error;
    }


}