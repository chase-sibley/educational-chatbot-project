import { NextResponse } from "next/server";
import {COOKIE_NAME, createToken, cookieMaxAge } from "@/lib/auth"


export async function POST(request: Request) {

    const { password } = await request.json();

    if (!process.env.SITE_PASSWORD || password !== process.env.SITE_PASSWORD) {

        return NextResponse.json({ error: "Incorrect Password"}, { status: 401 });

    }

    const response = NextResponse.json({ ok: true });

    response.cookies.set(COOKIE_NAME, await createToken(), {

        httpOnly: true,

        secure: process.env.NODE_ENV === "production",

        sameSite: "lax",

        path: "/",
        
        maxAge: cookieMaxAge,

    });

    return response;

}