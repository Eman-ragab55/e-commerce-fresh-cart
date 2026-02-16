// src/WishlistActions/removeFromWishlist.action.ts
"use server";

import GetMyToken from "../Utillities/GetMyToken";

interface RemoveWishlistResponse {
  status: "success" | "error";
  message?: string;
}

export async function removeFromWishlist(productId: string): Promise<RemoveWishlistResponse> {
  try {
    const token = await GetMyToken();

    if (!token) {
      throw new Error("User not authenticated");
    }

    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/wishlist/${productId}`, {
      method: "DELETE",
      headers: {
        token: token,
      },
    });

    if (!res.ok) {
      throw new Error("Failed to remove product from wishlist");
    }

    return { status: "success" };
  } catch (error: any) {
    console.error(error);
    return { status: "error", message: error.message || "Something went wrong" };
  }
}
