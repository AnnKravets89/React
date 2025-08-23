import {useEffect} from "react";
import {useAppSelector} from "../../redux/hooks/useAppSelector.tsx";
import {useAppDispatch} from "../../redux/hooks/useAppDispatch.tsx";
import {userSliceActions} from "../../redux/slices/user-slice/userSlice.ts";

const Users = () => {
    const {users, loadState} = useAppSelector(({userSlice}) => userSlice);

    const dispatch = useAppDispatch();

    useEffect(() => {

        dispatch(userSliceActions.loadUsers());

    }, []);

    return (
        <div>
            {!loadState && <div>Loading...</div>}
            {
                users.map(user => {
                    return <div key={user.id}>{user.id}. {user.name}</div>
                })
            }
        </div>
    );
};

export default Users;
