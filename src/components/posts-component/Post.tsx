import type {IPost} from "../../models/posts-models/PostModel.ts";
import type {FC} from "react";

type PostPropsType = {
    post: IPost;
}
const Post: FC<PostPropsType> = ({post}) => {
    return (
        <div className={'w-xs flex flex-col gap-3 p-[20px] border rounded-lg'}>
            <div className={'flex gap-2 font-medium'}>
                <p>{post.id}{'.'}</p>
                <h2>{post.title}</h2>
            </div>
            <p>{post.body}</p>
        </div>
    );
};

export default Post;
