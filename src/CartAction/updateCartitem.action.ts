
import GetMyToken from '../Utillities/GetMyToken';

export async function updateCartItem(id: string, count: number) {
  const token = await GetMyToken();
  if (!token) throw new Error("You must be logged in");

  const res = await fetch(`https://ecommerce.routemisr.com/api/v2/cart/${id}`, {
    method: "PUT",
    headers: {
       token,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ count }),
  });

  return await res.json();
}