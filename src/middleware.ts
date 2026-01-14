import { NextRequest, NextResponse } from "next/server";

export function middleware(req: NextRequest) {
    const token = req.cookies.get("token")?.value;
    const { pathname } = req.nextUrl;

    const isAuthRoute = pathname.startsWith("/") ||
        pathname.startsWith("/register") ||
        pathname.startsWith("/create-password") ||
        pathname.startsWith("/forgot-password") ||
        pathname.startsWith("/otp");

    const isHomeRoute = pathname.startsWith("/home");

    if (!token && isHomeRoute) {
        return NextResponse.redirect(new URL("/", req.url));
    }

    if (token && isAuthRoute) {
        return NextResponse.redirect(new URL("/home", req.url)); 
    }

    return NextResponse.next();
};

export const config = {
    matcher: [
        "/",
        "/register",
        "/otp",
        "/create-password",
        "/forgot-password",
        "/home/:path*", 
    ],
};
