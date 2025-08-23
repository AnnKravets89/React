import {useAppSelector} from "../../redux/hooks/useAppSelector.tsx";
import {useAppDispatch} from "../../redux/hooks/useAppDispatch.tsx";
import {useEffect} from "react";
import {userSliceActions} from "../../redux/slices/user-slice/userSlice.ts";
import User from "./User.tsx";

const Users = () => {
    const {users} = useAppSelector(({userSlice}) => userSlice);
    const dispatchUsers = useAppDispatch();

    useEffect(() => {
        dispatchUsers(userSliceActions.loadUsers());

    }, []);

    return (
        <div className={'grid grid-cols-4 gap-4 m-[20px] ml-[50px]'}>
            {
                users.map((user) => (<User key={user.id} user={user}/>))
            }
        </div>
    );
};

export default Users;
