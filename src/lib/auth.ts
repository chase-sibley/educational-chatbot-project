// shared password, creates and verifies a signed cookie token

export const COOKIE_NAME = "site_auth";

const MAX_AGE = 60 * 60 * 24 * 7;


const encoder = new TextEncoder();


async function sign(value: string): Promise<string> {

    const key = await crypto.subtle.importKey(

        "raw",

        encoder.encode(process.env.AUTH_SECRET ?? ""),

        {name: "HMAC", hash: "SHA-256"},

        false,

        ["sign"]
    );

    const sig = await crypto.subtle.sign("HMAC", key, encoder.encode(value));

    return Array.from(new Uint8Array(sig)).map((b) => b.toString(16).padStart(2, "0")).join("");

}


export async function createToken(): Promise<string> {

    const expires = Date.now() + MAX_AGE * 1000;

    return `${expires}.${await sign(String(expires))}`;

}


export async function verifyToken(token?: string): Promise<boolean> {

    if (!token || !process.env.AUTH_SECRET) return false;

    const [expires, signature] = token.split(".");

    if (!expires || !signature || Number(expires) < Date.now()) return false;

    return signature === (await sign(expires));

}

export const cookieMaxAge = MAX_AGE;