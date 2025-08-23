import {createAsyncThunk} from "@reduxjs/toolkit";

export const loadPosts = createAsyncThunk(
    'postSlice/loadPosts',
    async (_, thunkAPI) => {
        try {
            const posts = await fetch('https://jsonplaceholder.typicode.com/posts')
                .then(value => value.json())

            return thunkAPI.fulfillWithValue(posts);
        } catch (error) {
            console.error(error);
            return thunkAPI.rejectWithValue('some error');
        }
    }
)

export const loadPost = createAsyncThunk(
    'postSlice/loadPost',
    async (id: string, thunkAPI) => {
        try {
            const post = await fetch('https://jsonplaceholder.typicode.com/posts/'+ id)
                .then(value => value.json())

            return thunkAPI.fulfillWithValue(post);
        }catch(error) {
            console.error(error);
            return thunkAPI.rejectWithValue('some error');
        }
    }
)
