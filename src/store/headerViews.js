import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    showOtherTabs: false
}
const headerViewsSlice = createSlice({
    name: "headerViews",
    initialState,
    reducers: {
        setShowOtherTabs: (state, action) => {
            state.showOtherTabs = action.payload;
        }
    }
})

export const setHeaderViews = headerViewsSlice.actions;
export default headerViewsSlice.reducer;
