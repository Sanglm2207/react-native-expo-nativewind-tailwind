import { User } from "../user/types";

export type LoginRequest = {
    username: string;
    password: string
};
export type RegisterRequest = {
    username: string;
    email: string;
    password: string
};


export type AuthResponse = {
    accessToken: string;
    refreshToken: string;
};

export interface AuthState {
    accessToken: string | null;
    refreshToken: string | null;
    isAuthenticated: boolean;
    user: User | null;
    status: 'idle' | 'loading' | 'succeeded' | 'failed';
    wsStatus: 'disconnected' | 'connecting' | 'connected';
    error: string | null;
}