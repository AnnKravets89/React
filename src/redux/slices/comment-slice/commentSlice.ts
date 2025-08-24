import type {CommentSliceType} from "../../../models/comments-models/CommentSliceModel.ts";
import {createSlice, type PayloadAction} from "@reduxjs/toolkit";
import {loadComments} from "../../../services/comments-service/comments.service.ts";
import type {IComment} from "../../../models/comments-models/CommentModel.ts";

const initialCommentState: CommentSliceType = {comments: []};

export const commentSlice = createSlice({
    name: 'commentSlice',
    initialState: initialCommentState,
    reducers: {},
    extraReducers: builder =>
        builder
            .addCase(loadComments.fulfilled, (state, action: PayloadAction<IComment[]>) => {
                state.comments = action.payload;
            })
            .addCase(loadComments.rejected, (state, action) => {
                console.log(state);
                console.log(action);
            } )
});

export const commentSliceActions = {
    ...commentSlice.actions, loadComments
}
