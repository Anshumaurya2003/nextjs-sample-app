import { useRouter } from "next/router";
import { useState, useEffect } from "react";
interface User {
    firstName: string;
    email: string
}
const UserInfoPage =() =>{ 
    const [userInfo, setUserInfo] = useState<User>() 
    const router = useRouter();

    console.log(userInfo)
    useEffect(()=>{
        const id: number = Number(router.query.id) as number;
        async function getUserById(id: number){
            const data = await fetch(`https://dummyjson.com/users/${id}`);
            setUserInfo(await data.json());
        }
        getUserById(id)
    }, [router.query.id])
    return(
        <div>
            <h1>{userInfo?.firstName}</h1>
            <h1>{userInfo?.email}</h1>
        </div>
    )
};

export default UserInfoPage;