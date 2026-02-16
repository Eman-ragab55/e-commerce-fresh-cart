
import GetMyToken from '../Utillities/GetMyToken';

export async function addToCart(id: string) {
    try {
        const token = await GetMyToken()
        if (!token) {
            throw new Error("روح اجري اعمل تسجيل دخول ");
        }
        const res = await fetch("https://ecommerce.routemisr.com/api/v2/cart", {
            method: "POST",
            headers: {
                token,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                productId: id
            }),
        })


        const payload = await res.json()
        return payload;
    } catch (error) { 
        return error; 
    }
}