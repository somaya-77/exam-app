import NextAuth from "next-auth"
import { JWT } from "next-auth/jwt"

declare module "next-auth" {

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
    interface Session {
        user: {
            /** The user's postal address. */
            address: string
        }
    }
}





declare module "next-auth/jwt" {
    /** Returned by the `jwt` callback and `getToken`, when using JWT sessions */
    interface JWT {
        /** OpenID ID Token */
        idToken?: string
    }
}