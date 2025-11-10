export type User = {
    id: number;
    username: string;
    email: string;
    role: 'USER' | 'ADMIN';
};

export type Role = 'USER' | 'ADMIN';


export type UpdateProfileRequest = {
    username?: string;
    password?: string;
};

// Dựa trên CreateUserRequest (cho Admin)
export type CreateUserRequest = {
    username: string;
    email: string;
    password: string;
    role: Role;
};

// Dựa trên UpdateUserRequest (cho Admin)
export type UpdateUserRequest = {
    email: string;
    role: Role;
};

export interface UserState {
    profile: User | null;
    users: User[];
    status: 'idle' | 'loading' | 'succeeded' | 'failed';
    error: string | null;
}