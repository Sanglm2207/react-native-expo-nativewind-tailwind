import { RootState } from "..";


export const selectAllMessages = (state: RootState) => state.message.messages;
export const selectMessageStatus = (state: RootState) => state.message.status;
export const selectMessageError = (state: RootState) => state.message.error;