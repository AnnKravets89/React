import {useAppSelector} from "../../redux/hooks/useAppSelector.tsx";
import {useAppDispatch} from "../../redux/hooks/useAppDispatch.tsx";
import {useEffect} from "react";
import {commentSliceActions} from "../../redux/slices/comment-slice/commentSlice.ts";
import Comment from "./Comment.tsx";

const Comments = () => {
    const {comments} = useAppSelector(({commentSlice}) => commentSlice);
    const dispatchComments = useAppDispatch();

    useEffect(() => {
        dispatchComments(commentSliceActions.loadComments());

    }, []);

    return (
        <div className={'grid grid-cols-4 gap-4 m-[20px] ml-[50px]'}>
            {
                comments.map((comment) => (<Comment key={comment.id} comment={comment}/>))
            }
        </div>
    );
};

export default Comments;
