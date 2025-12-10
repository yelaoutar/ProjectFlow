import { createSlice } from "@reduxjs/toolkit";

const initialStateProfile = {
    profile: {
        full_name: "",
        profile_img: "",
        email: "",
        major: "",
        bio: ""
    }
}
const profileSlice = createSlice({
    name: "profile",
    initialState: initialStateProfile,
    reducers: {
        setProfile: (state, action) => {
            state.profile = action.payload;
        }
    }
})

export const setProfile = profileSlice.actions;
export default profileSlice.reducer;
