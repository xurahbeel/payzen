export interface AuthModel {
    api_token: string
    refreshToken?: string
}

export interface jwtModel {
    expiryDate: number
    token: string
    type: string
}

export interface UserModel {
    username: string
    fullName: string
    roleId: number
    role?: string
    roleName: string
    companyId: number
    companyServices?: string
    companyName?: string
    token?: jwtModel
}

export interface RegisterRequest {
    email: string
    fullName: string
    companyName: string
    mobile: string
    username: string
    password: string
    cnic: string
}