import { NextRequest, NextResponse } from "next/server";

export function middleware(req: NextRequest) {
    const token = req.cookies.get("token")?.value;
    const { pathname } = req.nextUrl;

    const isAuthRoute = pathname.startsWith("/login") ||
        pathname.startsWith("/register") ||
        pathname.startsWith("/create-password") ||
        pathname.startsWith("/forgot-password") ||
        pathname.startsWith("/otp");

    const isHomeRoute = pathname.startsWith("/home");

    if (!token && isHomeRoute) {
        return NextResponse.redirect(new URL("/login", req.url));
    }

    if (token && isAuthRoute) {
        return NextResponse.redirect(new URL("/home", req.url)); 
    }

    return NextResponse.next();
};

export const config = {
    matcher: [
        "/login",
        "/register",
        "/otp",
        "/create-password",
        "/forgot-password",
        "/home/:path*", 
    ],
};
