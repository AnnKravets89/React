import type {IUser} from "../../models/users-models/UserModel.ts";
import type {FC} from "react";

type UserPropsType = {
    user: IUser
}
const User: FC<UserPropsType> = ({user}) => {
    return (
        <div className={'w-xs flex flex-col gap-3 p-[20px] border rounded-lg'}>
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

            <div className={'flex gap-7'}>
                <div>
                    <h3 className={'font-medium'}>{'Address'}</h3>
                    <p>{user.address.city}</p>
                    <p>{user.address.street}</p>
                    <p>{user.address.suite}</p>
                    <p>{user.address.zipcode}</p>
                </div>
                <div>
                    <h4 className={'font-medium'}>{'Geo'}</h4>
                    <p>{user.address.geo.lat}</p>
                    <p>{user.address.geo.lng}</p>
                </div>
            </div>

            <div>
                <h3 className={'font-medium'}>{'Company'}</h3>
                <p>{user.company.name}</p>
                <p>{user.company.catchPhrase}</p>
                <p>{user.company.bs}</p>
            </div>
        </div>
    );
};

export default User;
