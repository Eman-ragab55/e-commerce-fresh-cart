"use server";

import GetMyToken from "../Utillities/GetMyToken";

interface ClearCartResponse {
  message: string;
  // أضف أي خصائص تانية بيرجعها السيرفر هنا
}

export async function clearCart(): Promise<ClearCartResponse> {
  const token = await GetMyToken();

  if (!token) {
    throw new Error("You should be logged in first");
  }

  const res = await fetch("https://ecommerce.routemisr.com/api/v1/cart", {
    method: "DELETE",
    headers: {
      token,
      "Content-Type": "application/json",
    },
  });

  const payload = await res.json();
  return payload;
}
