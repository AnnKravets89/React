import {useParams} from "react-router-dom";
import {useAppSelector} from "../../redux/hooks/useAppSelector.tsx";
import {useAppDispatch} from "../../redux/hooks/useAppDispatch.tsx";
import {useEffect} from "react";
import {postSliceAction} from "../../redux/slices/post-slice/postSlice.ts";

const Post = () => {
    const {id} = useParams();
    const {post, loadPostState} = useAppSelector(({postSlice}) => postSlice);
    const dispatchPost = useAppDispatch();

    useEffect(() => {

        if (id) dispatchPost(postSliceAction.loadPost(id));

    }, [id]);

    return (
        <div>
            {!loadPostState && <div>Loading...</div>}
            {post && <div>{post.id}. {post.title}</div>}
            {post && <div>{post.body}</div>}
        </div>
    );
};

export default Post;
