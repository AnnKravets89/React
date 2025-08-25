import {useAppSelector} from "../../redux/hooks/useAppSelector.tsx";
import {useAppDispatch} from "../../redux/hooks/useAppDispatch.tsx";
import {useEffect} from "react";
import {userSliceActions} from "../../redux/slices/user-slice/userSlice.ts";
import {postSliceActions} from "../../redux/slices/post-slice/postSlice.ts";
import {commentSliceActions} from "../../redux/slices/comment-slice/commentSlice.ts";
import ComplexUserBlock from "./ComplexUserBlock.tsx";

const Complex = () => {
    const {userSlice, postSlice, commentSlice} = useAppSelector(state => state);
    const dispatchComplex = useAppDispatch();

    useEffect(() => {
        if (!userSlice.users.length) {
            dispatchComplex(userSliceActions.loadUsers());
        }
        if (!postSlice.posts.length) {
            dispatchComplex((postSliceActions.loadPosts()));
        }
        if (!commentSlice.comments.length) {
            dispatchComplex((commentSliceActions.loadComments()));
        }

    }, []);

    return (
        <div className={'p-6 space-y-6'}>
            {
               userSlice.users.map((user) => (
                   <ComplexUserBlock
                       key={user.id}
                       user={user}
                       posts={postSlice.posts.filter((post) => post.id === user.id)}
                       comments={commentSlice.comments}
                   />))
            }

        </div>
    );
};

export default Complex;
