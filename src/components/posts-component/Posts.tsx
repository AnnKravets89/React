import {useAppSelector} from "../../redux/hooks/useAppSelector.tsx";
import {useAppDispatch} from "../../redux/hooks/useAppDispatch.tsx";
import {useEffect} from "react";
import {postSliceActions} from "../../redux/slices/post-slice/postSlice.ts";
import Post from "./Post.tsx";

const Posts = () => {
    const {posts} = useAppSelector(({postSlice}) => postSlice);
    const dispatchPosts = useAppDispatch();

    useEffect(() => {
        dispatchPosts(postSliceActions.loadPosts());

    }, []);

    return (
        <div className={'grid grid-cols-4 gap-4 m-[20px] ml-[50px]'}>
            {
                posts.map((post) => (<Post key={post.id} post={post}/>))
            }
        </div>
    );
};

export default Posts;
