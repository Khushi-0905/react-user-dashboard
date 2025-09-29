import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    isLoggedIn: false,
    user: null,
    error: null,
};

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        login: (state, action) => {
            const { name, password } = action.payload;
            if (password.length >= 4) {
                state.isLoggedIn = true;
                state.user = { name };
                state.error = null;
            } else {
                state.error = "Invalid name or password!";
            }
        },
        logout: (state) => {
            state.isLoggedIn = false;
            state.user = null;
            state.error = null;
        },
    },
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;  