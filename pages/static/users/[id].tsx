import { GetStaticPaths, GetStaticProps, GetStaticPropsContext } from "next";
type Props = {
  data: User;
};
interface Data{
  users: User[];
}
interface User{
  id: number;
  firstName: string;
}

const UserPage = ({ data }: Props) => {
  return (
    <div>
      <h1>Profile page of {data.firstName}</h1>
    </div>
  );
};

export const getStaticPaths: GetStaticPaths = async () => {
   const data: Data = await (await fetch(`https://dummyjson.com/users`)).json();
   const allUserIds =  data.users.map((user) => user.id);
   console.log(allUserIds)
  return {
    paths: allUserIds.map((userId:number) => ({params: {id: `${userId}`}})),
    fallback: false,
  };
};
export const getStaticProps: GetStaticProps = async (
  context: GetStaticPropsContext,
) => {
  const id = context.params?.id as string;
  const data = await (await fetch(`https://dummyjson.com/users/${id}`)).json();
  return {
    props: {
      data,
    },
  };
};
export default UserPage;
 