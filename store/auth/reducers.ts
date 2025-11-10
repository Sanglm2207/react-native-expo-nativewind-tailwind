import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { loginUser } from './actions';
import { AuthResponse, AuthState } from './types';

const initialState: Omit<AuthState, 'user'> = {
    accessToken: null,
    refreshToken: null,
    isAuthenticated: false,
    status: 'idle',
    wsStatus: 'disconnected',
    error: null,
};

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        setWsStatus: (state, action: PayloadAction<'disconnected' | 'connecting' | 'connected'>) => {
            state.wsStatus = action.payload;
        },
        logout: (state) => {
            state.accessToken = null;
            state.refreshToken = null;
            state.wsStatus = 'disconnected';
            state.isAuthenticated = false;
        },
        refreshTokenSuccess: (state, action: PayloadAction<AuthResponse>) => {
            state.accessToken = action.payload.accessToken;
            state.refreshToken = action.payload.refreshToken;
        },
    },
    extraReducers: (builder) => {
        builder
            // Xử lý login
            .addCase(loginUser.pending, (state) => {
                state.status = 'loading';
                state.error = null;
            })
            .addCase(loginUser.fulfilled, (state, action: PayloadAction<AuthResponse>) => {
                state.status = 'succeeded';
                state.accessToken = action.payload.accessToken;
                state.refreshToken = action.payload.refreshToken;
                state.isAuthenticated = true;
            })
            .addCase(loginUser.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.payload as string;
            })
    },
});

export const { logout, refreshTokenSuccess, setWsStatus } = authSlice.actions;
export default authSlice.reducer;