import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    activeProject: null
}
const activeProjectSlice = createSlice({
    name: "activeProject",
    initialState,
    reducers: {
        setActiveProject: (state, action) => {
            state.activeProject = action.payload;
        }
    }
})

export const setActiveProject = activeProjectSlice.actions;
export default activeProjectSlice.reducer;
