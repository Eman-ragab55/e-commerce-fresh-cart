// src/WishlistActions/getUserWishlist.action.ts
"use server";

import GetMyToken from "../Utillities/GetMyToken";

interface Product {
  _id: string;
  title: string;
  price: number;
  imageCover: string;
}

interface GetWishlistResponse {
  data?: Product[];
  status: "success" | "error";
  message?: string;
}

export async function getUserWishlist(): Promise<GetWishlistResponse> {
  try {
    const token = await GetMyToken();

    if (!token) {
      throw new Error("User not authenticated");
    }

    const res = await fetch("https://ecommerce.routemisr.com/api/v1/wishlist", {
      method: "GET",
      headers: {
        token: token,
      },
    });

    if (!res.ok) {
      throw new Error("Failed to fetch wishlist");
    }

    const data = await res.json();
    return { data: data.data || [], status: "success" };
  } catch (error: any) {
    console.error(error);
    return { status: "error", message: error.message || "Something went wrong" };
  }
}
