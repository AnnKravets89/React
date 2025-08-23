import {createSlice, type PayloadAction} from "@reduxjs/toolkit";
import type {UserSliceType} from "../../../models/users-models/UserSliceModel.ts";
import {loadUsers} from "../../../services/users-service/users.service.ts";
import type {IUser} from "../../../models/users-models/UserModel.ts";

const initialUsersState: UserSliceType = {users: []};

export const userSlice = createSlice({
    name: 'userSlice',
    initialState: initialUsersState,
    reducers: {},
    extraReducers: builder =>
        builder
            .addCase(loadUsers.fulfilled, (state, action: PayloadAction<IUser[]>) => {
                state.users = action.payload;
            })
            .addCase(loadUsers.rejected, (state, action) => {
                console.log(state);
                console.log(action);
            })
});

export const userSliceActions = {
    ...userSlice.actions, loadUsers
}
