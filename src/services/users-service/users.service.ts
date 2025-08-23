import {createAsyncThunk} from "@reduxjs/toolkit";
import {userService} from "../api.service.ts";
import type {IUser} from "../../models/users-models/UserModel.ts";

export const loadUsers = createAsyncThunk(
    'userSlice/loadUsers',
    async (_, thunkAPI) => {
        try {
            const users: IUser[] = await userService.getUsers();
            return thunkAPI.fulfillWithValue(users);
        } catch (error) {
            console.log(error);
            return thunkAPI.rejectWithValue('Error!');
        }
    }
)
