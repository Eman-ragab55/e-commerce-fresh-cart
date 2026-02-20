"use server";
import { cookies } from "next/headers";
import { decode } from "next-auth/jwt";

export default async function GetMyToken() {

    let decodeToken =
        (await cookies()).get("next-auth.session-token")?.value ||
        (await cookies()).get("__Secure-next-auth.session-token")?.value;



    if (!decodeToken) {
        return null
    }

    const Token = await decode({ token: decodeToken, secret: process.env.AUTH_SECRET! })

    return Token?.token
}