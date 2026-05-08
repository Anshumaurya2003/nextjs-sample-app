
interface User{
    id: number;
    firstName: string;
}

interface UserPageProps{
    data:{
        users: User[];
    }
}

const UserPage =({data} : UserPageProps) =>{
    // console.log("Props", data)
    return(
        <div>
            <h1>Users Page (SSG)</h1>
            {
                data.users.map((user) =>(
                    <li key={user.id}>{user.firstName}</li>
                ))
            }
        </div>
    )
}
export const getServerSideProps = async () =>{
   const data = await (await fetch("https://dummyjson.com/users")).json();
    return{
        props:{
            data,
        },
    };
}
export default UserPage;