import type {IComment} from "../../models/comments-models/CommentModel.ts";
import type {FC} from "react";

type CommentPropsType = {
    comment: IComment
}
const Comment: FC<CommentPropsType> = ({comment}) => {
    return (
        <div className={'w-xs flex flex-col gap-3 p-[20px] border rounded-lg'}>
            <div className={'flex gap-2 font-medium'}>
                <p>{comment.id}{'.'}</p>
                <h2>{comment.name}</h2>
            </div>
            <p>{comment.email}</p>
            <p>{comment.body}</p>
        </div>
    );
};

export default Comment;
