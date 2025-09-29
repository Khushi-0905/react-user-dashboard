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

            // simple demo check
            if (password.length >= 4) {
                state.isLoggedIn = true;
                state.user = { name };
                state.error = null;
                console.log("Login successful:", name);
            } else {
                state.error = "Invalid name or password!";
            }
        },
        logout: (state) => {
            console.log("Logging out user:", state.user?.name);
            state.isLoggedIn = false;
            state.user = null;
            state.error = null;
        },
    },
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;
