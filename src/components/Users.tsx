import {useQuery} from "@tanstack/react-query";


const Users = () => {
    const {data: users, isFetching, status} = useQuery({
        queryKey: ['users'],
        queryFn: async () => {
            const usersRespone = await fetch('https://jsonplaceholder.typicode.com/users');

            return usersRespone.json();

        }
    })
    console.log(users, status);
    if (isFetching) return <div>Loading...</div>;

    return (
        <div>
            {
                users.map((user) => (
                    <div key={user.id}>
                        {user.id}---{user.name}
                    </div>
                ))
            }
        </div>
    );
};

export default Users;
