export interface LoginModel {
    email: string,
    password: string
}

export interface LoginRefreshModel {
    accessToken: string,
    refreshToken: string
}
export interface TokenPayload {
    name: string,
    exp: number,
    tag: string
}

export interface RegisterModel {
    Name: string,
    Surname: string,
    Email: string,
    Password: string
}