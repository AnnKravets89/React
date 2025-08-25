import type {IComment} from "../../models/comments-models/CommentModel.ts";
import type {FC} from "react";

type ContentCommentPropsType = {
    comment: IComment
}
const ComplexCommentBlock: FC<ContentCommentPropsType> = ({comment}) => {
    return (
        <div className={"text-sm text-gray-700 border-b last:border-none pb-1"}>
            <div className={'flex gap-2 font-medium'}>
                <p>{comment.id}{'.'}</p>
                <h2>{comment.name}</h2>
            </div>
            <p>{comment.email}</p>
            <p>{comment.body}</p>
        </div>
    );
};

export default ComplexCommentBlock;
