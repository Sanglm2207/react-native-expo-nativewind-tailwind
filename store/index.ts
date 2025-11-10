import { setupInterceptors } from '@/api/setupInterceptors';
import { injectStore } from '@/services/WebSocketService';
import { configureStore } from '@reduxjs/toolkit';
import { authReducer } from './auth';
import { messageReducer } from './message';
import { roomReducer } from './room';
import { userReducer } from './user';

export const store = configureStore({
    reducer: {
        auth: authReducer,
        user: userReducer,
        room: roomReducer,
        message: messageReducer
    },
});
setupInterceptors(store);
injectStore(store);


export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export type AppStore = typeof store;