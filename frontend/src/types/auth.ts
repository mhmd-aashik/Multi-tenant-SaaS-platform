export interface User {
 id: string;
 name: string;
 email: string;
 createdAt?: string;
}

export interface LoginInput {
 email: string;
 password: string;
}

export interface RegisterInput extends LoginInput {
 name: string;
}

export interface LoginResponse {
 user: User;
}