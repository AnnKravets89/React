import type {IPost} from "../../models/posts-models/PostModel.ts";
import type {IComment} from "../../models/comments-models/CommentModel.ts";
import type {FC} from "react";
import ComplexCommentBlock from "./ComplexCommentBlock.tsx";

type ContentPostPropsType = {
    post: IPost;
    comments: IComment[];
}
const ComplexPostBlock: FC<ContentPostPropsType> = ({post, comments}) => {
    return (
        <div className={'flex flex-col items-center'}>
            <div className={'w-xs flex flex-col gap-3 p-[20px] bg-gray-50 border-l-4 border-blue-400 rounded-md shadow-sm mb-[50px]'}>
                <div className={'flex gap-2 font-medium'}>
                    <p>{post.id}{'.'}</p>
                    <h2>{post.title}</h2>
                </div>
                <p>{post.body}</p>
            </div>
            <div className={'grid grid-cols-4 gap-4 m-[20px] ml-[50px]'}>
                {
                    comments.map(comment => (
                        <ComplexCommentBlock
                            key={comment.id}
                            comment={comment}
                        />
                    ))
                }
            </div>
        </div>
    );
};

export default ComplexPostBlock;
