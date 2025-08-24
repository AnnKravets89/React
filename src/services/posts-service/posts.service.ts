import {createAsyncThunk} from "@reduxjs/toolkit";
import type {IPost} from "../../models/posts-models/PostModel.ts";
import {postService} from "../api.service.ts";

export const loadPosts = createAsyncThunk(
    'postSlice/loadPosts',
    async (_, thunkAPI) => {
        try {
            const posts: IPost[] = await postService.getPosts();
            return thunkAPI.fulfillWithValue(posts);
        } catch (error) {
            console.log(error);
            return thunkAPI.rejectWithValue('Error!');
        }
    }
)
