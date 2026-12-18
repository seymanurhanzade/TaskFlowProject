import { jwtDecode } from "jwt-decode";
import type { LoginRefreshModel, TokenPayload } from "../model/AccountModel";

export const saveToken = (model: LoginRefreshModel) => {
    localStorage.setItem("accessToken", model.accessToken);
    localStorage.setItem("refreshToken", model.refreshToken);
        
}
export const getAccessToken = () => {
    return localStorage.getItem("accessToken")
   
}
 

export const isAuthenticated = (): boolean => {
    const token = getAccessToken();

    if (!token) {
        return false;
    }

    try {
        const decoded = jwtDecode<TokenPayload>(token);

        if (decoded.exp && decoded.exp * 1000 < Date.now()) {
            logout();
            return false;
        }
        return true;
    } catch {
        return false;
    }
};


export const getUserName = (): string | null => {
    const token = getAccessToken();
    if (!token) {
        return null;
    }
    
    try {
        const decoded = jwtDecode<TokenPayload>(token);
        return decoded.name ?? null;
    } catch {
        return null;
    }

}
export const getUserTag = (): string | null => {
    const token = getAccessToken();
    if (!token) {
        return null;
    }
    try {
        const decoded = jwtDecode<TokenPayload>(token);
        return decoded.tag ?? null;
    } catch {
        return null;
    }

}
export const logout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
};