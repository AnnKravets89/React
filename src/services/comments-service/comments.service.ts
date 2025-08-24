import {createAsyncThunk} from "@reduxjs/toolkit";
import type {IComment} from "../../models/comments-models/CommentModel.ts";
import {commentService} from "../api.service.ts";

export const loadComments = createAsyncThunk(
    'commentSlice/loadComments',
    async (_, thunkAPI) => {
        try {
            const comments: IComment[] = await commentService.getComments();
            return thunkAPI.fulfillWithValue(comments);
        } catch (error) {
            console.log(error);
            return thunkAPI.rejectWithValue('Error!');
        }
    }
)
