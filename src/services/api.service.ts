import type {IUser} from "../models/users-models/UserModel.ts";

const baseUrl = 'https://jsonplaceholder.typicode.com';

export const userService = {
    getUsers: async (): Promise<IUser[]> => {
        const users = await fetch(baseUrl + '/users')
            .then(value => value.json());
        console.log(users);
        
        return users;

    }
}

