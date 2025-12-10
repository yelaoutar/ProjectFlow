import { createSlice } from "@reduxjs/toolkit";

const initialStateProject = {
    project: {
        id: null,
        name: "",
        image_url: "",
        due_date: "",
        tag: ""
    }
}
const projectSlice = createSlice({
    name: "project",
    initialState: initialStateProject,
    reducers: {
        setProject: (state, action) => {
            state.project = action.payload;
        }
    }
})

export const setProject = projectSlice.actions;
export default projectSlice.reducer;
