import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { createUser, deleteUser, fetchAllUsers, getMyProfile, updateUser } from './actions';
import { User, UserState } from './types';

const initialState: UserState = {
    profile: null,
    users: [], // Danh sách người dùng cho admin
    status: 'idle',
    error: null,
};

const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            // Xử lý getMyProfile
            .addCase(getMyProfile.pending, (state) => { state.status = 'loading'; })
            .addCase(getMyProfile.fulfilled, (state, action: PayloadAction<User>) => {
                state.status = 'succeeded';
                state.profile = action.payload;
            })
            .addCase(getMyProfile.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.payload as string;
            })

            // Xử lý fetchAllUsers (Admin)
            .addCase(fetchAllUsers.pending, (state) => { state.status = 'loading'; })
            .addCase(fetchAllUsers.fulfilled, (state, action: PayloadAction<User[]>) => {
                state.status = 'succeeded';
                state.users = action.payload;
            })
            .addCase(fetchAllUsers.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.payload as string;
            })

            // Xử lý createUser (Admin) - thêm user mới vào danh sách
            .addCase(createUser.fulfilled, (state, action: PayloadAction<User>) => {
                state.users.push(action.payload);
            })

            // Xử lý updateUser (Admin) - cập nhật user trong danh sách
            .addCase(updateUser.fulfilled, (state, action: PayloadAction<User>) => {
                const index = state.users.findIndex(user => user.id === action.payload.id);
                if (index !== -1) {
                    state.users[index] = action.payload;
                }
            })

            // Xử lý deleteUser (Admin) - xóa user khỏi danh sách
            .addCase(deleteUser.fulfilled, (state, action: PayloadAction<number>) => {
                state.users = state.users.filter(user => user.id !== action.payload);
            })

            // Các action pending và rejected khác có thể được thêm vào để xử lý UI loading/error chi tiết hơn
            .addMatcher(
                (action) => action.type.endsWith('/pending'),
                (state) => { state.status = 'loading'; }
            )
            .addMatcher(
                (action) => action.type.endsWith('/rejected'),
                (state, action: any) => {
                    state.status = 'failed';
                    // prefer payload from rejectWithValue, fall back to error.message if present
                    state.error = action?.payload ?? action?.error?.message ?? null;
                }
            );
    },
});

export default userSlice.reducer;