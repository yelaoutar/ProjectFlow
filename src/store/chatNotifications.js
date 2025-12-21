import { createSlice } from "@reduxjs/toolkit";

const initialState = {
 
    unreadMessages: {},

    totalUnread: 0
}

const chatNotificationsSlice = createSlice({
    name: "chatNotifications",
    initialState,
    reducers: {

        addUnreadMessage: (state, action) => {
            const projectId = action.payload;
            state.unreadMessages[projectId] = (state.unreadMessages[projectId] || 0) + 1;
            state.totalUnread += 1;
        },
 
        clearProjectUnread: (state, action) => {
            const projectId = action.payload;
            const count = state.unreadMessages[projectId] || 0;
            state.totalUnread -= count;
            state.unreadMessages[projectId] = 0;
        },
        clearAllUnread: (state) => {
            state.unreadMessages = {};
            state.totalUnread = 0;
        }
    }
});

export const chatNotificationActions = chatNotificationsSlice.actions;
export default chatNotificationsSlice.reducer;

