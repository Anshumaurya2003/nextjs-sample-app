
import NextAuth from 'next-auth';
import  GithubProvider from 'next-auth/providers/github';

export const authOptions = {
    providers: [
        GithubProvider({
            clientId: 'Ov23lih8RD4AaG3llxZS',
            clientSecret:'d68e766378ede2bd1bef6b07a8810fb6657c958b'
        })
    ]
}

export default NextAuth(authOptions)