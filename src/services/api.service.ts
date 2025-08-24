import type {IUser} from "../models/users-models/UserModel.ts";
import type {IPost} from "../models/posts-models/PostModel.ts";

const baseUrl = 'https://jsonplaceholder.typicode.com';

export const userService = {
    getUsers: async (): Promise<IUser[]> => {
        const users = await fetch(baseUrl + '/users')
            .then(value => value.json());
        console.log(users);

        return users;

    }
}

export const postService = {
    getPosts: async (): Promise<IPost[]> => {
        const posts = await fetch(baseUrl + '/posts')
            .then(value => value.json());
        console.log(posts);

        return posts;
    }
}

