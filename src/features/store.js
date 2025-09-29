import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";
import themeReducer from "./themeSlice"; // ✅ import

const store = configureStore({
    reducer: {
        auth: authReducer,
        theme: themeReducer, // ✅ add theme reducer
    },
});

export default store;
