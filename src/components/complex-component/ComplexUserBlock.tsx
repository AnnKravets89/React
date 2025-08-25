import type {IUser} from "../../models/users-models/UserModel.ts";
import type {IPost} from "../../models/posts-models/PostModel.ts";
import type {IComment} from "../../models/comments-models/CommentModel.ts";
import type {FC} from "react";
import ComplexPostBlock from "./ComplexPostBlock.tsx";

type ContentUserPropsType = {
    user: IUser;
    posts: IPost[];
    comments: IComment[];
}
const ComplexUserBlock: FC<ContentUserPropsType> = ({user, posts, comments}) => {
    return (
        <div className={'flex flex-col items-center gap-10 w-6xl p-[20px] border rounded-lg shadow-md bg-white ml-auto mr-auto'}>
            <div className={'flex justify-center gap-5'}>
                <div className={'flex flex-col gap-3'}>
                    <div className={'flex gap-2 font-medium'}>
                        <p>{user.id}{'.'}</p>
                        <h2>{user.name}</h2>
                    </div>
                    <div>
                        <p>{user.username}</p>
                        <p>{user.email}</p>
                        <p>{user.phone}</p>
                        <p>{user.website}</p>
                    </div>
                </div>

                <div className={'flex gap-7'}>
                    <div className={'flex flex-col gap-3'}>
                        <h3 className={'font-medium'}>{'Address'}</h3>
                        <div>
                            <p>{user.address.city}</p>
                            <p>{user.address.street}</p>
                            <p>{user.address.suite}</p>
                            <p>{user.address.zipcode}</p>
                        </div>
                    </div>
                    <div className={'flex flex-col gap-3'}>
                        <h4 className={'font-medium'}>{'Geo'}</h4>
                        <div>
                            <p>{user.address.geo.lat}</p>
                            <p>{user.address.geo.lng}</p>
                        </div>
                    </div>
                </div>

                <div className={'flex flex-col gap-3'}>
                    <h3 className={'font-medium'}>{'Company'}</h3>
                    <div>
                        <p>{user.company.name}</p>
                        <p>{user.company.catchPhrase}</p>
                        <p>{user.company.bs}</p>
                    </div>
                </div>
            </div>
            <div>
                {
                    posts.map(post => (
                        <ComplexPostBlock
                            key={post.id}
                            post={post}
                            comments={comments.filter(comment => comment.postId === post.id)}
                        />))
                }
            </div>
        </div>
    );
};
export default ComplexUserBlock;
