import { configureStore } from '@reduxjs/toolkit';
import { authReducer } from './auth';
// Import other reducers here in the future
// import userReducer from './user/reducers';

export const store = configureStore({
    reducer: {
        auth: authReducer,
        // user: userReducer,
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;