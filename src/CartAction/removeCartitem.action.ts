"use server";

import GetMyToken from '../Utillities/GetMyToken';

export async function removeCartItem(id: string) {
  const token = await GetMyToken();
  if (!token) throw new Error("You must be logged in");

  const res = await fetch(`https://ecommerce.routemisr.com/api/v2/cart/${id}`, {
    method: "DELETE",
    headers: {
      token,
      "Content-Type": "application/json",
    },
  });

  return await res.json();
}