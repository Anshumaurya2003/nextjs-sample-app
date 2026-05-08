import { useRouter } from "next/router";
import { useEffect } from "react";

const useUser = () =>({ user: {name: "Piyush"}, loading: false});
const Page = () => {
    const user = useUser();
  const router = useRouter();
  console.log(router);

useEffect(() =>{
    if(user.user == null){
        router.replace("/");
    }
}, [router, user.user]);
  return (
    <div>
      <h1>This is Index page for {router.query.user} </h1>
      <button
        onClick={(e) => 
            router.push({
                pathname: "/user/[user]/settings",
                query: { user: router.query.user },
            })
        }
      >
        Open settings Page
      </button>
      <button onClick={(e) => router.replace("/")}>Go to Home</button>
      <button onClick={(e) => router.reload()}>Reload</button>
    </div>
  ); 
};

export default Page;
