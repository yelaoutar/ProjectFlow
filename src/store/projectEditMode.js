import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    mode: 'create', // 'create' or 'edit'
    projectToEdit: null,
    originalData: null, // Store original data to compare changes
};

const projectEditModeSlice = createSlice({
    name: "projectEditMode",
    initialState,
    reducers: {
        setEditMode(state, action) {
            state.mode = 'edit';
            state.projectToEdit = action.payload;
            state.originalData = {
                name: action.payload.name,
                due_date: action.payload.due_date,
                tag: action.payload.tag,
                image_url: action.payload.image_url,
            };
        },
        setCreateMode(state) {
            state.mode = 'create';
            state.projectToEdit = null;
            state.originalData = null;
        },
        resetEditMode(state) {
            state.mode = 'create';
            state.projectToEdit = null;
            state.originalData = null;
        },
    },
});

export const projectEditModeActions = projectEditModeSlice.actions;
export default projectEditModeSlice.reducer;

