import { NextAuthOptions, User } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { JSON_HEADER } from "./lib/constance/api.constance";

const authOptions: NextAuthOptions = {

    providers: [
        Credentials({
            name: "Credentials",
            credentials: {
                email: {},
                password: {},
            },
            authorize: async (credentials) => {
                const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}auth/login`, {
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
    ]
}