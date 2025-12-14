import { configureStore } from "@reduxjs/toolkit";
import profileReducer from "./profile";
import projectReducer from "./project";
import projectsReducer from "./projects";
import headerViewsReducer from "./headerViews";
import activeProjectReducer from "./activeProject";
import notificationsReducer from "./notifications";
import tasksReducer from "./tasks";
import chatNotificationsReducer from "./chatNotifications";
import projectEditModeReducer from "./projectEditMode";

export const store = configureStore({
    reducer: {
        profile: profileReducer,
        project: projectReducer,
        projects: projectsReducer,
        headerViews: headerViewsReducer,
        activeProject: activeProjectReducer,
        notifications: notificationsReducer,
        tasks: tasksReducer,
        chatNotifications: chatNotificationsReducer,
        projectEditMode: projectEditModeReducer,
    },
});

