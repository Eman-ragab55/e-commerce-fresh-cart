// src/WishlistActions/addToWishlist.action.ts
"use server";

import GetMyToken from "../Utillities/GetMyToken"; // لو عندك دالة جاهزة للـ token

interface AddWishlistResponse {
  status: "success" | "error";
  message?: string;
}

export default async function addToWishlist(productId: string): Promise<AddWishlistResponse> {
  try {
    const token = await GetMyToken();

    if (!token) {
      throw new Error("User not authenticated");
    }

    const res = await fetch("https://ecommerce.routemisr.com/api/v1/wishlist", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        token: token,
      },
      body: JSON.stringify({ productId }),
    });

    if (!res.ok) {
      throw new Error("Failed to add product to wishlist");
    }

    return { status: "success" };
  } catch (error: any) {
    console.error(error);
    return { status: "error", message: error.message || "Something went wrong" };
  }
}
