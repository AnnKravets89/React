import {useAppSelector} from "../../redux/hooks/useAppSelector.tsx";
import {useAppDispatch} from "../../redux/hooks/useAppDispatch.tsx";
import {useEffect} from "react";
import {postSliceAction} from "../../redux/slices/post-slice/postSlice.ts";

const Posts = () => {
    const {posts, loadPostState} = useAppSelector(({postSlice}) => postSlice);

    const dispatchPosts = useAppDispatch();

    useEffect(() => {

        dispatchPosts(postSliceAction.loadPosts());

    }, []);

    return (
        <div>
            {!loadPostState && <div>Loading...</div>}
            {
                posts.map(post => {
                    return <div key={post.id}>{post.id}. {post.title}</div>
                })
            }
        </div>
    );
};

export default Posts;
