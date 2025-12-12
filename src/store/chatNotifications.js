import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    // Object with projectId as key and unread count as value
    unreadMessages: {},
    // Total unread count across all projects
    totalUnread: 0
}

const chatNotificationsSlice = createSlice({
    name: "chatNotifications",
    initialState,
    reducers: {
        // Add unread message for a project
        addUnreadMessage: (state, action) => {
            const projectId = action.payload;
            state.unreadMessages[projectId] = (state.unreadMessages[projectId] || 0) + 1;
            state.totalUnread += 1;
        },
        // Clear unread for a specific project (when user opens that chat)
        clearProjectUnread: (state, action) => {
            const projectId = action.payload;
            const count = state.unreadMessages[projectId] || 0;
            state.totalUnread -= count;
            state.unreadMessages[projectId] = 0;
        },
        // Clear all unread
        clearAllUnread: (state) => {
            state.unreadMessages = {};
            state.totalUnread = 0;
        }
    }
});

export const chatNotificationActions = chatNotificationsSlice.actions;
export default chatNotificationsSlice.reducer;

