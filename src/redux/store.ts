import {configureStore} from "@reduxjs/toolkit";
import {userSlice} from "./slices/user-slice/userSlice.ts";

export const store = configureStore({
    reducer: {
        userSlice: userSlice.reducer,
        // postSlice: null
    }
});
