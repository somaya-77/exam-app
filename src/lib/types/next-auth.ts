import NextAuth from "next-auth"
import { JWT } from "next-auth/jwt"

declare module "next-auth" {

    interface Session {
        accessToken?: string;
        user: {
            _id: string;
            email: string;
            firstName: string;
            lastName: string;
            phone: string;
            role: string;
            username: string;
        };
    }

    interface User {
        token: string;
        user: {
            _id: string;
            username: string;
            firstName: string;
            lastName: string;
            email: string;
            phone: string;
            role: string;
            isVerified: boolean;
        }
    }

    interface Account { }
    /** The OAuth profile returned from your provider */
    interface Profile { }
}





declare module "next-auth/jwt" {
    /** Returned by the `jwt` callback and `getToken`, when using JWT sessions */
    interface JWT {
        /** OpenID ID Token */
        idToken?: string
    }
}