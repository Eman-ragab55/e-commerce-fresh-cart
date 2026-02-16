"use server";

import GetMyToken from '../Utillities/GetMyToken';
import { ca } from 'zod/locales';

export async function getUserCart() {
    try {
        const token = await GetMyToken()
        if (!token) {
            throw new Error("روح اجري اعمل تسجيل دخول ");
        }

        let res = await fetch("https://ecommerce.routemisr.com/api/v2/cart", {
            method: "GET",
            headers: {
                token,
                "Content-Type": "application/json"
            }
        })
        const payload = await res.json()
        return payload;
    } catch (error) {
        return error;
    }
}