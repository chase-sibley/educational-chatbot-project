import { NextRequest, NextResponse } from "next/server";
import { COOKIE_NAME, verifyToken } from "@/lib/auth";


export async function middleware(request: NextRequest) {

    const {pathname } = request.nextUrl;


    if (pathname === "/login" || pathname === "/api/login") {

        return NextResponse.next();

    }


    const token = request.cookies.get(COOKIE_NAME)?.value;

    if (await verifyToken(token)) return NextResponse.next();


    // Unauthenticated API calls redirect to login

    if (pathname.startsWith("/api")) {

        return NextResponse.json({ error: "Unauthorised" }, { status: 401 });

    }

    return NextResponse.redirect(new URL("/login", request.url));

}

export const config = {

    matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],

};


