import type {IPost} from "../../../models/PostModel.ts";
import {createSlice, isFulfilled, isRejected, type PayloadAction} from "@reduxjs/toolkit";
import {loadPost, loadPosts} from "../../services/posts.service.ts";

type PostSliceType = {
    posts: IPost[];
    post: IPost | null;
    loadPostState: boolean;
}

const initialState: PostSliceType = {posts: [], post: null, loadPostState: false};

export const postSlice = createSlice({
    name: 'postSlice',
    initialState: initialState,
    reducers: {
        changeLoadPostState: (state, action: PayloadAction<boolean>) => {
            state.loadPostState = action.payload;
        }
    },
    extraReducers: builder =>
        builder
            .addCase(loadPosts.fulfilled, (state, action: PayloadAction<IPost[]>) => {
                state.posts = action.payload;
            })
            .addCase(loadPosts.rejected, (state, action) => {
                console.log(state);
                console.log(action);
            })
            .addCase(loadPost.fulfilled, (state, action: PayloadAction<IPost>) => {
                state.post = action.payload;
            })
            .addMatcher(isFulfilled(loadPost, loadPosts), (state) => {
                state.loadPostState = true;
            })
            .addMatcher(isRejected(loadPost, loadPosts), (state) => {
                console.log(state);
            })

});

export const postSliceAction = {
    ...postSlice.actions, loadPosts, loadPost
}
