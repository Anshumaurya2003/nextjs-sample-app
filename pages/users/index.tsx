import Link from "next/link";
import useSWR from "swr";
import styles from "../../styles/User.module.css"

interface User {
    id: number;
    firstName: string;
    email: string
}
interface Data {
  users: User[];
  total: number;
  skip: number;
  limit: number;
}
const fetcher = (url: string, options={}) => fetch(url, options).then((res) => res.json());
const UserPage = () => {
  const { data, error }: {data: Data, error: unknown, isLoading: boolean} = useSWR("https://dummyjson.com/users", fetcher);
  
  if (error) {
    return <h1>Error happened!</h1>;
  }

  if (!data) return <h1>Loading....</h1>;

  return (
    <div>
      <h1 className={styles.text}>users</h1>
      {data.users &&
        data.users.map((user: User) => (
          <Link href={`/users/${user.id}`} key={user.id}>
            <h1 className={styles["text"]}>{user.firstName}</h1>
          </Link>
        ))}
    </div>
  );
};

export default UserPage;
