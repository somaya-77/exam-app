import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";

const authPages = new Set(["/login", "/register", "/forgot-password", "/otp", "/create-password"]);

export default async function middleware(req: NextRequest) {
    const { pathname } = req.nextUrl;

// const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET })
    const token = await getToken({ req })
    console.log("token", token, req)

    if (!authPages.has(pathname)) {
        if (token) return NextResponse.next();

        const redirectUrl = new URL("/login", req.nextUrl.origin);

        redirectUrl.searchParams.set("callbackUrl", pathname);

        return NextResponse.redirect(redirectUrl);

    }

    if(!token) return NextResponse.next();

    return NextResponse.redirect(new URL("/", req.nextUrl.origin));


}

export const config = {
    matcher: "/((?!api|_next/static|_next/image|favicon.ico).*)",
}





// export function middleware(req: NextRequest) {
//     const token = req.cookies.get("token")?.value;
//     const { pathname } = req.nextUrl;

//     const isAuthRoute = pathname.startsWith("/") ||
//         pathname.startsWith("/register") ||
//         pathname.startsWith("/create-password") ||
//         pathname.startsWith("/forgot-password") ||
//         pathname.startsWith("/otp");

//     const isHomeRoute = pathname.startsWith("/home");

//     if (!token && isHomeRoute) {
//         return NextResponse.redirect(new URL("/", req.url));
//     }

//     if (token && isAuthRoute) {
//         return NextResponse.redirect(new URL("/home", req.url)); 
//     }

//     return NextResponse.next();
// };

// export const config = {
//     matcher: [
//         "/",
//         "/register",
//         "/otp",
//         "/create-password",
//         "/forgot-password",
//         "/home/:path*", 
//     ],
// };
