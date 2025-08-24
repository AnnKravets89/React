import {createSlice, type PayloadAction} from "@reduxjs/toolkit";
import type {PostSliceType} from "../../../models/posts-models/PostSliceModel.ts";
import {loadPosts} from "../../../services/posts-service/posts.service.ts";
import type {IPost} from "../../../models/posts-models/PostModel.ts";

const initialPostState: PostSliceType = {posts: []};

export const postSlice = createSlice({
    name: 'postSlice',
    initialState: initialPostState,
    reducers: {},
    extraReducers: builder =>
        builder
            .addCase(loadPosts.fulfilled, (state, action: PayloadAction<IPost[]>) => {
                state.posts = action.payload;
            })
            .addCase(loadPosts.rejected, (state, action) => {
                console.log(state);
                console.log(action);
            })
});

export const postSliceActions = {
    ...postSlice.actions, loadPosts
}
