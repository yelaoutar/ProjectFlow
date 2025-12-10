import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    projects: [],
    refreshKey: 0,
    isLoading: true
}
const projectsSlice = createSlice({
    name: "projects",
    initialState,
    reducers: {
        setProjects: (state, action) => {
            state.projects = action.payload;
            state.isLoading = false;
        },
        addProject: (state, action) => {
            state.projects.unshift(action.payload);
        },
        triggerRefresh: (state) => {
            state.refreshKey += 1;
            state.isLoading = true;
        },
        setLoading: (state, action) => {
            state.isLoading = action.payload;
        }
    }
})

export const setProjects = projectsSlice.actions;
export default projectsSlice.reducer;
