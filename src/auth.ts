import { NextAuthOptions, User } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { JSON_HEADER } from "./lib/constance/api.constance";

export const authOptions: NextAuthOptions = {
    pages: {
        signIn: "/login",
        error: "/login"
    },
    providers: [
        Credentials({
            name: "Credentials",
            credentials: {
                email: {},
                password: {},
            },
            authorize: async (credentials) => {
                const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}auth/signin`, {
                    method: "POST",
                    body: JSON.stringify({
                        email: credentials?.email,
                        password: credentials?.password,
                    }),

                    headers: JSON_HEADER,
                })

                const payload: APIResponse<User> = await response.json();

                if ('code' in payload) {
                    throw new Error(payload.message)
                }

                return {
                    id: payload.user._id,
                    token: payload.token,
                    user: payload.user,
                }
            }

        })
    ],

    callbacks: {
        async jwt({ token, user }) {
            if (user) {
                token.accessToken = (user as any).token;
                token.user = (user as any).user;
            }
            return token;
        },
        async session({ session, token }) {
            session.accessToken = token.accessToken as string;
            session.user = token.user as any;
            return session;
        },
    }
}



// 'use client';
// import { useSession } from "next-auth/react";

// export default function Dashboard() {
//     const { data: session, status } = useSession();

//     if (status === "loading") return <p>Loading...</p>;

//     return (
//         <div>
//             <h1>مرحباً، {session?.user?.firstName}</h1>
//             <p>رقم الهاتف: {session?.user?.phone}</p>
//         </div>
//     );
// }