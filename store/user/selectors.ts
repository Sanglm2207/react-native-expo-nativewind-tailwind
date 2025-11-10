import { RootState } from "..";


export const selectUserProfile = (state: RootState) => state.user.profile;
export const selectUserStatus = (state: RootState) => state.user.status;
export const selectUserError = (state: RootState) => state.user.error;

//selectAllUsers
export const selectAllUsers = (state: RootState) => state.user.users;